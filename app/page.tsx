import Link from "next/link";
import { db } from "@/lib/db";
import { getDayIndex } from "@/lib/yoruba";

async function getDailyProverb() {
  const total = await db.proverb.count();
  const idx = getDayIndex() % total;
  return db.proverb.findFirst({ skip: idx, orderBy: { id: "asc" } });
}

async function getWordOfDay() {
  const words = await db.word.findMany({ where: { isWordleWord: true } });
  const idx = getDayIndex() % words.length;
  return words[idx];
}

const features = [
  { href: "/wordle", emoji: "🔤", title: "Yoruba Wordle", desc: "Guess the daily Yoruba word in 6 tries.", color: "#538d4e" },
  { href: "/scrabble", emoji: "🎲", title: "Yoruba Scrabble", desc: "Form words from Yoruba letter tiles for points.", color: "#8b1a1a" },
  { href: "/proverbs", emoji: "📜", title: "Daily Owe", desc: "10 rotating Yoruba proverbs with English meanings.", color: "#d4780a" },
  { href: "/dictionary", emoji: "📖", title: "Dictionary", desc: "Translate English words to Yoruba via database + AI.", color: "#2d6a4f" },
  { href: "/numbers", emoji: "🔢", title: "Yoruba Numbers", desc: "Master Yoruba's base-20 counting system interactively.", color: "#5c3317" },
  { href: "/warriors", emoji: "⚔️", title: "Yoruba Warriors", desc: "Profiles of the great warriors who shaped Yoruba history.", color: "#1a1a5e" },
  { href: "/ibadan", emoji: "🏙️", title: "Ibadan", desc: "Explore Ibadan's landmarks, culture, and sacred places.", color: "#4a0e0e" },
];

export default async function Home() {
  const [proverb, wordOfDay] = await Promise.all([getDailyProverb(), getWordOfDay()]);

  return (
    <div>
      <section style={{ background: "linear-gradient(135deg, var(--accent) 0%, #5c1010 60%, var(--accent2) 100%)", color: "white", padding: "5rem 1rem 4rem", textAlign: "center" }}>
        <div style={{ maxWidth: "700px", margin: "0 auto" }}>
          <div style={{ fontSize: "3rem", marginBottom: "0.5rem" }}>🥁</div>
          <h1 style={{ fontSize: "clamp(2rem,5vw,3.5rem)", fontWeight: "bold", margin: "0 0 1rem" }}>Yoruba Hub</h1>
          <p style={{ fontSize: "1.2rem", opacity: 0.9, lineHeight: 1.6, marginBottom: "0.5rem" }}>Learn Yoruba. Play games. Discover Ibadan.</p>
          <p style={{ fontSize: "1rem", opacity: 0.75, marginBottom: "2rem" }}>The playful gateway to one of West Africa's richest languages and cultures.</p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/wordle" style={{ background: "white", color: "var(--accent)", padding: "0.75rem 2rem", borderRadius: "8px", fontWeight: "bold", textDecoration: "none", fontSize: "1.05rem" }}>Play Yoruba Wordle</Link>
            <Link href="/dictionary" style={{ background: "rgba(255,255,255,0.15)", color: "white", padding: "0.75rem 2rem", borderRadius: "8px", fontWeight: "bold", textDecoration: "none", fontSize: "1.05rem", border: "2px solid rgba(255,255,255,0.4)" }}>Translate a Word</Link>
          </div>
        </div>
      </section>

      <section style={{ maxWidth: "1000px", margin: "0 auto", padding: "3rem 1rem 0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
        {proverb && (
          <div style={{ background: "var(--surface)", border: "2px solid var(--accent2)", borderRadius: "12px", padding: "1.5rem" }}>
            <div style={{ fontSize: "0.8rem", fontWeight: "bold", color: "var(--accent2)", letterSpacing: "0.1em", marginBottom: "0.5rem" }}>📜 OWE OF THE DAY</div>
            <p style={{ fontSize: "1.1rem", fontStyle: "italic", fontWeight: "bold", color: "var(--accent)", marginBottom: "0.5rem" }}>"{proverb.yoruba}"</p>
            <p style={{ color: "var(--muted)", fontSize: "0.95rem", marginBottom: "0.75rem" }}>{proverb.english}</p>
            {proverb.explanation && <p style={{ fontSize: "0.85rem", color: "var(--fg)", lineHeight: 1.5 }}>{proverb.explanation}</p>}
            <Link href="/proverbs" style={{ fontSize: "0.85rem", color: "var(--accent)", marginTop: "1rem", display: "inline-block" }}>See all 10 today's proverbs →</Link>
          </div>
        )}
        {wordOfDay && (
          <div style={{ background: "var(--surface)", border: "2px solid var(--green)", borderRadius: "12px", padding: "1.5rem" }}>
            <div style={{ fontSize: "0.8rem", fontWeight: "bold", color: "var(--green)", letterSpacing: "0.1em", marginBottom: "0.5rem" }}>🔤 WORDLE WORD TODAY</div>
            <p style={{ fontSize: "0.9rem", color: "var(--muted)", marginBottom: "0.5rem" }}>Today's word has <strong>{wordOfDay.yoruba.trim().length} letters</strong>. Can you guess it?</p>
            <div style={{ display: "flex", gap: "0.4rem", marginBottom: "1rem" }}>
              {Array.from({ length: wordOfDay.yoruba.trim().length }).map((_, i) => (
                <div key={i} style={{ width: "40px", height: "40px", border: "2px solid var(--border)", borderRadius: "4px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem", fontWeight: "bold", color: "var(--muted)" }}>?</div>
              ))}
            </div>
            <p style={{ fontSize: "0.8rem", color: "var(--muted)", marginBottom: "0.75rem" }}>Category: {wordOfDay.category}</p>
            <Link href="/wordle" style={{ background: "var(--green)", color: "white", padding: "0.5rem 1.25rem", borderRadius: "6px", fontWeight: "bold", textDecoration: "none", fontSize: "0.9rem", display: "inline-block" }}>Play Now →</Link>
          </div>
        )}
        <div style={{ background: "var(--surface)", border: "2px solid var(--border)", borderRadius: "12px", padding: "1.5rem" }}>
          <div style={{ fontSize: "0.8rem", fontWeight: "bold", color: "var(--muted)", letterSpacing: "0.1em", marginBottom: "0.5rem" }}>💡 DID YOU KNOW?</div>
          <p style={{ lineHeight: 1.6, color: "var(--fg)", marginBottom: "0.75rem" }}>Yoruba has a <strong>vigesimal</strong> (base-20) number system. The number 35 is <strong>"àádọ́gbọ̀n"</strong> — "40 minus 5".</p>
          <p style={{ lineHeight: 1.6, color: "var(--fg)", marginBottom: "0.75rem" }}>Ibadan, founded ~1829, is one of the <strong>largest cities in West Africa</strong> by area, with a rich warrior history.</p>
          <Link href="/numbers" style={{ fontSize: "0.85rem", color: "var(--accent)" }}>Learn Yoruba numbers →</Link>
        </div>
      </section>

      <section style={{ maxWidth: "1000px", margin: "0 auto", padding: "3rem 1rem" }}>
        <h2 style={{ fontSize: "1.5rem", fontWeight: "bold", color: "var(--fg)", marginBottom: "1.5rem", borderBottom: "3px solid var(--accent2)", paddingBottom: "0.5rem", display: "inline-block" }}>Explore All Features</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "1rem" }}>
          {features.map((f) => (
            <Link key={f.href} href={f.href} style={{ background: "var(--surface)", border: "2px solid var(--border)", borderRadius: "12px", padding: "1.25rem", textDecoration: "none", color: "var(--fg)", display: "block" }}>
              <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>{f.emoji}</div>
              <h3 style={{ fontWeight: "bold", fontSize: "1rem", color: f.color, marginBottom: "0.35rem" }}>{f.title}</h3>
              <p style={{ fontSize: "0.85rem", color: "var(--muted)", lineHeight: 1.5 }}>{f.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <section style={{ background: "linear-gradient(135deg, #4a0e0e, #8b1a1a)", color: "white", padding: "3rem 1rem", textAlign: "center" }}>
        <div style={{ maxWidth: "700px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "1.8rem", fontWeight: "bold", marginBottom: "1rem" }}>🏙️ Ibadan — Ìbàdàn ò gb'ádé</h2>
          <p style={{ opacity: 0.9, lineHeight: 1.7, marginBottom: "1.5rem" }}>Ibadan has no king (Oba), yet it governed itself through a council of warriors. It rose from a war camp to become the largest city in West Africa. Discover its landmarks, warriors, markets, and stories.</p>
          <Link href="/ibadan" style={{ background: "var(--accent2)", color: "white", padding: "0.75rem 2rem", borderRadius: "8px", fontWeight: "bold", textDecoration: "none", fontSize: "1rem", display: "inline-block" }}>Explore Ibadan →</Link>
        </div>
      </section>
    </div>
  );
}
