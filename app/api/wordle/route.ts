import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { normalizeYoruba } from "@/lib/yoruba";
import { getDayIndex } from "@/lib/yoruba";

// GET: fetch today's wordle word (we return its length but not the word itself for client-side)
export async function GET() {
  const words = await db.word.findMany({ where: { isWordleWord: true } });
  const idx = getDayIndex() % words.length;
  const word = words[idx];
  return NextResponse.json({ length: word.yoruba.trim().length, id: word.id });
}

// POST: validate a guess
export async function POST(req: NextRequest) {
  const { guess } = await req.json();
  if (!guess) return NextResponse.json({ error: "No guess provided" }, { status: 400 });

  const words = await db.word.findMany({ where: { isWordleWord: true } });
  const idx = getDayIndex() % words.length;
  const target = words[idx].yoruba.trim().toLowerCase();
  const guessNorm = guess.trim().toLowerCase();

  // Check if valid Yoruba word
  const isValid = words.some(
    (w) => normalizeYoruba(w.yoruba) === normalizeYoruba(guess) || w.yoruba.trim().toLowerCase() === guessNorm
  );

  if (!isValid) {
    return NextResponse.json({ error: "Not a valid Yoruba word" }, { status: 400 });
  }

  const targetChars = [...target];
  const guessChars = [...guessNorm];
  const result: ("correct" | "present" | "absent")[] = new Array(guessChars.length).fill("absent");
  const targetUsed = new Array(targetChars.length).fill(false);
  const guessUsed = new Array(guessChars.length).fill(false);

  // First pass: exact matches
  for (let i = 0; i < guessChars.length; i++) {
    if (guessChars[i] === targetChars[i]) {
      result[i] = "correct";
      targetUsed[i] = true;
      guessUsed[i] = true;
    }
  }

  // Second pass: present but wrong position
  for (let i = 0; i < guessChars.length; i++) {
    if (guessUsed[i]) continue;
    for (let j = 0; j < targetChars.length; j++) {
      if (!targetUsed[j] && guessChars[i] === targetChars[j]) {
        result[i] = "present";
        targetUsed[j] = true;
        break;
      }
    }
  }

  const won = result.every((r) => r === "correct");
  return NextResponse.json({
    result,
    won,
    ...(won || guess === "REVEAL" ? { word: target, english: words[idx].english } : {}),
  });
}
