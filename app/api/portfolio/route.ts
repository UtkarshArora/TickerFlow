import { NextRequest, NextResponse } from "next/server";
import { v4 as uuid } from "uuid";
import type { PortfolioPosition } from "@/lib/types";

let portfolio: PortfolioPosition[] = [
  { id: uuid(), symbol: "AAPL", shares: 10, avgCost: 170.5 },
  { id: uuid(), symbol: "TSLA", shares: 5, avgCost: 220.0 },
  { id: uuid(), symbol: "NVDA", shares: 8, avgCost: 480.0 },
];

export async function GET() {
  return NextResponse.json(portfolio);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const newPosition: PortfolioPosition = { id: uuid(), ...body };
  portfolio.push(newPosition);
  return NextResponse.json(newPosition, { status: 201 });
}

export async function DELETE(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id");
  portfolio = portfolio.filter((p) => p.id !== id);
  return NextResponse.json({ success: true });
}
