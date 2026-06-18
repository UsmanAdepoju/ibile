"use client";

import { useState } from "react";

interface TranslationResult {
  source: "database" | "claude";
  english: string;
  yoruba: string;
  phonetic?: string;
  category?: string;
  example?: { yoruba: string; english: string };
  note?: string;
  error?: string;
}

const EXAMPLE_WORDS = ["love", "water", "wisdom", "home", "warrior", "mother", "rain", "elephant", "courage", "family"];

const label: React.CSSProperties = {
  fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
  fontSize: "0.7rem",
  letterSpacing: "0.2em",
  textTransform: "uppercase" as const,
  display: "block",
  marginBottom: "1.25rem",
};

export default function DictionaryPage() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<TranslationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const search = async (q?: string) => {
    const searchQuery = q || query;
    if (!searchQuery.trim()) return;
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const res = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: searchQuery }),
      });
      const data = await res.json();
      if (data.error) {
        setError(data.error);
      } else {
        setResult(data);
      }
    } catch {
      setError("Network error. Please try again.");
    }
    setLoading(false);
  };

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
          }}>Dictionary</h1>
          <p style={{
            fontFamily: "var(--font-lora), Georgia, serif",
            fontSize: "clamp(1rem, 2vw, 1.1rem)",
            lineHeight: 1.9,
            opacity: 0.78,
            maxWidth: "540px",
          }}>
            You think of it in English. We will find it in Yoruba. Curated words come from our database; anything beyond that is sourced through AI and marked accordingly.
          </p>
        </div>
      </section>

      {/* ── Search ── */}
      <section style={{ background: "var(--cream)", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: "700px", margin: "0 auto" }}>
          <form
            onSubmit={(e) => { e.preventDefault(); search(); }}
            style={{ display: "flex", gap: "0", marginBottom: "2rem" }}
          >
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type an English word..."
              style={{
                flex: 1,
                padding: "1rem 1.25rem",
                border: "2px solid rgba(107,79,58,0.3)",
                borderRight: "none",
                fontSize: "1rem",
                background: "var(--cream)",
                color: "var(--deep-earth)",
                outline: "none",
                fontFamily: "var(--font-lora), Georgia, serif",
              }}
              onFocus={(e) => (e.target.style.borderColor = "var(--terracotta)")}
              onBlur={(e) => (e.target.style.borderColor = "rgba(107,79,58,0.3)")}
            />
            <button
              type="submit"
              disabled={loading || !query.trim()}
              style={{
                background: loading ? "var(--warm-brown)" : "var(--deep-earth)",
                color: "var(--cream)",
                border: "2px solid transparent",
                padding: "1rem 1.75rem",
                cursor: loading ? "not-allowed" : "pointer",
                fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
                fontSize: "0.82rem",
                letterSpacing: "0.08em",
                whiteSpace: "nowrap",
              }}
            >
              {loading ? "Searching..." : "Search"}
            </button>
          </form>

          {/* Quick examples */}
          <div style={{ marginBottom: "3rem" }}>
            <p style={{
              fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
              fontSize: "0.72rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "var(--warm-brown)",
              marginBottom: "0.75rem",
              opacity: 0.7,
            }}>Try a word</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
              {EXAMPLE_WORDS.map((w) => (
                <button
                  key={w}
                  onClick={() => { setQuery(w); search(w); }}
                  style={{
                    background: "transparent",
                    border: "1px solid rgba(107,79,58,0.3)",
                    padding: "0.3rem 0.85rem",
                    cursor: "pointer",
                    fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
                    fontSize: "0.82rem",
                    color: "var(--warm-brown)",
                    letterSpacing: "0.02em",
                  }}
                >
                  {w}
                </button>
              ))}
            </div>
          </div>

          {/* Error */}
          {error && (
            <div style={{
              borderTop: "2px solid var(--terracotta)",
              padding: "1.25rem 0",
              marginBottom: "1.5rem",
            }}>
              <p style={{
                fontFamily: "var(--font-lora), Georgia, serif",
                fontSize: "0.92rem",
                color: "var(--terracotta)",
              }}>{error}</p>
            </div>
          )}

          {/* Result */}
          {result && !loading && (
            <div style={{
              borderTop: "1px solid rgba(107,79,58,0.2)",
              paddingTop: "2.5rem",
            }}>
              <div style={{ marginBottom: "0.25rem" }}>
                <span style={{
                  fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
                  fontSize: "0.68rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "var(--warm-brown)",
                  opacity: 0.7,
                }}>English</span>
                <p style={{
                  fontFamily: "var(--font-lora), Georgia, serif",
                  fontSize: "1rem",
                  color: "var(--warm-brown)",
                  marginBottom: "1.5rem",
                }}>{result.english}</p>
              </div>

              <div style={{ marginBottom: "1.5rem" }}>
                <span style={{
                  fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
                  fontSize: "0.68rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "var(--warm-brown)",
                  opacity: 0.7,
                }}>Yoruba</span>
                <p style={{
                  fontFamily: "var(--font-playfair), Georgia, serif",
                  fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
                  fontWeight: "400",
                  color: "var(--terracotta)",
                  lineHeight: 1.2,
                  marginBottom: "0.5rem",
                }}>{result.yoruba}</p>
                {result.phonetic && (
                  <p style={{
                    fontFamily: "var(--font-lora), Georgia, serif",
                    fontSize: "0.9rem",
                    color: "var(--warm-brown)",
                    fontStyle: "italic",
                    opacity: 0.7,
                  }}>/{result.phonetic}/</p>
                )}
              </div>

              <p style={{
                fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
                fontSize: "0.72rem",
                color: "var(--warm-brown)",
                opacity: 0.55,
                letterSpacing: "0.06em",
                marginBottom: "1.5rem",
              }}>
                {result.source === "database" ? "Curated" : "AI Generated"}
              </p>

              {result.example && (
                <div style={{
                  borderTop: "1px solid rgba(107,79,58,0.15)",
                  paddingTop: "1.25rem",
                  marginBottom: "1.25rem",
                }}>
                  <span style={{
                    fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
                    fontSize: "0.68rem",
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "var(--warm-brown)",
                    opacity: 0.7,
                    display: "block",
                    marginBottom: "0.75rem",
                  }}>Example</span>
                  <p style={{
                    fontFamily: "var(--font-lora), Georgia, serif",
                    fontStyle: "italic",
                    color: "var(--terracotta)",
                    fontSize: "1rem",
                    marginBottom: "0.35rem",
                  }}>{result.example.yoruba}</p>
                  <p style={{
                    fontFamily: "var(--font-lora), Georgia, serif",
                    color: "var(--warm-brown)",
                    fontSize: "0.92rem",
                    opacity: 0.8,
                  }}>{result.example.english}</p>
                </div>
              )}

              {result.note && (
                <div style={{ borderTop: "1px solid rgba(107,79,58,0.15)", paddingTop: "1.25rem" }}>
                  <p style={{
                    fontFamily: "var(--font-lora), Georgia, serif",
                    fontSize: "0.88rem",
                    color: "var(--warm-brown)",
                    lineHeight: 1.7,
                    opacity: 0.8,
                  }}>{result.note}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ── Tone guide ── */}
      <section style={{ background: "var(--linen)", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: "700px", margin: "0 auto" }}>
          <span style={{ ...label, color: "var(--warm-brown)" }}>Tone Guide</span>
          <hr style={{ marginBottom: "2rem" }} />
          <p style={{
            fontFamily: "var(--font-lora), Georgia, serif",
            fontSize: "0.95rem",
            color: "var(--deep-earth)",
            lineHeight: 1.8,
            marginBottom: "2.5rem",
            opacity: 0.8,
          }}>
            Yoruba is a tonal language. The same syllable with a different tone means a different thing. Three tones; one system.
          </p>
          <div>
            {[
              { name: "High Tone", mark: "́ (acute accent)", example: "á, é, í, ó, ú" },
              { name: "Mid Tone", mark: "(unmarked)", example: "a, e, i, o, u" },
              { name: "Low Tone", mark: "̀ (grave accent)", example: "à, è, ì, ò, ù" },
            ].map((t) => (
              <div key={t.name} style={{
                borderBottom: "1px solid rgba(107,79,58,0.15)",
                padding: "1.5rem 0",
                display: "flex",
                gap: "3rem",
                alignItems: "baseline",
                flexWrap: "wrap",
              }}>
                <span style={{
                  fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
                  fontSize: "0.8rem",
                  letterSpacing: "0.06em",
                  color: "var(--warm-brown)",
                  minWidth: "100px",
                }}>{t.name}</span>
                <span style={{
                  fontFamily: "var(--font-lora), Georgia, serif",
                  fontSize: "1rem",
                  color: "var(--terracotta)",
                  fontStyle: "italic",
                  minWidth: "120px",
                }}>{t.example}</span>
                <span style={{
                  fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
                  fontSize: "0.78rem",
                  color: "var(--warm-brown)",
                  opacity: 0.6,
                }}>{t.mark}</span>
              </div>
            ))}
          </div>
          <p style={{
            fontFamily: "var(--font-lora), Georgia, serif",
            fontSize: "0.85rem",
            color: "var(--warm-brown)",
            lineHeight: 1.75,
            marginTop: "2rem",
            opacity: 0.75,
          }}>
            Special letters: <strong>ẹ</strong> (open e), <strong>ọ</strong> (open o), <strong>ṣ</strong> (sh sound), <strong>gb</strong> (labio-velar stop), <strong>kp</strong> (labio-velar stop)
          </p>
        </div>
      </section>

    </div>
  );
}
