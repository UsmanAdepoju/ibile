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

export default async function IbadanPage() {
  const places = await db.place.findMany({
    where: { isIbadan: true },
    orderBy: { id: "asc" },
  });

  return (
    <div>

      {/* ── Hero ── */}
      <section style={{ background: "var(--deep-earth)", color: "var(--cream)", padding: "7rem 1.5rem 5rem" }}>
        <div style={{ maxWidth: "760px" }}>
          <span style={{ ...label, color: "var(--bronze)" }}>Ìbàdàn ò gb'ádé</span>
          <hr style={{ borderColor: "rgba(166,124,61,0.25)", marginBottom: "2.5rem" }} />
          <h1 style={{
            fontFamily: "var(--font-playfair), Georgia, serif",
            fontWeight: "400",
            fontSize: "clamp(3rem, 7vw, 5rem)",
            color: "var(--cream)",
            lineHeight: 1.05,
            marginBottom: "0.5rem",
          }}>Ibadan</h1>
          <p style={{
            fontFamily: "var(--font-lora), Georgia, serif",
            fontStyle: "italic",
            fontSize: "1.1rem",
            color: "var(--bronze)",
            marginBottom: "2rem",
            opacity: 0.85,
          }}>Ibadan does not wear the crown.</p>
          <p style={{
            fontFamily: "var(--font-lora), Georgia, serif",
            fontSize: "clamp(1rem, 2vw, 1.1rem)",
            lineHeight: 1.9,
            opacity: 0.78,
            maxWidth: "580px",
          }}>
            Founded in 1829 as a war camp, Ibadan became the largest city in West Africa by area — and for over a century, it had no king. A council of war chiefs, ranked by battlefield achievement alone, governed one of the most powerful cities on the continent. That is where this project is rooted.
          </p>
        </div>
      </section>

      {/* ── History ── */}
      <section style={{ background: "var(--linen)", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: "760px", margin: "0 auto" }}>
          <span style={{ ...label, color: "var(--warm-brown)" }}>History</span>
          <hr style={{ marginBottom: "3rem" }} />
          <div style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }}>
            <p style={{
              fontFamily: "var(--font-lora), Georgia, serif",
              fontSize: "1rem",
              lineHeight: 1.9,
              color: "var(--deep-earth)",
            }}>
              Ibadan began as a war camp in the late 1820s, formed by warriors from Ife, Oyo, Ijebu, and other Yoruba groups in the aftermath of the collapse of the Old Oyo Empire. Its location across a range of seven hills gave it strategic advantage. Within decades, what began as a military encampment had become the most powerful city in the Yoruba interior.
            </p>
            <p style={{
              fontFamily: "var(--font-lora), Georgia, serif",
              fontSize: "1rem",
              lineHeight: 1.9,
              color: "var(--deep-earth)",
            }}>
              Unlike every other major Yoruba city, Ibadan installed no king. Governance fell to a hierarchy of military chiefs — the Balogun leading the war council, the Olubadan (when created) serving a largely ceremonial role. Rank was earned on the battlefield, not inherited. The city's ethos was captured in the phrase that became its identity: "Ìbàdàn ò gb'ádé" — Ibadan does not wear the crown.
            </p>
            <p style={{
              fontFamily: "var(--font-lora), Georgia, serif",
              fontSize: "1rem",
              lineHeight: 1.9,
              color: "var(--deep-earth)",
            }}>
              By the 1860s and 1870s, under Are-Ona-Kakanfo Latoosa and before him Oluyole and Kurumi, Ibadan controlled vast stretches of what is now southwestern Nigeria. Its armies fought the Ekitiparapo alliance, the Ijebu, and the Egba — and held its own against them all. The Olubadan title, now the city's highest traditional chieftaincy, was formally created in 1936, more than a century after the city's founding.
            </p>
            <p style={{
              fontFamily: "var(--font-lora), Georgia, serif",
              fontSize: "1rem",
              lineHeight: 1.9,
              color: "var(--deep-earth)",
            }}>
              In 1948, the University of Ibadan was established — the first university in Nigeria. The city that governed itself by the sword became the seat of the country's oldest institution of higher learning. Today Ibadan is the capital of Oyo State and one of Nigeria's most densely populated cities, still carrying the weight of a founding ethos written in warriors' bones.
            </p>
          </div>
        </div>
      </section>

      {/* ── Quick Facts ── */}
      <section style={{ background: "var(--deep-earth)", color: "var(--cream)", padding: "4rem 1.5rem" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <span style={{ ...label, color: "var(--bronze)" }}>Quick Facts</span>
          <hr style={{ borderColor: "rgba(166,124,61,0.2)", marginBottom: "3rem" }} />
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "0",
          }}>
            {[
              { label: "Founded", value: "c. 1829" },
              { label: "State", value: "Oyo State, Nigeria" },
              { label: "Governance", value: "Council of war chiefs" },
              { label: "Olubadan Title", value: "Established 1936" },
              { label: "University", value: "University of Ibadan, 1948" },
              { label: "Known As", value: "Summit of the Brown Rocks" },
            ].map((f, i) => (
              <div key={f.label} style={{
                padding: "1.75rem 0",
                borderBottom: "1px solid rgba(245,239,224,0.1)",
                borderRight: i % 2 === 0 ? "1px solid rgba(245,239,224,0.1)" : "none",
                paddingRight: i % 2 === 0 ? "2.5rem" : "0",
                paddingLeft: i % 2 === 0 ? "0" : "2.5rem",
              }}>
                <span style={{
                  fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
                  fontSize: "0.68rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "var(--bronze)",
                  display: "block",
                  marginBottom: "0.5rem",
                }}>{f.label}</span>
                <span style={{
                  fontFamily: "var(--font-playfair), Georgia, serif",
                  fontSize: "1.1rem",
                  color: "var(--cream)",
                }}>{f.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Landmarks ── */}
      {places.length > 0 && (
        <section style={{ background: "var(--cream)", padding: "5rem 1.5rem" }}>
          <div style={{ maxWidth: "900px", margin: "0 auto" }}>
            <span style={{ ...label, color: "var(--warm-brown)" }}>Landmarks</span>
            <hr style={{ marginBottom: "3rem" }} />
            <div>
              {places.map((p) => (
                <div key={p.id} style={{
                  borderBottom: "1px solid rgba(107,79,58,0.15)",
                  padding: "2.25rem 0",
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
                    }}>{p.name}</h3>
                    {p.yorubaName && p.yorubaName !== p.name && (
                      <span style={{
                        fontFamily: "var(--font-lora), Georgia, serif",
                        fontSize: "0.9rem",
                        fontStyle: "italic",
                        color: "var(--warm-brown)",
                      }}>{p.yorubaName}</span>
                    )}
                    <span style={{
                      fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
                      fontSize: "0.72rem",
                      letterSpacing: "0.1em",
                      color: "var(--warm-brown)",
                      opacity: 0.6,
                      textTransform: "uppercase",
                    }}>{p.location}</span>
                  </div>
                  <p style={{
                    fontFamily: "var(--font-lora), Georgia, serif",
                    fontSize: "0.92rem",
                    color: "var(--warm-brown)",
                    lineHeight: 1.75,
                    margin: 0,
                    maxWidth: "680px",
                  }}>{p.description}</p>
                  {p.significance && (
                    <p style={{
                      fontFamily: "var(--font-lora), Georgia, serif",
                      fontSize: "0.85rem",
                      color: "var(--warm-brown)",
                      lineHeight: 1.7,
                      marginTop: "0.75rem",
                      marginBottom: 0,
                      opacity: 0.75,
                      fontStyle: "italic",
                    }}>{p.significance}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Warriors link ── */}
      <section style={{ background: "var(--linen)", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <span style={{ ...label, color: "var(--warm-brown)" }}>The people who built it</span>
          <hr style={{ marginBottom: "2.5rem" }} />
          <p style={{
            fontFamily: "var(--font-lora), Georgia, serif",
            fontSize: "1rem",
            lineHeight: 1.9,
            color: "var(--deep-earth)",
            marginBottom: "2rem",
            maxWidth: "600px",
          }}>
            Latoosa. Oluyole. Kurumi. The warriors who built Ibadan from a war camp are documented — their names, their periods, their achievements. This is not mythology. These were real people who shaped real geography.
          </p>
          <Link href="/warriors" style={{
            fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
            fontSize: "0.8rem",
            letterSpacing: "0.08em",
            color: "var(--terracotta)",
            textDecoration: "none",
            borderBottom: "1px solid var(--terracotta)",
            paddingBottom: "3px",
          }}>Meet the warriors →</Link>
        </div>
      </section>

    </div>
  );
}
