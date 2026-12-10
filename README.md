# FinVision

FinVision is a responsive React + TypeScript trading analytics dashboard built for the Code A Nova Project 4 brief. It provides a polished dark-first workspace with simulated live prices, interactive SVG candlestick/volume visualization, portfolio P&L, watchlist tracking, market news, mobile navigation, and persistent light/dark/high-contrast themes.

## Live deployment

[Open FinVision on Netlify](https://internship-4-project.netlify.app)

## Run locally

```bash
pnpm install
pnpm dev
```

## Routes

- `/dashboard` — live market overview, movers, watchlist, chart
- `/portfolio` — holdings table, allocation visualization, P&L
- `/watchlist` — sortable tracking view with sparklines
- `/news` — curated market feed

## Architecture

`src/store/useFinStore.ts` owns the Zustand market simulation and user preferences. `src/components` contains the responsive shell, reusable stats, asset rows, buttons, and SVG chart. `src/pages` contains route-level views. CSS custom properties in `src/styles.css` are the design-token layer for colors, spacing, surfaces, typography, and theme modes. The app is intentionally API-free for the internship sprint: the interval ticker is a deterministic mock WebSocket substitute and is ready to be replaced with a TanStack Query/WebSocket adapter.
