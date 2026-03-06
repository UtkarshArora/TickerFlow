"use client";
import { useEffect, useRef } from "react";
import { usePriceStore } from "@/store/priceStore";

const WS_URL =
  process.env.NEXT_PUBLIC_ALPACA_WS_URL ??
  "wss://stream.data.alpaca.markets/v2/iex";

export function useAlpacaStream(symbols: string[]) {
  const wsRef = useRef<WebSocket | null>(null);
  const updatePrice = usePriceStore((s) => s.updatePrice);

  useEffect(() => {
    if (!symbols.length) return;

    const ws = new WebSocket(WS_URL);
    wsRef.current = ws;

    ws.onopen = () => {
      ws.send(
        JSON.stringify({
          action: "auth",
          key: process.env.NEXT_PUBLIC_ALPACA_API_KEY,
          secret: process.env.NEXT_PUBLIC_ALPACA_SECRET_KEY,
        })
      );
    };

    ws.onmessage = (event) => {
      const messages = JSON.parse(event.data);
      for (const msg of messages) {
        if (msg.T === "success" && msg.msg === "authenticated") {
          ws.send(JSON.stringify({ action: "subscribe", quotes: symbols }));
        }
        if (msg.T === "q") {
          updatePrice(msg.S, { bid: msg.bp, ask: msg.ap, price: msg.ap, timestamp: msg.t });
        }
        if (msg.T === "t") {
          updatePrice(msg.S, { price: msg.p, volume: msg.s, timestamp: msg.t });
        }
      }
    };

    ws.onerror = (err) => console.error("WebSocket error:", err);

    return () => {
      if (ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({ action: "unsubscribe", quotes: symbols }));
      }
      ws.close();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [symbols.join(",")]);

  return wsRef;
}
