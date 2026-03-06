import { NextRequest, NextResponse } from "next/server";
import { fetchHistoricalBars } from "@/lib/alpaca";

export async function GET(req: NextRequest) {
  const symbol = req.nextUrl.searchParams.get("symbol") ?? "AAPL";
  const timeframe = (req.nextUrl.searchParams.get("timeframe") ?? "1Day") as
    | "1Min"
    | "1Hour"
    | "1Day";

  try {
    const bars = await fetchHistoricalBars(symbol, timeframe, 60);
    return NextResponse.json(bars);
  } catch {
    return NextResponse.json({ error: "Failed to fetch bars" }, { status: 500 });
  }
}
