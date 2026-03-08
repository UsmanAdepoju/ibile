"use client";

import { useEffect, useState } from "react";

interface NumberWord {
  id: number;
  number: number;
  yoruba: string;
  phonetic: string | null;
  note: string | null;
}

export default function NumbersPage() {
  const [numbers, setNumbers] = useState<NumberWord[]>([]);
  const [quiz, setQuiz] = useState<{ number: NumberWord; options: NumberWord[]; selected: number | null; correct: boolean | null } | null>(null);
  const [score, setScore] = useState(0);
  const [total, setTotal] = useState(0);
  const [activeTab, setActiveTab] = useState<"learn" | "quiz">("learn");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/numbers")
      .then((r) => r.json())
      .then((d) => { setNumbers(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const generateQuiz = () => {
    if (numbers.length < 4) return;
    const randomIdx = Math.floor(Math.random() * numbers.length);
    const correct = numbers[randomIdx];
    const others = numbers.filter((_, i) => i !== randomIdx).sort(() => Math.random() - 0.5).slice(0, 3);
    const options = [...others, correct].sort(() => Math.random() - 0.5);
    setQuiz({ number: correct, options, selected: null, correct: null });
  };

  const handleAnswer = (selected: NumberWord) => {
    if (!quiz || quiz.selected !== null) return;
    const isCorrect = selected.number === quiz.number.number;
    setTotal((t) => t + 1);
    if (isCorrect) setScore((s) => s + 1);
    setQuiz({ ...quiz, selected: selected.number, correct: isCorrect });
  };

  useEffect(() => {
    if (numbers.length > 0 && !quiz) generateQuiz();
  }, [numbers]);

  const tabStyle = (tab: "learn" | "quiz") => ({
    padding: "0.6rem 1.5rem",
    border: "2px solid var(--accent)",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
    background: activeTab === tab ? "var(--accent)" : "transparent",
    color: activeTab === tab ? "white" : "var(--accent)",
    fontSize: "0.95rem",
  });

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "2rem 1rem" }}>
      <div style={{ textAlign: "center", marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: "bold", color: "var(--accent)", marginBottom: "0.5rem" }}>
          🔢 Yoruba Numbers
        </h1>
        <p style={{ color: "var(--muted)", lineHeight: 1.6, maxWidth: "550px", margin: "0 auto 1.5rem" }}>
          Yoruba uses a unique <strong>vigesimal (base-20)</strong> system with <strong>subtractive notation</strong>.
          Numbers like 15 = "20−5", and 45 = "60−15". Fascinating!
        </p>
        <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center" }}>
          <button onClick={() => setActiveTab("learn")} style={tabStyle("learn")}>📚 Learn</button>
          <button onClick={() => setActiveTab("quiz")} style={tabStyle("quiz")}>🎯 Quiz</button>
        </div>
      </div>

      {loading ? (
        <div style={{ textAlign: "center", padding: "3rem", color: "var(--muted)" }}>Loading...</div>
      ) : activeTab === "learn" ? (
        <div>
          {/* How it works */}
          <div style={{ background: "var(--surface)", border: "2px solid var(--accent2)", borderRadius: "12px", padding: "1.5rem", marginBottom: "2rem" }}>
            <h2 style={{ fontWeight: "bold", color: "var(--accent2)", marginBottom: "0.75rem" }}>How Yoruba Numbers Work</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem" }}>
              {[
                { title: "Base 20", desc: "The number 20 (ogún) is the main unit. Numbers build from multiples of 20.", example: "40 = 2×20 = ogójì" },
                { title: "Subtractive", desc: "Numbers between multiples of 20 often subtract from the next 20.", example: "15 = 20−5 = ẹẹdógún" },
                { title: "Special", desc: "Some numbers like 10 (ẹwá) and 30 (ọgbọ̀n) have their own names.", example: "10 = ẹwá, 30 = ọgbọ̀n" },
              ].map((item) => (
                <div key={item.title} style={{ background: "rgba(0,0,0,0.04)", borderRadius: "8px", padding: "1rem" }}>
                  <h3 style={{ fontWeight: "bold", color: "var(--fg)", fontSize: "0.95rem", marginBottom: "0.25rem" }}>{item.title}</h3>
                  <p style={{ color: "var(--muted)", fontSize: "0.85rem", marginBottom: "0.35rem" }}>{item.desc}</p>
                  <p style={{ color: "var(--accent)", fontStyle: "italic", fontSize: "0.85rem", fontWeight: "bold" }}>{item.example}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Number cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "0.75rem" }}>
            {numbers.map((n) => (
              <div
                key={n.number}
                style={{ background: "var(--surface)", border: "2px solid var(--border)", borderRadius: "10px", padding: "1rem", display: "flex", alignItems: "center", gap: "1rem" }}
              >
                <div
                  style={{ background: "var(--accent)", color: "white", borderRadius: "8px", minWidth: "52px", height: "52px", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold", fontSize: "1.1rem", flexShrink: 0 }}
                >
                  {n.number}
                </div>
                <div>
                  <p style={{ fontWeight: "bold", color: "var(--fg)", fontSize: "1rem" }}>{n.yoruba}</p>
                  {n.phonetic && <p style={{ color: "var(--muted)", fontSize: "0.8rem", fontStyle: "italic" }}>/{n.phonetic}/</p>}
                  {n.note && <p style={{ color: "var(--accent2)", fontSize: "0.75rem", marginTop: "0.15rem" }}>{n.note}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div style={{ textAlign: "center" }}>
          {/* Score */}
          <div style={{ background: "var(--surface)", border: "2px solid var(--border)", borderRadius: "12px", padding: "1rem", marginBottom: "2rem", display: "inline-flex", gap: "2rem" }}>
            <div>
              <p style={{ fontSize: "0.8rem", color: "var(--muted)", fontWeight: "bold" }}>SCORE</p>
              <p style={{ fontSize: "1.5rem", fontWeight: "bold", color: "var(--green)" }}>{score}</p>
            </div>
            <div>
              <p style={{ fontSize: "0.8rem", color: "var(--muted)", fontWeight: "bold" }}>TOTAL</p>
              <p style={{ fontSize: "1.5rem", fontWeight: "bold", color: "var(--fg)" }}>{total}</p>
            </div>
            <div>
              <p style={{ fontSize: "0.8rem", color: "var(--muted)", fontWeight: "bold" }}>ACCURACY</p>
              <p style={{ fontSize: "1.5rem", fontWeight: "bold", color: "var(--accent2)" }}>{total ? Math.round((score / total) * 100) : 0}%</p>
            </div>
          </div>

          {quiz && (
            <div>
              <div style={{ background: "var(--accent)", color: "white", borderRadius: "16px", padding: "2.5rem", marginBottom: "2rem", display: "inline-block", minWidth: "200px" }}>
                <p style={{ opacity: 0.75, marginBottom: "0.5rem", fontSize: "0.9rem" }}>What is this number in Yoruba?</p>
                <p style={{ fontSize: "4rem", fontWeight: "bold", lineHeight: 1 }}>{quiz.number.number}</p>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "0.75rem", maxWidth: "400px", margin: "0 auto 2rem" }}>
                {quiz.options.map((opt) => {
                  let bg = "var(--surface)";
                  let border = "var(--border)";
                  if (quiz.selected !== null) {
                    if (opt.number === quiz.number.number) { bg = "#538d4e"; border = "#538d4e"; }
                    else if (opt.number === quiz.selected) { bg = "#8b1a1a"; border = "#8b1a1a"; }
                  }
                  return (
                    <button
                      key={opt.number}
                      onClick={() => handleAnswer(opt)}
                      disabled={quiz.selected !== null}
                      style={{
                        background: bg,
                        border: `2px solid ${border}`,
                        borderRadius: "10px",
                        padding: "1rem",
                        cursor: quiz.selected !== null ? "default" : "pointer",
                        color: quiz.selected !== null && (opt.number === quiz.number.number || opt.number === quiz.selected) ? "white" : "var(--fg)",
                        fontWeight: "bold",
                        fontSize: "1rem",
                        transition: "all 0.2s",
                      }}
                    >
                      {opt.yoruba}
                    </button>
                  );
                })}
              </div>

              {quiz.selected !== null && (
                <div style={{ marginBottom: "1.5rem" }}>
                  <p style={{ fontSize: "1.2rem", fontWeight: "bold", color: quiz.correct ? "#538d4e" : "#8b1a1a", marginBottom: "0.5rem" }}>
                    {quiz.correct ? "✅ Correct!" : "❌ Not quite!"}
                  </p>
                  {!quiz.correct && (
                    <p style={{ color: "var(--muted)" }}>
                      The answer is <strong style={{ color: "var(--accent)" }}>{quiz.number.yoruba}</strong>
                      {quiz.number.phonetic && ` (/${quiz.number.phonetic}/)`}
                    </p>
                  )}
                  {quiz.number.note && (
                    <p style={{ color: "var(--muted)", fontSize: "0.9rem", marginTop: "0.35rem" }}>
                      Note: {quiz.number.note}
                    </p>
                  )}
                  <button
                    onClick={generateQuiz}
                    style={{ marginTop: "1rem", background: "var(--accent)", color: "white", border: "none", padding: "0.75rem 2rem", borderRadius: "8px", fontWeight: "bold", cursor: "pointer", fontSize: "1rem" }}
                  >
                    Next Question →
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
