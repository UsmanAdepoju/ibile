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
    <div style={{ maxWidth: "700px", margin: "0 auto", padding: "2rem 1rem" }}>
      <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: "bold", color: "var(--accent)", marginBottom: "0.5rem" }}>
          📖 English → Yoruba Dictionary
        </h1>
        <p style={{ color: "var(--muted)", lineHeight: 1.6 }}>
          Search any English word or phrase. We check our curated database first,
          then use AI for words not yet in our collection.
        </p>
      </div>

      {/* Search */}
      <form
        onSubmit={(e) => { e.preventDefault(); search(); }}
        style={{ display: "flex", gap: "0.75rem", marginBottom: "1.5rem" }}
      >
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Type an English word..."
          style={{
            flex: 1,
            padding: "0.75rem 1rem",
            border: "2px solid var(--border)",
            borderRadius: "8px",
            fontSize: "1rem",
            background: "var(--surface)",
            color: "var(--fg)",
            outline: "none",
          }}
          onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
          onBlur={(e) => (e.target.style.borderColor = "var(--border)")}
        />
        <button
          type="submit"
          disabled={loading || !query.trim()}
          style={{
            background: loading ? "var(--muted)" : "var(--accent)",
            color: "white",
            border: "none",
            padding: "0.75rem 1.5rem",
            borderRadius: "8px",
            fontWeight: "bold",
            cursor: loading ? "not-allowed" : "pointer",
            fontSize: "1rem",
          }}
        >
          {loading ? "..." : "Search"}
        </button>
      </form>

      {/* Quick examples */}
      <div style={{ marginBottom: "2rem" }}>
        <p style={{ fontSize: "0.85rem", color: "var(--muted)", marginBottom: "0.5rem" }}>Try:</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
          {EXAMPLE_WORDS.map((w) => (
            <button
              key={w}
              onClick={() => { setQuery(w); search(w); }}
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "20px",
                padding: "0.25rem 0.75rem",
                cursor: "pointer",
                fontSize: "0.85rem",
                color: "var(--accent)",
                fontWeight: "bold",
              }}
            >
              {w}
            </button>
          ))}
        </div>
      </div>

      {/* Error */}
      {error && (
        <div style={{ background: "#fee", border: "1px solid #fcc", borderRadius: "8px", padding: "1rem", color: "#c00", marginBottom: "1rem" }}>
          {error}
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div style={{ textAlign: "center", padding: "2rem", color: "var(--muted)" }}>
          <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>🔍</div>
          <p>Searching...</p>
        </div>
      )}

      {/* Result */}
      {result && !loading && (
        <div
          style={{
            background: "var(--surface)",
            border: "2px solid var(--accent2)",
            borderRadius: "12px",
            padding: "1.5rem",
            animation: "bounce-in 0.3s ease",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem", flexWrap: "wrap", gap: "0.5rem" }}>
            <div>
              <span style={{ fontSize: "0.75rem", color: "var(--muted)", fontWeight: "bold", letterSpacing: "0.1em" }}>ENGLISH</span>
              <p style={{ fontSize: "1.1rem", fontWeight: "bold", color: "var(--fg)" }}>{result.english}</p>
            </div>
            <span
              style={{
                background: result.source === "database" ? "var(--green)" : "var(--accent2)",
                color: "white",
                padding: "0.2rem 0.6rem",
                borderRadius: "20px",
                fontSize: "0.75rem",
                fontWeight: "bold",
              }}
            >
              {result.source === "database" ? "📚 Database" : "🤖 AI Generated"}
            </span>
          </div>

          <div style={{ marginBottom: "1rem" }}>
            <span style={{ fontSize: "0.75rem", color: "var(--muted)", fontWeight: "bold", letterSpacing: "0.1em" }}>YORUBA</span>
            <p style={{ fontSize: "1.6rem", fontWeight: "bold", color: "var(--accent)", lineHeight: 1.3 }}>{result.yoruba}</p>
            {result.phonetic && (
              <p style={{ fontSize: "0.9rem", color: "var(--muted)", fontStyle: "italic" }}>/{result.phonetic}/</p>
            )}
          </div>

          {result.category && (
            <div style={{ marginBottom: "1rem" }}>
              <span
                style={{
                  background: "var(--border)",
                  padding: "0.2rem 0.75rem",
                  borderRadius: "20px",
                  fontSize: "0.8rem",
                  color: "var(--fg)",
                  fontWeight: "bold",
                }}
              >
                {result.category}
              </span>
            </div>
          )}

          {result.example && (
            <div
              style={{
                background: "rgba(0,0,0,0.04)",
                borderRadius: "8px",
                padding: "1rem",
                marginBottom: "1rem",
              }}
            >
              <p style={{ fontSize: "0.8rem", fontWeight: "bold", color: "var(--muted)", marginBottom: "0.35rem" }}>EXAMPLE</p>
              <p style={{ fontStyle: "italic", color: "var(--accent)", fontWeight: "bold", marginBottom: "0.25rem" }}>{result.example.yoruba}</p>
              <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>{result.example.english}</p>
            </div>
          )}

          {result.note && (
            <div style={{ borderTop: "1px solid var(--border)", paddingTop: "0.75rem" }}>
              <p style={{ fontSize: "0.85rem", color: "var(--fg)", lineHeight: 1.5 }}>
                <strong>Note:</strong> {result.note}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Tone guide */}
      <div
        style={{
          marginTop: "3rem",
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "12px",
          padding: "1.5rem",
        }}
      >
        <h3 style={{ fontWeight: "bold", marginBottom: "1rem", color: "var(--fg)" }}>🎵 Yoruba Tone Guide</h3>
        <p style={{ fontSize: "0.9rem", color: "var(--muted)", marginBottom: "1rem", lineHeight: 1.5 }}>
          Yoruba is a tonal language — the same syllable with different tones means different things.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0.75rem", textAlign: "center" }}>
          {[
            { name: "High Tone", mark: "́", example: "á, é, í, ó, ú", color: "#538d4e" },
            { name: "Mid Tone", mark: "(none)", example: "a, e, i, o, u", color: "#b59f3b" },
            { name: "Low Tone", mark: "̀", example: "à, è, ì, ò, ù", color: "#8b1a1a" },
          ].map((t) => (
            <div key={t.name} style={{ background: t.color, color: "white", borderRadius: "8px", padding: "0.75rem" }}>
              <p style={{ fontWeight: "bold", fontSize: "0.85rem" }}>{t.name}</p>
              <p style={{ fontSize: "1.2rem", margin: "0.25rem 0" }}>{t.example}</p>
              <p style={{ fontSize: "0.75rem", opacity: 0.85 }}>mark: {t.mark}</p>
            </div>
          ))}
        </div>
        <p style={{ marginTop: "1rem", fontSize: "0.85rem", color: "var(--muted)" }}>
          Special letters: <strong>ẹ</strong> (open e), <strong>ọ</strong> (open o), <strong>ṣ</strong> (sh sound), <strong>gb</strong> (labio-velar stop), <strong>kp</strong> (labio-velar stop)
        </p>
      </div>
    </div>
  );
}
