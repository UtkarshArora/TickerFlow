"use client";
import { useEffect } from "react";
import { useAlpacaStream } from "@/hooks/useWebSocket";
import { usePriceStore } from "@/store/priceStore";
import type { Quote } from "@/lib/types";

interface Props {
  symbols: string[];
  initialQuotes: Record<string, Quote>;
}

export function PriceStream({ symbols, initialQuotes }: Props) {
  const initPrices = usePriceStore((s) => s.initPrices);

  useEffect(() => {
    initPrices(initialQuotes);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useAlpacaStream(symbols);

  return null;
}
