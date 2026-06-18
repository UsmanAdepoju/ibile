import { db } from "@/lib/db";

const label: React.CSSProperties = {
  fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
  fontSize: "0.7rem",
  letterSpacing: "0.2em",
  textTransform: "uppercase" as const,
  display: "block",
  marginBottom: "1.25rem",
};

export default async function ProverbsPage() {
  const proverbs = await db.proverb.findMany({ orderBy: { id: "asc" } });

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
            marginBottom: "0.75rem",
          }}>Owe</h1>
          <p style={{
            fontFamily: "var(--font-lora), Georgia, serif",
            fontStyle: "italic",
            fontSize: "1.1rem",
            color: "var(--bronze)",
            marginBottom: "2rem",
            opacity: 0.85,
          }}>Yoruba Proverbs</p>
          <p style={{
            fontFamily: "var(--font-lora), Georgia, serif",
            fontSize: "clamp(1rem, 2vw, 1.1rem)",
            lineHeight: 1.9,
            opacity: 0.78,
            maxWidth: "560px",
          }}>
            Owe l'ẹsin ọ̀rọ̀ — a proverb is the horse of speech. Yoruba proverbs are not decorations; they are compressed centuries of observation, used to end arguments, counsel the young, and name what plain language cannot reach.
          </p>
        </div>
      </section>

      {/* ── Proverbs List ── */}
      <section style={{ background: "var(--linen)", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: "760px", margin: "0 auto" }}>
          <span style={{ ...label, color: "var(--warm-brown)" }}>The Collection</span>
          <hr style={{ marginBottom: "3rem" }} />
          <div>
            {proverbs.map((p) => (
              <div key={p.id} style={{
                borderBottom: "1px solid rgba(107,79,58,0.15)",
                padding: "2.5rem 0",
              }}>
                <p style={{
                  fontFamily: "var(--font-playfair), Georgia, serif",
                  fontStyle: "italic",
                  fontWeight: "400",
                  fontSize: "clamp(1.2rem, 2.5vw, 1.6rem)",
                  color: "var(--terracotta)",
                  lineHeight: 1.45,
                  marginBottom: "1rem",
                }}>
                  &ldquo;{p.yoruba}&rdquo;
                </p>
                <p style={{
                  fontFamily: "var(--font-lora), Georgia, serif",
                  fontSize: "1rem",
                  color: "var(--warm-brown)",
                  lineHeight: 1.75,
                  marginBottom: p.explanation ? "1rem" : 0,
                }}>{p.english}</p>
                {p.explanation && (
                  <p style={{
                    fontFamily: "var(--font-lora), Georgia, serif",
                    fontSize: "0.85rem",
                    color: "var(--warm-brown)",
                    lineHeight: 1.75,
                    marginBottom: 0,
                    marginLeft: "1.5rem",
                    opacity: 0.8,
                  }}>{p.explanation}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
