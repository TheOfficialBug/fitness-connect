# Getting data from each device brand

Checked on 27 December 2026, for people running their own Switchback. Some pages were read from recently stored
copies, and long terms were not read in full. Rules change, so read the linked page before you register.
"Not confirmed" means the official page we opened didn't say, or we didn't open one that covers it.

## How this fits with Open Wearables

Switchback's server doesn't talk to brands itself. It reads from an
[Open Wearables](https://github.com/the-momentum/open-wearables) hub that you run
(`crates/devices/src/open_wearables.rs`). You register an app with each brand and give the hub those credentials.
The "Hub" column repeats [the hub's own provider list](https://openwearables.io/docs/providers/supported.md).
We haven't tested each brand through it.

### Tested against Open Wearables 0.9.0 (commit ff8527a) on 27 December 2026

Run locally with Docker (official `themomentum/open-wearables-backend:0.9.0` image, Postgres, Redis, one worker),
filled with the hub's own synthetic seed data. No brand account or brand credentials were used.

- **Covered:** API-key header, creating and deleting a hub user (deleting twice is fine), the provider list, a
  user's connections, sleep, recovery and activity summaries, workouts, cursor paging (`limit`, `next_cursor`,
  `has_more`), and `{"detail": ...}` errors (401 without a key, 400 for an unknown or non-OAuth provider, 404 for
  a missing user). Request paths, query names and JSON fields all matched the client. A full sync through
  `OpenWearables::fetch` brought in 33 days and 15 workouts. Answers recorded from it, ids replaced, are in
  `crates/devices/tests/fixtures/real`. `crates/devices/tests/live.rs` repeats the run against a hub you start.
- **Fixed:** the hub reports 0 steps, not nothing, for a day without step data. That 0 is now dropped.
- **Known hub limits:** in 0.9.0, recovery summaries (resting heart rate and HRV) come only from WHOOP. For any
  other brand, resting heart rate doesn't arrive, and HRV arrives only if its sleep summary carries it. When one brand gives the night's
  sleep and WHOOP gives recovery, the day is labelled with the sleep brand. A missing hub user returns an empty
  list, not 404. Seeded data had no `zone_offset`, so local times for bedtime and workouts weren't checked.
- **Not covered:** any real brand sign-in or webhook, the phone SDKs (Apple Health, Samsung, Health Connect),
  the sync and import MCP tools against the live hub (the server tests still use a stand-in hub), and
  saving to Postgres from live hub data.

## At a glance

| Brand | Official route | Who can get access | Sign-in | Hub |
| --- | --- | --- | --- | --- |
| Garmin | Cloud API | Businesses, after review | OAuth 2.0 | Listed, cloud |
| WHOOP | Cloud API | Anyone with a WHOOP account | OAuth | Listed, cloud |
| Oura | Cloud API | Not confirmed | OAuth 2.0 | Listed, cloud |
| Fitbit / Google Health | Cloud API | Not confirmed | Google OAuth 2.0 | Google Health listed, cloud. Fitbit listed as legacy |
| Polar | Cloud API | Anyone with a Polar Flow account | OAuth 2.0 | Listed, cloud |
| Suunto | Cloud API | Not confirmed | OAuth, plus a subscription key | Listed, cloud |
| COROS | Cloud API, or COROS's own MCP | API: platforms with an established user base. MCP: self-service | API: OAuth 2.0. MCP: not confirmed | Not listed |
| Samsung Health | On the phone, through an Android SDK | Not confirmed | Permission on the phone | Listed, phone SDK |
| Apple Health | On the phone, through HealthKit | Not confirmed | Not confirmed | Listed, phone SDK |
| Withings | Cloud API | Individuals and companies, no contract needed | OAuth | Listed, cloud |
| Strava | Cloud API | Age 18 or over; other conditions not confirmed | Not confirmed | Listed, but Switchback blocks it |

## Limits and official links

**Garmin.** The program is for business use only. It has no access fee, though some metrics can need a license fee or
a minimum device order. [Program FAQ](https://developer.garmin.com/gc-developer-program/program-faq/).
For your own data only, `tools/garmin_bridge.py` uses a personal key instead of the hub. We didn't recheck Garmin's
rules for that key. AI rules: not confirmed.

**WHOOP.** You can create up to 5 apps before asking for more. Keep the client secret on the server.
[Getting started](https://developer.whoop.com/docs/developing/getting-started/).
The hub's docs, not WHOOP's page, say a new app is limited to 10 members until WHOOP approves more. AI rules: not confirmed.

**Oura.** Personal access tokens are marked deprecated, so plan on OAuth. Refresh tokens work once each, and people can
turn off individual permissions. [Authentication](https://cloud.ouraring.com/docs/authentication).
User limits, membership needs and AI rules: not confirmed.

**Fitbit / Google Health.** Google presents the Google Health API as the successor to the Fitbit Web API.
[Google Health API](https://developers.google.com/health). The hub's docs give 2 November 2026 as the old API's shutdown
date, so use the hub's Google Health connection. We didn't confirm that date with Google. Google has separate
developer terms and a user data policy, which we didn't read: review and AI rules are not confirmed.

**Polar.** Exercises are available for 30 days, and only if uploaded after the person joined your app, so older
history won't arrive. Request limits grow with your number of users.
[AccessLink API](https://www.polar.com/accesslink-api/). AI rules: not confirmed.

**Suunto.** You subscribe to its developer API, then set up OAuth in your profile. The hub's docs say you must apply to
Suunto's developer program. [How to start](https://apizone.suunto.com/how-to-start). Whether individuals are accepted,
and AI rules: not confirmed.

**COROS.** The partner API is aimed at platforms, which send company details and technical contacts. COROS points
individuals to its "Connect Your COROS to AI" option, and app developers to "Build on COROS MCP", which needs no
application. [API application](https://support.coros.com/hc/en-us/articles/17085887816340-Submit-an-API-Application).
Neither route is connected to Switchback.

**Samsung Health.** An Android app reads the data store on the phone. It needs Samsung Health 6.30.2 and Android 10 or
later, and the data is for fitness and wellness, not diagnosis.
[Health Data SDK](https://developer.samsung.com/health/data/overview.html). Partner approval, developer mode limits
and AI rules: not confirmed.

**Apple Health.** We read only the App Store rules. Health data can't be used for advertising or data mining, and
personal health information can't be stored in iCloud. Apps must say clearly when personal data goes to a third party,
naming third-party AI specifically, and get permission first.
[App Review Guidelines, 5.1.2 and 5.1.3](https://developer.apple.com/app-store/review/guidelines/).

**Withings.** The public API needs the person's consent but no contract.
[Developer guide](https://developer.withings.com/developer-guide/v3/withings-solutions/app-to-app-solution/).
The hub's docs say accounts made after 12 October 2026 need a Withings+ membership for the free API plan. We didn't
confirm that with Withings. AI rules: not confirmed.

**Strava.** The API agreement dated 1 June 2026 lets an app show a person's data only to that person, and ties each
token to one application. [API agreement](https://www.strava.com/legal/api). Rules on AI and go-between platforms sit in a separate
[API policy](https://www.strava.com/legal/api_policy), which we couldn't open in full. Strava's own announcement and press
reports say both are restricted: see [METHODS.md](METHODS.md). Switchback never connects to Strava and never takes Strava data from the hub. Activity files you export yourself (FIT, TCX or GPX) can be imported in the web app.

## Without a hub

Anyone can import FIT, TCX or GPX files in the app, or save readings through the tools.
