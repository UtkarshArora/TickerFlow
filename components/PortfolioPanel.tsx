"use client";
import { useState } from "react";
import { usePortfolio } from "@/hooks/usePortfolio";
import { usePriceStore } from "@/store/priceStore";

export function PortfolioPanel() {
  const { data: positions = [], addMutation, deleteMutation, isLoading } = usePortfolio();
  const prices = usePriceStore((s) => s.prices);
  const [form, setForm] = useState({ symbol: "", shares: "", avgCost: "" });

  const enriched = positions.map((p) => {
    const currentPrice = prices[p.symbol]?.price ?? p.avgCost;
    const marketValue = currentPrice * p.shares;
    const unrealizedPnL = (currentPrice - p.avgCost) * p.shares;
    const unrealizedPnLPercent = ((currentPrice - p.avgCost) / p.avgCost) * 100;
    return { ...p, currentPrice, marketValue, unrealizedPnL, unrealizedPnLPercent };
  });

  const totalValue = enriched.reduce((sum, p) => sum + p.marketValue, 0);
  const totalPnL = enriched.reduce((sum, p) => sum + p.unrealizedPnL, 0);

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!form.symbol || !form.shares || !form.avgCost) return;
    addMutation.mutate({
      symbol: form.symbol.toUpperCase(),
      shares: Number(form.shares),
      avgCost: Number(form.avgCost),
    });
    setForm({ symbol: "", shares: "", avgCost: "" });
  }

  return (
    <div className="bg-gray-900 rounded-lg p-4 h-full flex flex-col gap-4">
      <div className="border-b border-gray-800 pb-3">
        <h2 className="text-sm font-bold text-gray-400 mb-2 uppercase tracking-wider">Portfolio</h2>
        <div className="flex justify-between">
          <div>
            <p className="text-xs text-gray-500">Total Value</p>
            <p className="text-xl font-bold text-white">
              ${totalValue.toLocaleString("en-US", { minimumFractionDigits: 2 })}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500">Unrealized P&L</p>
            <p className={`text-xl font-bold ${totalPnL >= 0 ? "text-green-400" : "text-red-400"}`}>
              {totalPnL >= 0 ? "+" : ""}${totalPnL.toFixed(2)}
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-2">
        {isLoading
          ? Array(3)
              .fill(0)
              .map((_, i) => (
                <div key={i} className="h-14 bg-gray-800 animate-pulse rounded" />
              ))
          : enriched.map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between bg-gray-800/50 rounded px-3 py-2"
              >
                <div>
                  <p className="font-bold text-white text-sm">{p.symbol}</p>
                  <p className="text-xs text-gray-500">
                    {p.shares} shares @ ${p.avgCost}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-yellow-400">${p.marketValue.toFixed(2)}</p>
                  <p
                    className={`text-xs ${
                      p.unrealizedPnL >= 0 ? "text-green-400" : "text-red-400"
                    }`}
                  >
                    {p.unrealizedPnL >= 0 ? "+" : ""}
                    {p.unrealizedPnLPercent.toFixed(2)}%
                  </p>
                </div>
                <button
                  onClick={() => deleteMutation.mutate(p.id)}
                  className="ml-2 text-gray-600 hover:text-red-400 text-xs transition-colors"
                >
                  ✕
                </button>
              </div>
            ))}
      </div>

      <form onSubmit={handleAdd} className="border-t border-gray-800 pt-3 space-y-2">
        <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider">Add Position</p>
        <div className="grid grid-cols-3 gap-2">
          {[
            { key: "symbol", placeholder: "AAPL" },
            { key: "shares", placeholder: "Shares" },
            { key: "avgCost", placeholder: "Avg Cost" },
          ].map(({ key, placeholder }) => (
            <input
              key={key}
              placeholder={placeholder}
              value={form[key as keyof typeof form]}
              onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
              className="bg-gray-800 border border-gray-700 rounded px-2 py-1 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-green-500"
            />
          ))}
        </div>
        <button
          type="submit"
          disabled={addMutation.isPending}
          className="w-full bg-green-500/20 hover:bg-green-500/30 text-green-400 border border-green-500/30 rounded py-1 text-xs font-bold transition-colors disabled:opacity-50"
        >
          {addMutation.isPending ? "Adding..." : "+ Add Position"}
        </button>
      </form>
    </div>
  );
}
