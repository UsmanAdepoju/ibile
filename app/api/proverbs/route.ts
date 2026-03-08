import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getDayIndex } from "@/lib/yoruba";

export async function GET() {
  const total = await db.proverb.count();
  const dayIdx = getDayIndex() % total;

  // Get 10 proverbs starting from today's day index
  const proverbs = await db.proverb.findMany({
    orderBy: { id: "asc" },
    skip: dayIdx,
    take: 10,
  });

  // If we don't have enough from the skip point, wrap around
  if (proverbs.length < 10) {
    const remaining = await db.proverb.findMany({
      orderBy: { id: "asc" },
      take: 10 - proverbs.length,
    });
    proverbs.push(...remaining);
  }

  return NextResponse.json(proverbs);
}
