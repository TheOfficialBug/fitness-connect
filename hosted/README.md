# Your own Garmin connector

A small private server that lets Claude, and the Switchback app, read your Garmin data from any device. It runs on your own Cloudflare account and fits the free plan. It only reads, and only you can sign in.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/TheOfficialBug/fitness-connect/tree/main/hosted)

1. Create a [Garmin key](https://connect.garmin.com/app/settings/personalApiToken) and copy it. Garmin shows it once.
2. Press the button above. Paste the key as `GARMIN_KEY` and make up a `PASSWORD` of at least 12 characters.
3. Open the address Cloudflare gives you. It shows the link to add in Claude.
4. In Claude, open Settings, Connectors, Add custom connector. Name it **Switchback**, enter the link and type your password.

In Claude Code: `claude mcp add --transport http switchback https://YOUR-ADDRESS/mcp`, then `/mcp` to sign in.

Then ask Claude things like "how did I sleep compared with my usual?" or "what did I train this month?".

| Tool | What it reads |
|---|---|
| `garmin_overview` | Latest readings beside your own usual |
| `garmin_days` | Sleep, HRV, resting heart rate, oxygen, stress, steps and more, by day |
| `garmin_night` | One night, with HRV through it |
| `garmin_activities` | Workouts |
| `garmin_sync`, `garmin_recording` | Used by the Switchback app |

**Good to know**

- Garmin's terms make the key personal to you. Don't share the connector, or collect other people's keys.
- The key expires after a year at most. Create a new one and change `GARMIN_KEY` in Cloudflare, under Settings, Variables and Secrets.
- Only Claude's own sign-in addresses, and apps on your computer, are accepted. Ten wrong passwords pause sign-in for about 15 minutes.
- It stores sign-ins, not health data. To disconnect everything, delete the Worker and the Garmin key.
- Garmin doesn't provide when each sleep stage happened, only the totals.

To work on it: `npm install`, `npm test`, and `node test/live.mjs` for a full sign-in against a pretend Garmin.
