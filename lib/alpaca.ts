import type { Bar, Quote } from "./types";

const BASE_URL = process.env.ALPACA_BASE_URL!;
const HEADERS = {
  "APCA-API-KEY-ID": process.env.ALPACA_API_KEY!,
  "APCA-API-SECRET-KEY": process.env.ALPACA_SECRET_KEY!,
};

export async function fetchHistoricalBars(
  symbol: string,
  timeframe: "1Min" | "1Hour" | "1Day" = "1Day",
  limit = 50
): Promise<Bar[]> {
  const url = `${BASE_URL}/stocks/${symbol}/bars?timeframe=${timeframe}&limit=${limit}&feed=iex`;
  const res = await fetch(url, { headers: HEADERS, next: { revalidate: 300 } });
  if (!res.ok) throw new Error(`Alpaca API error: ${res.status}`);
  const data = await res.json();
  return data.bars ?? [];
}

export async function fetchLatestQuotes(
  symbols: string[]
): Promise<Record<string, Quote>> {
  const joined = symbols.join(",");
  const url = `${BASE_URL}/stocks/quotes/latest?symbols=${joined}&feed=iex`;
  const res = await fetch(url, { headers: HEADERS, cache: "no-store" });
  if (!res.ok) throw new Error(`Alpaca API error: ${res.status}`);
  const data = await res.json();

  const result: Record<string, Quote> = {};
  for (const [symbol, q] of Object.entries(
    data.quotes as Record<string, any>
  )) {
    result[symbol] = {
      symbol,
      price: q.ap ?? 0,
      bid: q.bp ?? 0,
      ask: q.ap ?? 0,
      change: 0,
      changePercent: 0,
      volume: q.as ?? 0,
      timestamp: q.t,
    };
  }
  return result;
}
