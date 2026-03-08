"use client";

import { useEffect, useState } from "react";

interface Proverb {
  id: number;
  yoruba: string;
  english: string;
  explanation: string | null;
  category: string | null;
}

export default function ProverbsPage() {
  const [proverbs, setProverbs] = useState<Proverb[]>([]);
  const [expanded, setExpanded] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/proverbs")
      .then((r) => r.json())
      .then((d) => { setProverbs(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const categoryColor: Record<string, string> = {
    character: "#538d4e",
    wisdom: "#8b1a1a",
    community: "#d4780a",
    wealth: "#2d6a4f",
    destiny: "#5c3317",
    education: "#1a1a5e",
    home: "#4a0e0e",
    life: "#6b3fa0",
    karma: "#8b4513",
    humility: "#2d6a4f",
    perseverance: "#8b1a1a",
    resolve: "#d4780a",
    moderation: "#538d4e",
    time: "#5c3317",
    identity: "#1a1a5e",
  };

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "2rem 1rem" }}>
      <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: "bold", color: "var(--accent)", marginBottom: "0.5rem" }}>
          📜 Daily Owe (Proverbs)
        </h1>
        <p style={{ color: "var(--muted)", lineHeight: 1.6 }}>
          Yoruba proverbs — <em>owe</em> — are the horses that carry speech. They encode centuries of wisdom
          in vivid, poetic language. A new set rotates daily.
        </p>
      </div>

      {loading ? (
        <div style={{ textAlign: "center", padding: "3rem", color: "var(--muted)" }}>Loading proverbs...</div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {proverbs.map((p, i) => (
            <div
              key={p.id}
              style={{
                background: "var(--surface)",
                border: "2px solid var(--border)",
                borderRadius: "12px",
                overflow: "hidden",
                transition: "border-color 0.2s",
                borderColor: expanded === p.id ? "var(--accent2)" : "var(--border)",
              }}
            >
              <button
                onClick={() => setExpanded(expanded === p.id ? null : p.id)}
                style={{
                  width: "100%",
                  background: "none",
                  border: "none",
                  padding: "1.25rem",
                  cursor: "pointer",
                  textAlign: "left",
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "1rem",
                }}
              >
                <span
                  style={{
                    background: "var(--accent2)",
                    color: "white",
                    borderRadius: "50%",
                    width: "28px",
                    height: "28px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: "bold",
                    fontSize: "0.85rem",
                    flexShrink: 0,
                    marginTop: "2px",
                  }}
                >
                  {i + 1}
                </span>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: "1.05rem", fontStyle: "italic", fontWeight: "bold", color: "var(--accent)", marginBottom: "0.35rem", lineHeight: 1.5 }}>
                    "{p.yoruba}"
                  </p>
                  <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>{p.english}</p>
                </div>
                {p.category && (
                  <span
                    style={{
                      background: categoryColor[p.category] || "var(--border)",
                      color: "white",
                      padding: "0.2rem 0.6rem",
                      borderRadius: "20px",
                      fontSize: "0.75rem",
                      fontWeight: "bold",
                      flexShrink: 0,
                    }}
                  >
                    {p.category}
                  </span>
                )}
                <span style={{ color: "var(--muted)", fontSize: "1.2rem", flexShrink: 0 }}>
                  {expanded === p.id ? "▲" : "▼"}
                </span>
              </button>

              {expanded === p.id && p.explanation && (
                <div
                  style={{
                    padding: "0 1.25rem 1.25rem 3.5rem",
                    borderTop: "1px solid var(--border)",
                    paddingTop: "1rem",
                  }}
                >
                  <h4 style={{ fontWeight: "bold", color: "var(--fg)", marginBottom: "0.35rem", fontSize: "0.85rem" }}>
                    Explanation
                  </h4>
                  <p style={{ color: "var(--fg)", lineHeight: 1.6, fontSize: "0.95rem" }}>
                    {p.explanation}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <div
        style={{
          marginTop: "3rem",
          background: "linear-gradient(135deg, var(--accent), #5c1010)",
          borderRadius: "12px",
          padding: "1.5rem",
          color: "white",
          textAlign: "center",
        }}
      >
        <p style={{ fontStyle: "italic", fontSize: "1.1rem", marginBottom: "0.5rem" }}>
          "Owe l'ẹsin ọ̀rọ̀, ọ̀rọ̀ l'ẹsin owe"
        </p>
        <p style={{ opacity: 0.85, fontSize: "0.9rem" }}>
          A proverb is the horse of speech; speech is the horse of a proverb.
        </p>
      </div>
    </div>
  );
}
