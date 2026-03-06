"use client";
import { useState } from "react";
import {
  ComposedChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { useQuery } from "@tanstack/react-query";
import type { Bar as BarType } from "@/lib/types";

interface Props {
  initialBars: BarType[];
  symbol: string;
}

type Timeframe = "1Min" | "1Hour" | "1Day";

function transformForCandlestick(bars: BarType[]) {
  return bars.map((b) => ({
    date: new Date(b.t).toLocaleDateString(),
    open: b.o,
    close: b.c,
    high: b.h,
    low: b.l,
    volume: b.v,
    shadowBottom: [b.l, Math.min(b.o, b.c)],
    body: [Math.min(b.o, b.c), Math.max(b.o, b.c)],
    shadowTop: [Math.max(b.o, b.c), b.h],
    isGreen: b.c >= b.o,
  }));
}

export function CandlestickChart({ initialBars, symbol }: Props) {
  const [timeframe, setTimeframe] = useState<Timeframe>("1Day");

  const { data: bars = initialBars } = useQuery({
    queryKey: ["bars", symbol, timeframe],
    queryFn: async () => {
      const res = await fetch(
        `/api/historical?symbol=${symbol}&timeframe=${timeframe}`
      );
      return res.json() as Promise<BarType[]>;
    },
    initialData: timeframe === "1Day" ? initialBars : undefined,
    staleTime: 60_000,
  });

  const chartData = transformForCandlestick(bars);

  return (
    <div className="bg-gray-900 rounded-lg p-4 h-full">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-white">{symbol} — Candlestick</h2>
        <div className="flex gap-2">
          {(["1Min", "1Hour", "1Day"] as Timeframe[]).map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-3 py-1 text-xs rounded transition-colors ${
                timeframe === tf
                  ? "bg-green-500 text-black font-bold"
                  : "bg-gray-700 text-gray-300 hover:bg-gray-600"
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      <ResponsiveContainer width="100%" height={340}>
        <ComposedChart data={chartData} margin={{ left: 10, right: 10 }}>
          <XAxis
            dataKey="date"
            tick={{ fontSize: 10, fill: "#6b7280" }}
            tickLine={false}
          />
          <YAxis
            domain={["auto", "auto"]}
            tick={{ fontSize: 10, fill: "#6b7280" }}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#1f2937",
              border: "1px solid #374151",
              borderRadius: 6,
            }}
            labelStyle={{ color: "#9ca3af" }}
            formatter={(value: any, name: string) => [
              Array.isArray(value)
                ? `$${value[0].toFixed(2)} – $${value[1].toFixed(2)}`
                : `$${Number(value).toFixed(2)}`,
              name,
            ]}
          />
          <Bar dataKey="shadowBottom" fill="transparent" stroke="none">
            {chartData.map((entry, i) => (
              <Cell key={i} fill={entry.isGreen ? "#22c55e" : "#ef4444"} />
            ))}
          </Bar>
          <Bar dataKey="body" radius={[1, 1, 1, 1]}>
            {chartData.map((entry, i) => (
              <Cell key={i} fill={entry.isGreen ? "#22c55e" : "#ef4444"} />
            ))}
          </Bar>
          <Bar dataKey="shadowTop" fill="transparent" stroke="none">
            {chartData.map((entry, i) => (
              <Cell key={i} fill={entry.isGreen ? "#22c55e" : "#ef4444"} />
            ))}
          </Bar>
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
