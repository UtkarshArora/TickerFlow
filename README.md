# Financial Terminal

A real-time stock market dashboard built with Next.js 15, TypeScript, and Alpaca Markets API.

## Tech Stack

- **Next.js 15** App Router with React Server Components
- **TypeScript** — fully typed throughout
- **TanStack Query v5** — server state + optimistic updates
- **Zustand** — client state for live price stream
- **TanStack Virtual** — virtualized ticker table
- **Recharts** — candlestick chart
- **Alpaca Markets API** — real-time WebSocket + historical data
- **Tailwind CSS** — styling

## Setup

1. Clone and install:
```bash
npm install
```

2. Copy environment variables:
```bash
cp .env.local.example .env.local
```

3. Add your [Alpaca Markets](https://alpaca.markets) API keys to `.env.local`

4. Run development server:
```bash
npm run dev
```

Open [http://localhost:3000/dashboard](http://localhost:3000/dashboard)

## Architecture Highlights

- **RSC boundary pattern**: Server fetches historical data via `Promise.all`, hydrates client components as props
- **WebSocket stream**: `PriceStream` (renders nothing) boots the WS connection and writes to Zustand
- **Optimistic UI**: Portfolio add/delete updates the UI instantly, rolls back on API error
- **Virtualized list**: TickerTable handles large symbol lists with TanStack Virtual
- **ISR + no-store**: Historical bars cached for 5min, live quotes always fresh

## Production Upgrades

- Replace in-memory portfolio with **Prisma + PostgreSQL** (Neon free tier)
- Add auth with **NextAuth.js v5**
- Add tests: **Vitest** + **React Testing Library** + **Playwright**
- Proxy WebSocket through a server-side relay to protect API credentials
