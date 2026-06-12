# MFL League Hub

A league home page for MyFantasyLeague (league 12691, 2026), pulling live data from the MFL API. Built with Next.js — same idea as the Sleeper "League Page" sites, but for MFL.

## Pages

Home (power rankings + recent activity), Standings, Rosters, Matchups (per-week with scores), Trades & Waivers, Power Rankings, Draft results, and Season Records (highest/lowest scores, blowouts, closest games).

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Configure

Edit `league.config.js`:

- `LEAGUE_ID` / `YEAR` — your league and season
- `SITE_NAME` / `WELCOME_TEXT` — branding
- `API_KEY` — only needed if the league is private. Get one at MFL → API → API Info, then either paste it in or set the `MFL_APIKEY` environment variable (preferred for Vercel: Project Settings → Environment Variables).

If you see "Couldn't load data" on every page, the league is likely private — add the API key.

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. Go to https://vercel.com/new, import the repo — Vercel auto-detects Next.js.
3. (Private league only) add `MFL_APIKEY` in Environment Variables.
4. Deploy.

Data refreshes automatically: scores/standings/transactions every 5 minutes, rosters every 10, draft and league settings hourly, player database daily.
