"use client";
import { useVirtualizer } from "@tanstack/react-virtual";
import { useRef } from "react";
import { usePriceStore } from "@/store/priceStore";

interface Props {
  symbols: string[];
}

export function TickerTable({ symbols }: Props) {
  const prices = usePriceStore((s) => s.prices);
  const parentRef = useRef<HTMLDivElement>(null);

  const virtualizer = useVirtualizer({
    count: symbols.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 52,
    overscan: 5,
  });

  return (
    <div className="bg-gray-900 rounded-lg overflow-hidden mt-4">
      <div className="grid grid-cols-6 px-4 py-2 text-xs text-gray-500 border-b border-gray-800 uppercase tracking-wider">
        <span>Symbol</span>
        <span>Price</span>
        <span>Bid</span>
        <span>Ask</span>
        <span>Change</span>
        <span>Volume</span>
      </div>
      <div ref={parentRef} style={{ height: "280px", overflow: "auto" }}>
        <div style={{ height: `${virtualizer.getTotalSize()}px`, position: "relative" }}>
          {virtualizer.getVirtualItems().map((item) => {
            const symbol = symbols[item.index];
            const q = prices[symbol];
            const isPositive = (q?.change ?? 0) >= 0;

            return (
              <div
                key={item.key}
                style={{ position: "absolute", top: item.start, width: "100%" }}
                className="grid grid-cols-6 px-4 py-3 text-sm border-b border-gray-800/50 hover:bg-gray-800/50 transition-colors"
              >
                <span className="font-bold text-white">{symbol}</span>
                <span className="text-yellow-400">
                  ${q?.price?.toFixed(2) ?? "—"}
                </span>
                <span className="text-blue-400">
                  ${q?.bid?.toFixed(2) ?? "—"}
                </span>
                <span className="text-purple-400">
                  ${q?.ask?.toFixed(2) ?? "—"}
                </span>
                <span className={isPositive ? "text-green-400" : "text-red-400"}>
                  {isPositive ? "▲" : "▼"}{" "}
                  {Math.abs(q?.changePercent ?? 0).toFixed(2)}%
                </span>
                <span className="text-gray-400">
                  {q?.volume?.toLocaleString() ?? "—"}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
