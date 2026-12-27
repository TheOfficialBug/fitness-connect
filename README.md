# Switchback

Open training and health insights for any fitness device, inside Claude or any MCP client.

Ask "how am I doing today?" and get an answer built from your own sleep, heart, activity and training data. Every
formula is published in [docs/METHODS.md](docs/METHODS.md), with its source and how strong the evidence is.

> **Early version.** The calculations and server are tested automatically. Device syncing is tested against the hub's
> published format, and still needs trying with real accounts.

## What's here

| Folder | What it is |
|---|---|
| `crates/domain` | The calculations. Pure Rust, no network or storage |
| `crates/storage` | Keeps each person's data, in Postgres or in memory |
| `crates/devices` | Brings in data from device brands |
| `crates/server` | The MCP server: sign-in, limits and 18 tools |
| `web` | The interactive app. Plain JavaScript, no build step |
| `crates/server/src/evidence.json` | The research findings Claude can look up and cite |
| `hosted` | Your own hosted Garmin connector for Claude, for one person |
| `tools/garmin_bridge.py` | Syncs your own Garmin to the web app with Garmin's personal key |
| `design` | The design system: colors, type, components and rules |
| `research/` | The research behind the app, with sources, evidence grades and fact-checks |
| `docs/METHODS.md` | Formulas, evidence and limits |

Things the web app does beyond a dashboard:

- **Fitness runway:** where your VO₂ max is heading with age, and which everyday tasks it keeps within reach.
- **Try it on yourself:** a randomised trial of one habit on your own readings, with an honest verdict.
- **Strength over the years:** log sets and see your estimated one-rep max trend.
- **For your coach:** a private one-page summary you can print.
- **Sleep:** stages and overnight HRV on one clock, every night in a log, and what your HRV tends to go with.

## Try it in two minutes

You need [Rust](https://rustup.rs).

```sh
LOCAL_TOKEN=pick-a-long-random-value cargo run --release
claude mcp add --transport http switchback http://127.0.0.1:8080/mcp \
  --header "Authorization: Bearer pick-a-long-random-value"
```

This mode is for one person on one computer, and data is lost on restart unless `DATABASE_URL` is set.
To try the app, open `web/index.html` through any local web server, such as `python3 -m http.server -d web`.

## Put it online

1. Set up an OAuth provider that supports MCP clients. Define the scopes `switchback:read` and `switchback:write`.
   Access tokens must be signed JWTs with `iss`, `aud`, `sub`, `exp` and `scope`. `aud` is `https://your-domain/mcp`.
2. Point a domain at your machine, then copy `.env.example` to `.env` and fill it in.
3. Run `docker compose --env-file .env -f deploy/compose.yaml up -d --build`.
4. In Claude, open Settings, then Connectors, then Add custom connector, and enter `https://your-domain/mcp`.

| Setting | Meaning |
|---|---|
| `PUBLIC_URL`, `BIND` | The address people use, and the one to listen on |
| `DATABASE_URL`, `DATABASE_CONNECTIONS` | Postgres, and connections per copy (10) |
| `OAUTH_ISSUER`, `OAUTH_JWKS_URL`, `OAUTH_AUDIENCE` | Your sign-in provider |
| `OPEN_WEARABLES_URL`, `OPEN_WEARABLES_KEY` | Your device hub |
| `REQUESTS_PER_MINUTE` | Per person, per copy (120) |

The server keeps no sessions, so you can run many copies behind a load balancer. Every query starts with the person's
id, so large tables can later be split by person.

## Connect devices

**Just your own Garmin?** [hosted](hosted) is a private connector you set up with one button, using Garmin's personal key.
To keep everything on your computer instead, run `python3 tools/garmin_bridge.py setup`.

For many people and brands:

Run an [Open Wearables](https://github.com/the-momentum/open-wearables) server and register an app with each brand you
want. People then ask Claude to connect their device and get a sign-in link. It covers Garmin, WHOOP, Oura, Polar,
Suunto, Withings, Ultrahuman and Fitbit (through Google Health) by link, and Apple Health, Samsung Health and Health Connect by phone app.

See [docs/DEVICES.md](docs/DEVICES.md) for each brand's access rules and official links.

Each brand sets its own approval rules. Strava is left out because it bars its API data from
AI models and similar apps, and no longer supports go-between platforms such as a device hub.
Without a hub, anyone can still import FIT, TCX or GPX files in the app, or save readings through the tools.

## Privacy

This is health data. People see only their own, tokens and readings are never logged, and `erase_my_data` removes
everything, including the hub account. If you run it for others, publish a privacy policy, encrypt the database, and
check the health data laws where they live.

Switchback is for education and fitness. It isn't a medical device and doesn't diagnose anything.

## License

[MIT](LICENSE), except the Lexend typeface, which has [its own open license](design/fonts/OFL.txt). `web/motion.js` is adapted from
[Scrolltide Components](https://github.com/scrolltide/components-skill) and
[Magic UI](https://github.com/magicuidesign/magicui), also MIT. Please don't add code from libraries that restrict
redistribution, such as React Bits. Brand names belong to their owners, and none of them endorse this project.
