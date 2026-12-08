# Calendar 2027

Part of the Island of Small Things. Link name: `/calendar`.
Pick a day, jot a task, tick it off.

## Stack

Svelte + Vite + TypeScript. Data in localStorage under `calendar2027:v1`.
Hosting: Cloudflare Pages. Reminders (phase 2): Cloudflare Workers with Cron Triggers.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the local dev server |
| `npm run check` | Type check |
| `npm test` | Unit tests (Vitest) |
| `npm run test:e2e` | End-to-end and axe-core accessibility tests (Playwright) |
| `npm run lighthouse` | Speed and accessibility scores (Lighthouse CI) |
| `npm run build` | Build for deployment into `dist/` |

First run on a new machine: `npm install`, then `npx playwright install`.
