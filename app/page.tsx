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
  { href: "/proverbs",   title: "Owe",        desc: "The proverbs your grandfather used to end arguments with. Rotating daily." },
  { href: "/dictionary", title: "Dictionary",  desc: "You think of it in English. We will find it in Yoruba." },
  { href: "/numbers",    title: "Numbers",     desc: "Yoruba counts in twenties. Your brain will disagree. Then it will come around." },
  { href: "/warriors",   title: "Warriors",    desc: "Before Ibadan was a city, it was a war camp. These are the people who built it." },
  { href: "/ibadan",     title: "Ibadan",      desc: "Founded as a war camp in 1829. For a century, no king — just a council of war chiefs. The warrior ethos came first." },
  { href: "/wordle",     title: "Wọ́dù",       desc: "One word. Six tries. Good luck." },
  { href: "/scrabble",   title: "Scrabble",    desc: "Yoruba tiles. Real words. May the best speaker win." },
];

const label: React.CSSProperties = {
  fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
  fontSize: "0.7rem",
  letterSpacing: "0.2em",
  textTransform: "uppercase" as const,
  color: "var(--warm-brown)",
  marginBottom: "1.25rem",
  display: "block",
};

export default async function Home() {
  const [proverb, wordOfDay] = await Promise.all([getDailyProverb(), getWordOfDay()]);

  return (
    <div>

      {/* ── Hero ── */}
      <section style={{ background: "var(--deep-earth)", color: "var(--cream)", padding: "7rem 1.5rem 6rem", textAlign: "center" }}>
        <div style={{ maxWidth: "660px", margin: "0 auto" }}>
          <h1 style={{
            fontSize: "clamp(3.5rem, 8vw, 6rem)",
            fontWeight: "400",
            margin: "0 0 0.4rem",
            fontFamily: "var(--font-playfair), Georgia, serif",
            letterSpacing: "0.01em",
            lineHeight: 1,
          }}>Gbòngbò</h1>
          <p style={{
            fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
            fontSize: "0.7rem",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            opacity: 0.55,
            marginBottom: "3rem",
          }}>roots · identity · community</p>
          <p style={{
            fontFamily: "var(--font-lora), Georgia, serif",
            fontSize: "clamp(1rem, 2vw, 1.15rem)",
            lineHeight: 1.9,
            opacity: 0.88,
            marginBottom: "0",
          }}>
            This project exists to restore identity, values, and community, starting with the Yoruba people, because that is where I can speak with honesty and authority. My belief is that a united Nigeria is only possible when each people knows who they are. You cannot contribute what you have lost.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap", marginTop: "3.5rem" }}>
            <Link href="/proverbs" style={{
              background: "var(--cream)",
              color: "var(--terracotta)",
              padding: "0.9rem 2.5rem",
              fontWeight: "600",
              textDecoration: "none",
              fontSize: "0.85rem",
              fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
              letterSpacing: "0.04em",
            }}>Read Today's Owe</Link>
            <Link href="/dictionary" style={{
              border: "1px solid rgba(245,239,224,0.35)",
              color: "var(--cream)",
              padding: "0.9rem 2.5rem",
              fontWeight: "600",
              textDecoration: "none",
              fontSize: "0.85rem",
              fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
              letterSpacing: "0.04em",
            }}>Look Up a Word</Link>
          </div>
        </div>
      </section>

      {/* ── Owe of the Day ── */}
      {proverb && (
        <section style={{ background: "var(--linen)", padding: "5rem 1.5rem" }}>
          <div style={{ maxWidth: "760px", margin: "0 auto" }}>
            <span style={label}>Owe of the Day</span>
            <hr />
            <blockquote style={{
              margin: "2.5rem 0 1.75rem",
              fontFamily: "var(--font-playfair), Georgia, serif",
              fontSize: "clamp(1.5rem, 3.5vw, 2.3rem)",
              fontStyle: "italic",
              fontWeight: "400",
              color: "var(--terracotta)",
              lineHeight: 1.45,
              padding: 0,
            }}>
              &ldquo;{proverb.yoruba}&rdquo;
            </blockquote>
            <p style={{
              fontFamily: "var(--font-lora), Georgia, serif",
              fontSize: "1rem",
              color: "var(--deep-earth)",
              lineHeight: 1.75,
              marginBottom: "0.6rem",
              opacity: 0.75,
            }}>{proverb.english}</p>
            {proverb.explanation && (
              <p style={{
                fontFamily: "var(--font-lora), Georgia, serif",
                fontSize: "0.9rem",
                color: "var(--warm-brown)",
                lineHeight: 1.75,
                marginBottom: 0,
              }}>{proverb.explanation}</p>
            )}
            <hr style={{ marginTop: "2.5rem", marginBottom: "1.5rem" }} />
            <Link href="/proverbs" style={{
              fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
              fontSize: "0.8rem",
              letterSpacing: "0.08em",
              color: "var(--terracotta)",
              textDecoration: "none",
            }}>More proverbs →</Link>
          </div>
        </section>
      )}

      {/* ── Today's Word strip ── */}
      {wordOfDay && (
        <section style={{ background: "var(--deep-earth)", padding: "2.25rem 1.5rem" }}>
          <div style={{
            maxWidth: "900px",
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "2rem",
            flexWrap: "wrap",
          }}>
            <div>
              <span style={{ ...label, color: "var(--bronze)", marginBottom: "0.4rem" }}>Today's Word</span>
              <p style={{
                fontFamily: "var(--font-lora), Georgia, serif",
                color: "var(--linen)",
                fontSize: "0.9rem",
                opacity: 0.7,
                margin: 0,
              }}>
                {wordOfDay.yoruba.trim().length} letters{wordOfDay.category ? ` · ${wordOfDay.category}` : ""}
              </p>
            </div>
            <div style={{ display: "flex", gap: "0.35rem" }}>
              {Array.from({ length: wordOfDay.yoruba.trim().length }).map((_, i) => (
                <div key={i} style={{
                  width: "38px",
                  height: "38px",
                  border: "1px solid rgba(245,239,224,0.18)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "var(--font-playfair), Georgia, serif",
                  fontSize: "1rem",
                  color: "rgba(245,239,224,0.25)",
                }}>?</div>
              ))}
            </div>
            <Link href="/wordle" style={{
              fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
              fontSize: "0.8rem",
              letterSpacing: "0.08em",
              color: "var(--cream)",
              textDecoration: "none",
              border: "1px solid rgba(245,239,224,0.25)",
              padding: "0.65rem 1.5rem",
              whiteSpace: "nowrap",
            }}>Play Wọ́dù →</Link>
          </div>
        </section>
      )}

      {/* ── What's here ── */}
      <section style={{ background: "var(--cream)", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <div style={{ marginBottom: "3rem" }}>
            <h2 style={{
              fontFamily: "var(--font-playfair), Georgia, serif",
              fontWeight: "400",
              fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
              color: "var(--deep-earth)",
              marginBottom: "0.5rem",
            }}>What's here</h2>
            <p style={{
              fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
              fontSize: "0.82rem",
              color: "var(--warm-brown)",
              letterSpacing: "0.02em",
              margin: 0,
            }}>This is the beginning. More is coming.</p>
          </div>
          <div>
            {features.map((f) => (
              <Link key={f.href} href={f.href} className="feature-row">
                <h3 style={{
                  fontFamily: "var(--font-playfair), Georgia, serif",
                  fontWeight: "400",
                  fontSize: "1.25rem",
                  color: "var(--terracotta)",
                  margin: 0,
                }}>{f.title}</h3>
                <p style={{
                  fontFamily: "var(--font-lora), Georgia, serif",
                  fontSize: "0.9rem",
                  color: "var(--warm-brown)",
                  lineHeight: 1.65,
                  margin: 0,
                }}>{f.desc}</p>
                <span className="feature-arrow" style={{
                  fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
                  fontSize: "1rem",
                  color: "var(--terracotta)",
                  opacity: 0.5,
                }}>→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Worth knowing ── */}
      <section style={{ background: "var(--linen)", padding: "4.5rem 1.5rem" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <span style={label}>Worth knowing</span>
          <hr style={{ marginBottom: "2.5rem" }} />
          <div className="worth-grid">
            <p style={{
              fontFamily: "var(--font-lora), Georgia, serif",
              fontSize: "0.95rem",
              lineHeight: 1.85,
              color: "var(--deep-earth)",
              margin: 0,
            }}>
              Yoruba counts in twenties. To say 35, you say "five less than forty." The language built subtraction into everyday arithmetic — long before anyone called it a number system.
            </p>
            <p style={{
              fontFamily: "var(--font-lora), Georgia, serif",
              fontSize: "0.95rem",
              lineHeight: 1.85,
              color: "var(--deep-earth)",
              margin: 0,
            }}>
              For over a century after its founding in 1829, Ibadan had no king. The warriors who built it governed through a council ranked by battlefield achievement. The Olubadan title was created in 1936. What they built before that is still worth understanding.
            </p>
          </div>
        </div>
      </section>

      {/* ── Ibadan ── */}
      <section style={{ background: "var(--deep-earth)", color: "var(--linen)", padding: "6rem 1.5rem" }}>
        <div style={{ maxWidth: "760px", margin: "0 auto" }}>
          <span style={{ ...label, color: "var(--bronze)" }}>Ìbàdàn ò gb'ádé</span>
          <hr style={{ borderColor: "rgba(232,217,192,0.12)", marginBottom: "3rem" }} />
          <h2 style={{
            fontFamily: "var(--font-playfair), Georgia, serif",
            fontWeight: "400",
            fontSize: "clamp(2rem, 5vw, 3.2rem)",
            color: "var(--cream)",
            marginBottom: "1.75rem",
            lineHeight: 1.15,
          }}>For a century, Ibadan refused a king</h2>
          <p style={{
            fontFamily: "var(--font-lora), Georgia, serif",
            fontSize: "1rem",
            lineHeight: 1.9,
            opacity: 0.75,
            marginBottom: "3rem",
          }}>
            It started as a war camp in 1829. Warriors from Ife, Oyo, Ijebu, and others came together after the fall of the Old Oyo Empire and built something remarkable: the largest city in West Africa by area. For over a century, they refused to install a king — the city was run by a council of war chiefs ranked by battlefield achievement. The Olubadan title was only created in 1936. The warrior ethos, however, was already written into the city's bones.
          </p>
          <Link href="/ibadan" style={{
            fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
            fontSize: "0.8rem",
            letterSpacing: "0.08em",
            color: "var(--cream)",
            textDecoration: "none",
            borderBottom: "1px solid rgba(245,239,224,0.3)",
            paddingBottom: "3px",
          }}>Explore Ibadan →</Link>
        </div>
      </section>

    </div>
  );
}
