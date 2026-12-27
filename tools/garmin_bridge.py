#!/usr/bin/env python3
"""Switchback Garmin helper. Python 3.9+, nothing to install.

Reads YOUR OWN Garmin Connect data with Garmin's official Personal API key and
hands it to Switchback. It only ever reads, and only talks to Garmin.

  python3 garmin_bridge.py setup             save your key (typed here, never shown)
  python3 garmin_bridge.py test              check the key works
  python3 garmin_bridge.py export --days 180 write switchback-garmin.json to add in the app
  python3 garmin_bridge.py serve             used by the Claude desktop app for live sync

Get a key: sign in at connect.garmin.com, Settings, Personal API Key, Create Key.
"""
import argparse, base64, datetime as dt, getpass, io, json, os, pathlib, sys, time
import urllib.error, urllib.parse, urllib.request, zipfile

HOST = os.environ.get("SWITCHBACK_GARMIN_HOST", "https://personal.connectapi.garmin.com")
HOME = pathlib.Path(os.environ.get("SWITCHBACK_HOME", pathlib.Path.home() / ".switchback"))
KEY = HOME / "garmin-key"
NAME = "switchback-garmin"
_token = {"value": None, "exp": 0}


class Problem(Exception):
    """A message that is safe to show: never holds the key or token."""


def save_key(key):
    HOME.mkdir(parents=True, exist_ok=True)
    fd = os.open(KEY, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)
    with os.fdopen(fd, "w") as f:
        f.write(key)


def http(method, url, headers):
    req = urllib.request.Request(url, method=method, headers=headers, data=b"" if method == "POST" else None)
    for attempt in range(4):
        try:
            with urllib.request.urlopen(req, timeout=45) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code in (429, 500, 502, 503, 504) and attempt < 3:
                time.sleep(2 ** attempt * 2)
                continue
            raise Problem({401: "Garmin refused the key. It may have expired: create a new one and run setup again.",
                           403: "Garmin says this key can't read that.",
                           429: "Garmin is limiting requests. Wait a while and try again."}.get(e.code, f"Garmin answered with error {e.code}.")) from None
        except (urllib.error.URLError, TimeoutError, OSError):
            if attempt < 3:
                time.sleep(2 ** attempt)
                continue
            raise Problem("Couldn't reach Garmin. Check your internet connection.") from None


def token():
    if _token["value"] and _token["exp"] - time.time() > 300:
        return _token["value"]
    try:
        key = KEY.read_text().strip()
    except FileNotFoundError:
        raise Problem("No Garmin key saved yet. Run: python3 garmin_bridge.py setup") from None
    t = http("POST", HOST + "/personalapitoken-service/personal-api/personal-api-key/token",
             {"Accept": "*/*", "Authorization": "ApiKey " + key}).decode().strip()
    exp = time.time() + 3600
    try:
        p = t.split(".")[1]
        exp = float(json.loads(base64.urlsafe_b64decode(p + "=" * (-len(p) % 4)))["exp"])
    except Exception:
        pass
    _token.update(value=t, exp=exp)
    return t


def get(path, params=None, raw=False):
    url = HOST + path + ("?" + urllib.parse.urlencode(params) if params else "")
    b = http("GET", url, {"Accept": "*/*" if raw else "application/json", "Authorization": "Bearer " + token()})
    return b if raw else (json.loads(b) if b and b.strip() else None)


def dig(o, *path):
    for p in path:
        o = o.get(p) if isinstance(o, dict) else None
    return o


def put(days, date, **vals):
    if date:
        days.setdefault(date[:10], {}).update({k: v for k, v in vals.items() if v is not None})


hours = lambda s: round(s / 3600, 2) if s is not None else None
CURVE = (5, 30, 60, 120, 300, 600, 1200, 1800, 3600, 7200)


def sport(key):
    k = (key or "").lower()
    for words, s in ((("run",), "run"), (("cycl", "bik", "ride"), "ride"), (("swim",), "swim"), (("strength",), "strength")):
        if any(w in k for w in words):
            return s
    return "other"


def activity(a):
    kind, secs = sport(dig(a, "activityType", "typeKey")), a.get("movingDuration") or a.get("duration") or 0
    s = {"garminId": a.get("activityId"), "date": (a.get("startTimeLocal") or "")[:10], "kind": "done", "sport": kind,
         "title": a.get("activityName") or "Activity", "min": round(secs / 60, 2), "hr": a.get("averageHR"), "hrMax": a.get("maxHR"),
         "km": round(a["distance"] / 1000, 3) if a.get("distance") else None, "up": a.get("elevationGain"),
         "vo2": a.get("vO2MaxValue"), "startedAt": a.get("startTimeGMT")}
    if kind == "ride":  # running power isn't comparable with a cycling threshold
        s.update(watts=a.get("avgPower"), wp=a.get("normPower"))
        s["curve"] = {str(d): round(a[f"maxAvgPower_{d}"]) for d in CURVE if a.get(f"maxAvgPower_{d}")} or None
    return {k: v for k, v in s.items() if v is not None}


def sync(start, end):
    a, b = dt.date.fromisoformat(start), dt.date.fromisoformat(end)
    if b < a or (b - a).days > 400:
        raise Problem("Ask for between 1 and 400 days.")
    days, sessions, problems = {}, [], []

    def part(name, fn):
        try:
            fn()
        except Problem as e:
            if "key" in str(e) or "reach Garmin" in str(e):
                raise
            problems.append(f"{name}: {e}")
        except (KeyError, TypeError, ValueError, AttributeError):
            problems.append(f"{name}: Garmin's answer wasn't in the expected form.")

    def sleep(s, e):
        for x in get("/sleep-service/sleep/dailySleepSummariesByDate", {"startDate": s, "endDate": e}) or []:
            put(days, x.get("calendarDate"), sleep=hours(x.get("sleepTimeSeconds")), deep=hours(x.get("deepSleepSeconds")),
                rem=hours(x.get("remSleepSeconds")), light=hours(x.get("lightSleepSeconds")), awake=hours(x.get("awakeSleepSeconds")),
                bed=(x.get("sleepStartTimestampLocal") or "")[:16] or None, wake=(x.get("sleepEndTimestampLocal") or "")[:16] or None,
                spo2=x.get("averageSpO2Value"), spo2low=x.get("lowestSpO2Value"), resp=x.get("averageRespirationValue"),
                score=dig(x, "sleepScores", "overall", "value"))

    def hrv(s, e):
        for x in (get(f"/hrv-service/hrv/daily/{s}/{e}") or {}).get("hrvSummaries") or []:
            put(days, x.get("calendarDate"), hrv=x.get("lastNightAvg"))

    def nights(s, e):
        # One request a night, so only the last 30 nights: HRV readings through the night.
        first = max(dt.date.fromisoformat(s), dt.date.today() - dt.timedelta(days=29))
        last = dt.date.fromisoformat(e)
        while first <= last:
            d = first.isoformat()
            midnight = dt.datetime.combine(first, dt.time())
            out = []
            for x in (get(f"/hrv-service/hrv/{d}") or {}).get("hrvReadings") or []:
                v, at = x.get("hrvValue"), str(x.get("readingTimeLocal") or "")[:19]
                if v and at:
                    out.append([round((dt.datetime.fromisoformat(at) - midnight).total_seconds() / 60), v])
            put(days, d, hrvn=out or None)
            first += dt.timedelta(days=1)

    def daily(s, e):
        for x in (get("/usersummary-service/v2/dailysummaries", {"startDate": s, "endDate": e}) or {}).get("data") or []:
            stress = dig(x, "stress", "avgLevel")
            put(days, x.get("calendarDate"), rhr=dig(x, "heartRate", "restingValue"), steps=dig(x, "movement", "steps", "value"),
                mod=dig(x, "intensityMinutes", "moderate"), vig=dig(x, "intensityMinutes", "vigorous"),
                stress=stress if stress is not None and stress >= 0 else None, battery=dig(x, "bodyBattery", "maxValue"))

    def vo2(s, e):
        for x in get(f"/metrics-service/metrics/maxmet/daily/{s}/{e}") or []:
            for k in ("generic", "cycling"):
                v = x.get(k) or {}
                if v.get("calendarDate"):
                    put(days, v["calendarDate"], vo2=v.get("vo2MaxPreciseValue") or v.get("vo2MaxValue"))
                    break

    def acts():
        i = 0
        while i < 4000:
            page = get("/activitylist-service/activities/search/activities", {"start": i, "limit": 20, "startDate": start, "endDate": end}) or []
            sessions.extend(s for s in map(activity, page) if s.get("date") and s.get("min", 0) > 0)
            i += len(page)
            if len(page) < 20:
                break

    d = a
    while d <= b:  # four-week pieces keep each request small
        e = min(b, d + dt.timedelta(days=27))
        for name, fn in (("Sleep", sleep), ("HRV", hrv), ("Overnight HRV", nights), ("Daily summary", daily), ("VO2 max", vo2)):
            part(name, lambda fn=fn, s=d.isoformat(), t=e.isoformat(): fn(s, t))
        d = e + dt.timedelta(days=1)
    part("Activities", acts)
    return {"app": NAME, "from": start, "to": end, "days": days, "sessions": sessions, "problems": sorted(set(problems))}


def recording(activity_id):
    if not str(activity_id).isdecimal():
        raise Problem("That isn't an activity number.")
    raw = get(f"/download-service/files/activity/{activity_id}", raw=True)
    try:
        with zipfile.ZipFile(io.BytesIO(raw)) as z:
            f = next((i for i in z.infolist() if i.filename.lower().endswith(".fit")), None)
            if not f or f.file_size > 30_000_000:
                raise Problem("Garmin has no FIT recording for this activity.")
            return {"fit": base64.b64encode(z.read(f)).decode()}
    except zipfile.BadZipFile:
        raise Problem("Garmin's recording couldn't be opened.") from None


DATE = {"type": "string", "description": "YYYY-MM-DD"}
READ = {"readOnlyHint": True, "openWorldHint": True}
TOOLS = [{"name": "garmin_sync", "description": "Read the user's own Garmin activities and daily health values (sleep, HRV, resting heart rate, SpO2, breathing, VO2 max, stress, steps) for a date range.", "annotations": READ,
          "inputSchema": {"type": "object", "properties": {"from": DATE, "to": DATE}, "required": ["from", "to"]}},
         {"name": "garmin_recording", "description": "Read one activity's original FIT recording as base64.", "annotations": READ,
          "inputSchema": {"type": "object", "properties": {"activityId": {"type": "string"}}, "required": ["activityId"]}}]


def serve():
    out = sys.stdout
    for line in sys.stdin:
        try:
            m = json.loads(line)
        except ValueError:
            continue
        if "id" not in m or "method" not in m:
            continue
        r, p = {"jsonrpc": "2.0", "id": m["id"]}, m.get("params") or {}
        if m["method"] == "initialize":
            r["result"] = {"protocolVersion": p.get("protocolVersion", "2025-06-18"), "capabilities": {"tools": {}}, "serverInfo": {"name": NAME, "version": "1.0"}}
        elif m["method"] == "tools/list":
            r["result"] = {"tools": TOOLS}
        elif m["method"] == "ping":
            r["result"] = {}
        elif m["method"] == "tools/call":
            x = p.get("arguments") or {}
            try:
                v = sync(str(x.get("from")), str(x.get("to"))) if p.get("name") == "garmin_sync" else recording(x.get("activityId")) if p.get("name") == "garmin_recording" else None
                if v is None:
                    raise Problem("Unknown tool.")
                r["result"] = {"content": [{"type": "text", "text": json.dumps(v, separators=(",", ":"))}]}
            except (Problem, ValueError) as e:
                r["result"] = {"isError": True, "content": [{"type": "text", "text": str(e) if isinstance(e, Problem) else "Dates should look like 2026-01-31."}]}
        else:
            r["error"] = {"code": -32601, "message": "Not supported"}
        out.write(json.dumps(r) + "\n")
        out.flush()


def main():
    ap = argparse.ArgumentParser(description="Switchback Garmin helper")
    ap.add_argument("do", choices=["setup", "test", "export", "serve", "forget"])
    ap.add_argument("--days", type=int, default=180)
    ap.add_argument("--out", default="switchback-garmin.json")
    o, today = ap.parse_args(), dt.date.today()
    if o.do == "serve":
        return serve()
    try:
        if o.do == "setup":
            key = getpass.getpass("Paste your Garmin personal API key (it stays hidden): ").strip()
            if not key:
                raise Problem("No key entered.")
            save_key(key)
            token()
            print("The key works and is saved in", KEY)
            print("\nFor live sync, add this inside \"mcpServers\" in the Claude desktop app's config\n(Settings, Developer, Edit Config), then restart the app:\n")
            print(json.dumps({NAME: {"command": sys.executable, "args": [str(pathlib.Path(__file__).resolve()), "serve"]}}, indent=2)[2:-2])
        elif o.do == "forget":
            KEY.unlink(missing_ok=True)
            print("Key removed from this computer. Delete it in Garmin Connect too.")
        else:
            n = 7 if o.do == "test" else max(1, min(400, o.days))
            r = sync((today - dt.timedelta(days=n - 1)).isoformat(), today.isoformat())
            print(f"Found {len(r['sessions'])} activities and {len(r['days'])} days of health data.")
            for x in r["problems"]:
                print("Skipped", x)
            if o.do == "export":
                pathlib.Path(o.out).write_text(json.dumps(r))
                print("Saved", o.out, "\nAdd it in Switchback under Sessions, Add activity files.")
    except Problem as e:
        sys.exit(str(e))


if __name__ == "__main__":
    main()
