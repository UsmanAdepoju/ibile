import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  const numbers = await db.numberWord.findMany({ orderBy: { number: "asc" } });
  return NextResponse.json(numbers);
}
