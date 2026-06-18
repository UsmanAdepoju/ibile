import Link from "next/link";
import { db } from "@/lib/db";

async function getWarriors() {
  return db.warrior.findMany({ take: 3, orderBy: { id: "asc" } });
}

const label: React.CSSProperties = {
  fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
  fontSize: "0.7rem",
  letterSpacing: "0.2em",
  textTransform: "uppercase" as const,
  display: "block",
  marginBottom: "1.25rem",
};

const sections = [
  {
    href: "/proverbs",
    title: "Owe — Proverbs",
    desc: "Yoruba thought is carried in its proverbs. Each one is a compression of centuries of observation. The elders did not waste words.",
  },
  {
    href: "/dictionary",
    title: "Language",
    desc: "Look up words, hear how they are constructed, understand why Yoruba sounds the way it does. The language is not a barrier. It is the door.",
  },
  {
    href: "/numbers",
    title: "Numbers",
    desc: "Yoruba arithmetic is built on twenty. Once you understand that, an entire logic opens up — and you realise the system is not strange. It is precise.",
  },
  {
    href: "/warriors",
    title: "Warriors",
    desc: "The Yoruba warrior tradition is not mythology. These were real people, real battles, real consequences. They shaped the geography you live in now.",
  },
  {
    href: "/ibadan",
    title: "Ibadan",
    desc: "Founded as a war camp in 1829. For a century, no king — just a council of war chiefs. The Olubadan title came in 1936. The ethos came earlier.",
  },
];

const states = [
  { name: "Oyo",      note: "Seat of the Old Oyo Empire — once the most powerful kingdom in West Africa." },
  { name: "Osun",     note: "Home of the Osun-Osogbo Sacred Grove, a UNESCO World Heritage Site." },
  { name: "Ekiti",    note: "The highlands. Known for its warrior culture and fierce defense of independence." },
  { name: "Ondo",     note: "Rich in history and natural resources, stretching from rainforest to coastline." },
  { name: "Ogun",     note: "Named after the god of iron. The gateway state, where south meets west." },
  { name: "Lagos",    note: "The commercial capital of Nigeria. Yoruba at its roots, the world at its door." },
];

export default async function YorubaPage() {
  const warriors = await getWarriors();

  return (
    <div>

      {/* ── Hero ── */}
      <section style={{ background: "var(--deep-earth)", color: "var(--cream)", padding: "7rem 1.5rem 5rem" }}>
        <div style={{ maxWidth: "760px" }}>
          <span style={{ ...label, color: "var(--bronze)" }}>Gbòngbò</span>
          <hr style={{ borderColor: "rgba(166,124,61,0.25)", marginBottom: "2.5rem" }} />
          <h1 style={{
            fontFamily: "var(--font-playfair), Georgia, serif",
            fontWeight: "400",
            fontSize: "clamp(3rem, 7vw, 5rem)",
            color: "var(--cream)",
            lineHeight: 1.05,
            marginBottom: "2rem",
          }}>Yoruba</h1>
          <p style={{
            fontFamily: "var(--font-lora), Georgia, serif",
            fontSize: "clamp(1rem, 2vw, 1.15rem)",
            lineHeight: 1.9,
            opacity: 0.78,
            maxWidth: "580px",
          }}>
            Over forty million people. Six states and a diaspora that circles the globe. A language with three tones. A counting system built on twenty. A history that runs from the ancient city of Ile-Ife — considered the source of Yoruba civilisation — through the rise and fall of the Old Oyo Empire and into the present. This is where we start.
          </p>
        </div>
      </section>

      {/* ── What's here ── */}
      <section style={{ background: "var(--cream)", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <span style={{ ...label, color: "var(--warm-brown)" }}>Explore</span>
          <hr style={{ marginBottom: "3rem" }} />
          <div>
            {sections.map((s) => (
              <Link key={s.href} href={s.href} className="feature-row">
                <h3 style={{
                  fontFamily: "var(--font-playfair), Georgia, serif",
                  fontWeight: "400",
                  fontSize: "1.2rem",
                  color: "var(--terracotta)",
                  margin: 0,
                }}>{s.title}</h3>
                <p style={{
                  fontFamily: "var(--font-lora), Georgia, serif",
                  fontSize: "0.9rem",
                  color: "var(--warm-brown)",
                  lineHeight: 1.65,
                  margin: 0,
                }}>{s.desc}</p>
                <span className="feature-arrow" style={{ color: "var(--terracotta)", opacity: 0.5, fontSize: "1rem" }}>→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── States ── */}
      <section style={{ background: "var(--linen)", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <span style={{ ...label, color: "var(--warm-brown)" }}>The Yoruba States</span>
          <hr style={{ marginBottom: "3rem" }} />
          <p style={{
            fontFamily: "var(--font-lora), Georgia, serif",
            fontSize: "0.95rem",
            lineHeight: 1.85,
            color: "var(--deep-earth)",
            opacity: 0.8,
            maxWidth: "600px",
            marginBottom: "3rem",
          }}>
            The Yoruba heartland sits in southwestern Nigeria. Six states form the core, though Yoruba communities extend into Kogi, Kwara, and across the borders into Benin and Togo. Each state has its own character — its own warriors, its own festivals, its own claim on history.
          </p>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "0",
          }}>
            {states.map((s, i) => (
              <div key={s.name} style={{
                padding: i % 2 === 0 ? "1.75rem 2.5rem 1.75rem 0" : "1.75rem 0 1.75rem 2.5rem",
                borderBottom: "1px solid rgba(107,79,58,0.15)",
                borderRight: i % 2 === 0 ? "1px solid rgba(107,79,58,0.15)" : "none",
              }}>
                <h3 style={{
                  fontFamily: "var(--font-playfair), Georgia, serif",
                  fontWeight: "400",
                  fontSize: "1.3rem",
                  color: "var(--terracotta)",
                  marginBottom: "0.5rem",
                }}>{s.name}</h3>
                <p style={{
                  fontFamily: "var(--font-lora), Georgia, serif",
                  fontSize: "0.88rem",
                  color: "var(--warm-brown)",
                  lineHeight: 1.65,
                  margin: 0,
                }}>{s.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Warriors ── */}
      {warriors.length > 0 && (
        <section style={{ background: "var(--cream)", padding: "5rem 1.5rem" }}>
          <div style={{ maxWidth: "900px", margin: "0 auto" }}>
            <span style={{ ...label, color: "var(--warm-brown)" }}>Warriors</span>
            <hr style={{ marginBottom: "1rem" }} />
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              marginBottom: "2.5rem",
              flexWrap: "wrap",
              gap: "1rem",
            }}>
              <h2 style={{
                fontFamily: "var(--font-playfair), Georgia, serif",
                fontWeight: "400",
                fontSize: "clamp(1.6rem, 3.5vw, 2.2rem)",
                color: "var(--deep-earth)",
                margin: 0,
              }}>The people who built it</h2>
              <Link href="/warriors" style={{
                fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
                fontSize: "0.8rem",
                letterSpacing: "0.06em",
                color: "var(--terracotta)",
                textDecoration: "none",
                borderBottom: "1px solid var(--terracotta)",
                paddingBottom: "2px",
              }}>All warriors →</Link>
            </div>
            <div>
              {warriors.map((w) => (
                <div key={w.id} style={{
                  borderBottom: "1px solid rgba(107,79,58,0.15)",
                  padding: "2rem 0",
                }}>
                  <div style={{
                    display: "flex",
                    gap: "2rem",
                    alignItems: "baseline",
                    flexWrap: "wrap",
                    marginBottom: "0.75rem",
                  }}>
                    <h3 style={{
                      fontFamily: "var(--font-playfair), Georgia, serif",
                      fontWeight: "400",
                      fontSize: "1.3rem",
                      color: "var(--terracotta)",
                      margin: 0,
                    }}>{w.name}</h3>
                    {w.yorubaName && (
                      <span style={{
                        fontFamily: "var(--font-lora), Georgia, serif",
                        fontSize: "0.9rem",
                        fontStyle: "italic",
                        color: "var(--warm-brown)",
                      }}>{w.yorubaName}</span>
                    )}
                    {w.period && (
                      <span style={{
                        fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
                        fontSize: "0.75rem",
                        letterSpacing: "0.1em",
                        color: "var(--warm-brown)",
                        opacity: 0.6,
                        textTransform: "uppercase",
                      }}>{w.period}</span>
                    )}
                  </div>
                  <p style={{
                    fontFamily: "var(--font-lora), Georgia, serif",
                    fontSize: "0.92rem",
                    color: "var(--warm-brown)",
                    lineHeight: 1.75,
                    margin: 0,
                    maxWidth: "680px",
                  }}>{w.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Ibadan ── */}
      <section style={{ background: "var(--deep-earth)", color: "var(--linen)", padding: "6rem 1.5rem" }}>
        <div style={{ maxWidth: "760px", margin: "0 auto" }}>
          <span style={{ ...label, color: "var(--bronze)" }}>Featured City</span>
          <hr style={{ borderColor: "rgba(232,217,192,0.12)", marginBottom: "3rem" }} />
          <h2 style={{
            fontFamily: "var(--font-playfair), Georgia, serif",
            fontWeight: "400",
            fontSize: "clamp(2rem, 5vw, 3rem)",
            color: "var(--cream)",
            marginBottom: "1.5rem",
            lineHeight: 1.15,
          }}>Ibadan — Ìbàdàn ò gb'ádé</h2>
          <p style={{
            fontFamily: "var(--font-lora), Georgia, serif",
            fontSize: "1rem",
            lineHeight: 1.9,
            opacity: 0.75,
            marginBottom: "2.5rem",
          }}>
            For over a century after its founding in 1829, Ibadan had no king. The warriors who built it from a war camp governed through a council ranked by battlefield achievement. "Ìbàdàn ò gb'ádé" — Ibadan does not wear the crown — was the ethos, not just a saying. The Olubadan title was created in 1936. What those first warriors built before it is still worth understanding.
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
