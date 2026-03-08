import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { db } from "@/lib/db";
import { normalizeYoruba } from "@/lib/yoruba";

const client = new Anthropic();

export async function POST(req: NextRequest) {
  const { query } = await req.json();
  if (!query) return NextResponse.json({ error: "No query provided" }, { status: 400 });

  const q = query.trim().toLowerCase();

  // Check local DB first
  const dbResult = await db.word.findFirst({
    where: {
      OR: [
        { english: { contains: q } },
        { yoruba: { contains: q } },
      ],
    },
  });

  if (dbResult) {
    return NextResponse.json({
      source: "database",
      english: dbResult.english,
      yoruba: dbResult.yoruba,
      category: dbResult.category,
    });
  }

  // Fall back to Claude
  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json({ error: "API key not configured" }, { status: 503 });
  }

  try {
    const message = await client.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 512,
      messages: [
        {
          role: "user",
          content: `You are a Yoruba language expert. Translate the following English word or phrase to Yoruba.
Provide:
1. The Yoruba translation (with proper tonal marks)
2. Phonetic pronunciation guide
3. Example sentence in Yoruba with English translation
4. Any cultural notes if relevant

Word/phrase: "${query}"

Respond in JSON format:
{
  "english": "...",
  "yoruba": "...",
  "phonetic": "...",
  "example": { "yoruba": "...", "english": "..." },
  "note": "..."
}`,
        },
      ],
    });

    const text = message.content[0].type === "text" ? message.content[0].text : "";
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error("Invalid response format");

    const data = JSON.parse(jsonMatch[0]);
    return NextResponse.json({ source: "claude", ...data });
  } catch (err) {
    console.error("Translation error:", err);
    return NextResponse.json({ error: "Translation failed" }, { status: 500 });
  }
}
