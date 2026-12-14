# PITWALL

A Formula 1 dashboard for fans who want more than the results: every season since 1950, full standings, and for recent races the tyre strategies, positions lap by lap, lap times and weather.

Built as a portfolio project to practise working with two rate-limited public APIs, data-heavy charts and client-side caching.

**Live demo:** https://pitwall-two-iota.vercel.app/

> Fan project, not affiliated with Formula 1. Data comes from free public APIs: if a page says "Too many requests", wait a few seconds and retry.

![Home page with the last race podium and the championship standings](screenshots/home.png)

![Tyre strategy of the top 12 finishers in a race](screenshots/race-strategy.png)

## Features

- **Home:** countdown to the next Grand Prix, podium of the last race, top five of both championships and the next races. Before the first race of a new season it keeps showing the previous season's final race and standings.
- **Calendar:** every round of the season with the winner, days to go and a completed/upcoming filter. Times are shown in the visitor's time zone.
- **Standings:** drivers' and constructors' championships with wins, points, gap to the leader and a points bar in team colours, for any season.
- **Race results:** podium, full classification with grid, gaps, laps down, retirements and the fastest lap.
- **Tyres and positions (from 2023):** tyre stints of the top 12 and a lap-by-lap position chart of the top 10, with the biggest climbs and the laps led.
- **Lap times and weather (from 2023):** compare the lap times of any two drivers, with pit stops and slow laps marked, plus air and track temperature, humidity, wind and rain.
- **Season picker:** every season since 1950, kept in the URL (`?season=2008`) so every page can be shared and the back button works.
- **Accessible charts:** every line chart can be explored with the arrow keys and opened as a data table.

## Data sources

- [Jolpica-F1](https://github.com/jolpica/jolpica-f1) (successor of the Ergast API): calendar, results and standings, from 1950. Limit: 4 requests per second and 500 per hour.
- [OpenF1](https://openf1.org): tyre stints, positions, lap times and weather, from 2023. Limit: 3 requests per second and 30 per minute.

Neither needs an API key.

## Tech stack

- [React 19](https://react.dev) and [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vite.dev) for the dev server and the build
- [Tailwind CSS v4](https://tailwindcss.com) and [shadcn/ui](https://ui.shadcn.com) with [Base UI](https://base-ui.com) for styling and the select menus
- [TanStack Query](https://tanstack.com/query) for fetching and caching
- [React Router](https://reactrouter.com) for the pages and the race tabs
- [Recharts](https://recharts.org) for the line charts, plain HTML and SVG for the others
- [Vitest](https://vitest.dev) for unit tests
- [Vercel](https://vercel.com) for hosting and cookie-free Web Analytics

## Getting started

Requires Node.js 20.19 or later. No environment variables are needed.

```bash
npm install
npm run dev
```

```bash
npm run test:run
npm run lint
npm run build
```

## Decisions and trade-offs

- **The season lives in the URL, not in a context.** A link to `/standings?season=1988` shows 1988 to whoever opens it. Without the parameter the app asks Jolpica for `current`, so it never waits for the list of seasons first.
- **Past seasons are cached forever, the current one for an hour.** Old results never change, and the APIs have hourly and per-minute limits. A rate limit is never retried automatically.
- **A client-side throttle for OpenF1.** Requests are spaced 400 ms apart and capped at 30 per minute with a sliding window, so opening several races in a row doesn't hit the limit.
- **Slow laps are capped, not hidden.** Pit stops and safety car laps sit on a dashed line at the bottom of the lap time chart, so the real pace stays readable. The threshold is 107% of the median lap and rises with the race when it rains.
- **Recharts is loaded only on the race tabs.** The charts are lazy-loaded, which keeps the first download about 40% smaller.
- **Two sources, one race.** Driver names, teams and colours come from Jolpica, matched to OpenF1 by car number and race date, so the whole site uses the same names and colours.

## Project structure

```text
src/
├─ api/
│  ├─ jolpica/    client, services, hooks, types and pure helpers for Jolpica
│  └─ openf1/     client with throttle, services, hooks and helpers for OpenF1
├─ components/    UI grouped by page section (calendar, race, strategy, laps, weather…)
├─ hooks/         shared hooks (season from the URL, media queries, document title)
├─ lib/           formatting and small utilities
└─ pages/         one component per route
```
