import { fetchHistoricalBars, fetchLatestQuotes } from "@/lib/alpaca";
import { CandlestickChart } from "@/components/CandlestickChart";
import { TickerTable } from "@/components/TickerTable";
import { PortfolioPanel } from "@/components/PortfolioPanel";
import { PriceStream } from "@/components/PriceStream";
import { Suspense } from "react";

const WATCHLIST = ["AAPL", "TSLA", "NVDA", "MSFT", "AMZN", "GOOGL", "META", "NFLX"];

export default async function DashboardPage() {
  const [initialBars, initialQuotes] = await Promise.all([
    fetchHistoricalBars("AAPL", "1Day", 60),
    fetchLatestQuotes(WATCHLIST),
  ]);

  return (
    <main className="min-h-screen p-4 grid grid-cols-12 gap-4">
      <header className="col-span-12 flex items-center justify-between border-b border-gray-800 pb-4">
        <h1 className="text-xl font-bold text-green-400">⚡ Financial Terminal</h1>
        <span className="text-xs text-gray-500">Data: Alpaca Markets IEX Feed</span>
      </header>

      <section className="col-span-12 lg:col-span-8">
        <Suspense fallback={<div className="h-96 bg-gray-900 animate-pulse rounded" />}>
          <CandlestickChart initialBars={initialBars} symbol="AAPL" />
        </Suspense>
      </section>

      <section className="col-span-12 lg:col-span-4">
        <PortfolioPanel />
      </section>

      <section className="col-span-12">
        <PriceStream symbols={WATCHLIST} initialQuotes={initialQuotes} />
        <TickerTable symbols={WATCHLIST} />
      </section>
    </main>
  );
}
