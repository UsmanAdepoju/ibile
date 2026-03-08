import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  const warriors = await db.warrior.findMany({ orderBy: { id: "asc" } });
  return NextResponse.json(warriors);
}
