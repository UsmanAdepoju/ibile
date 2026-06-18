import Link from "next/link";
import { db } from "@/lib/db";

const label: React.CSSProperties = {
  fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
  fontSize: "0.7rem",
  letterSpacing: "0.2em",
  textTransform: "uppercase" as const,
  display: "block",
  marginBottom: "1.25rem",
};

export default async function WarriorsPage() {
  const warriors = await db.warrior.findMany({ orderBy: { id: "asc" } });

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
          }}>Warriors</h1>
          <p style={{
            fontFamily: "var(--font-lora), Georgia, serif",
            fontSize: "clamp(1rem, 2vw, 1.1rem)",
            lineHeight: 1.9,
            opacity: 0.78,
            maxWidth: "580px",
          }}>
            The Yoruba warrior tradition is not mythology. These were real people who fought real battles with real consequences — battles that drew the borders you live inside today. Their names are recorded. Their deeds are documented. Their praise songs are still sung.
          </p>
        </div>
      </section>

      {/* ── Warriors List ── */}
      <section style={{ background: "var(--cream)", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <span style={{ ...label, color: "var(--warm-brown)" }}>The Record</span>
          <hr style={{ marginBottom: "3rem" }} />
          <div>
            {warriors.map((w) => (
              <div key={w.id} style={{
                borderBottom: "1px solid rgba(107,79,58,0.15)",
                padding: "2.75rem 0",
              }}>
                <div style={{
                  display: "flex",
                  gap: "2rem",
                  alignItems: "baseline",
                  flexWrap: "wrap",
                  marginBottom: "1rem",
                }}>
                  <h2 style={{
                    fontFamily: "var(--font-playfair), Georgia, serif",
                    fontWeight: "400",
                    fontSize: "clamp(1.4rem, 3vw, 1.9rem)",
                    color: "var(--terracotta)",
                    margin: 0,
                    lineHeight: 1.15,
                  }}>{w.name}</h2>
                  {w.yorubaName && w.yorubaName !== w.name && (
                    <span style={{
                      fontFamily: "var(--font-lora), Georgia, serif",
                      fontSize: "1rem",
                      fontStyle: "italic",
                      color: "var(--warm-brown)",
                    }}>{w.yorubaName}</span>
                  )}
                  {w.period && (
                    <span style={{
                      fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
                      fontSize: "0.72rem",
                      letterSpacing: "0.12em",
                      color: "var(--warm-brown)",
                      opacity: 0.6,
                      textTransform: "uppercase",
                    }}>{w.period}</span>
                  )}
                </div>
                <p style={{
                  fontFamily: "var(--font-lora), Georgia, serif",
                  fontSize: "0.95rem",
                  color: "var(--warm-brown)",
                  lineHeight: 1.8,
                  margin: 0,
                  maxWidth: "700px",
                }}>{w.description}</p>
                {w.achievements && (
                  <p style={{
                    fontFamily: "var(--font-lora), Georgia, serif",
                    fontSize: "0.88rem",
                    color: "var(--warm-brown)",
                    lineHeight: 1.75,
                    marginTop: "1rem",
                    marginBottom: 0,
                    opacity: 0.8,
                    maxWidth: "700px",
                  }}>{w.achievements}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Oriki note ── */}
      <section style={{ background: "var(--linen)", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: "760px", margin: "0 auto" }}>
          <span style={{ ...label, color: "var(--warm-brown)" }}>Oríkì</span>
          <hr style={{ marginBottom: "2.5rem" }} />
          <p style={{
            fontFamily: "var(--font-lora), Georgia, serif",
            fontSize: "1rem",
            lineHeight: 1.9,
            color: "var(--deep-earth)",
            marginBottom: "1.5rem",
          }}>
            Oríkì are praise poems — the primary way Yoruba culture preserved the deeds of its notable figures. They are not decorative. They are records. To recite a warrior's oríkì was to know his battles, his character, his lineage. Where written archives were absent, oríkì kept memory alive across generations.
          </p>
          <p style={{
            fontFamily: "var(--font-lora), Georgia, serif",
            fontSize: "1rem",
            lineHeight: 1.9,
            color: "var(--deep-earth)",
            marginBottom: "2rem",
          }}>
            Every warrior listed here would have had an oríkì. Some survive intact; others are fragments. This project is part of recovering what can still be recovered.
          </p>
          <Link href="/ibadan" style={{
            fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
            fontSize: "0.8rem",
            letterSpacing: "0.08em",
            color: "var(--terracotta)",
            textDecoration: "none",
            borderBottom: "1px solid var(--terracotta)",
            paddingBottom: "3px",
          }}>Explore Ibadan →</Link>
        </div>
      </section>

    </div>
  );
}
