import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const ibadanOnly = searchParams.get("ibadan") === "true";

  const places = await db.place.findMany({
    where: ibadanOnly ? { isIbadan: true } : undefined,
    orderBy: [{ isIbadan: "desc" }, { id: "asc" }],
  });
  return NextResponse.json(places);
}
