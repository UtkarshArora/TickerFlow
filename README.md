# TickerFlow

A real-time stock dashboard: live prices streaming over WebSocket, candlestick charts, and a watchlist portfolio, built with Next.js 15 and the Alpaca Markets API.

<!-- Add a screenshot here -->

## Features

- **Live prices** from Alpaca's market data WebSocket, written into a Zustand store
- **Candlestick charts** of historical bars
- **Ticker table** virtualized with TanStack Virtual, so long symbol lists stay smooth
- **Portfolio panel** with optimistic add and remove: the UI updates instantly and rolls back if the API call fails

## How it's built

- **Server and client split:** the dashboard page fetches historical bars on the server in parallel (`Promise.all`) and passes them to client components as props.
- **Streaming:** `PriceStream` renders nothing. It only opens the WebSocket connection and writes each price into the store.
- **Caching:** historical bars are cached for 5 minutes, and live quotes are never cached.
- **State:** TanStack Query for server data (portfolio), Zustand for the live price stream.

Stack: Next.js 15 (App Router), TypeScript, TanStack Query v5, TanStack Virtual, Zustand, Recharts, Tailwind CSS.

## Run it

```bash
npm install
cp .env.local.example .env.local   # add your Alpaca API keys
npm run dev
```

Then open http://localhost:3000/dashboard.

## Limits

- **Run this locally only.** The WebSocket connects from the browser, so the Alpaca key and secret are exposed to the client. A real deployment would relay the stream through the server.
- The portfolio is kept in memory and resets on restart.
- No tests yet.
