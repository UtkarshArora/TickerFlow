import { create } from "zustand";
import type { Quote } from "@/lib/types";

interface PriceStore {
  prices: Record<string, Quote>;
  updatePrice: (symbol: string, update: Partial<Quote>) => void;
  initPrices: (initial: Record<string, Quote>) => void;
}

export const usePriceStore = create<PriceStore>((set) => ({
  prices: {},
  initPrices: (initial) => set({ prices: initial }),
  updatePrice: (symbol, update) =>
    set((state) => ({
      prices: {
        ...state.prices,
        [symbol]: { ...state.prices[symbol], ...update, symbol },
      },
    })),
}));
