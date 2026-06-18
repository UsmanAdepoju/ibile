"use client";

import { useEffect, useState } from "react";

interface NumberWord {
  id: number;
  number: number;
  yoruba: string;
  phonetic: string | null;
  note: string | null;
}

const label: React.CSSProperties = {
  fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
  fontSize: "0.7rem",
  letterSpacing: "0.2em",
  textTransform: "uppercase" as const,
  display: "block",
  marginBottom: "1.25rem",
};

const HOW_IT_WORKS = [
  {
    title: "Base 20",
    desc: "The number 20 (ogún) is the primary unit. All numbers are built from multiples of 20.",
    example: "40 = 2×20 = ogójì",
  },
  {
    title: "Subtractive",
    desc: "Numbers between multiples of 20 often subtract from the next multiple rather than adding to the last.",
    example: "15 = 20−5 = ẹẹdógún",
  },
  {
    title: "Special Forms",
    desc: "Some numbers have their own names that do not follow the base-20 pattern directly.",
    example: "10 = ẹwá, 30 = ọgbọ̀n",
  },
];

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
          }}>Numbers</h1>
          <p style={{
            fontFamily: "var(--font-lora), Georgia, serif",
            fontSize: "clamp(1rem, 2vw, 1.1rem)",
            lineHeight: 1.9,
            opacity: 0.78,
            maxWidth: "580px",
          }}>
            Yoruba uses a vigesimal — base-20 — counting system with subtractive notation. To say 35, you say "five less than forty." The language built subtraction into everyday arithmetic long before anyone formalised it as a number system. Once you understand the logic, it is not strange. It is precise.
          </p>
        </div>
      </section>

      {/* ── How it works ── */}
      <section style={{ background: "var(--linen)", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          <span style={{ ...label, color: "var(--warm-brown)" }}>How it works</span>
          <hr style={{ marginBottom: "3rem" }} />
          <div>
            {HOW_IT_WORKS.map((item) => (
              <div key={item.title} style={{
                borderBottom: "1px solid rgba(107,79,58,0.15)",
                padding: "2rem 0",
                display: "flex",
                gap: "3rem",
                flexWrap: "wrap",
              }}>
                <div style={{ minWidth: "120px" }}>
                  <h3 style={{
                    fontFamily: "var(--font-playfair), Georgia, serif",
                    fontWeight: "400",
                    fontSize: "1.1rem",
                    color: "var(--terracotta)",
                    margin: 0,
                  }}>{item.title}</h3>
                </div>
                <div style={{ flex: 1, minWidth: "240px" }}>
                  <p style={{
                    fontFamily: "var(--font-lora), Georgia, serif",
                    fontSize: "0.92rem",
                    color: "var(--warm-brown)",
                    lineHeight: 1.75,
                    marginBottom: "0.6rem",
                  }}>{item.desc}</p>
                  <p style={{
                    fontFamily: "var(--font-lora), Georgia, serif",
                    fontStyle: "italic",
                    fontSize: "0.88rem",
                    color: "var(--terracotta)",
                    margin: 0,
                  }}>{item.example}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Tab switch ── */}
      <section style={{ background: "var(--cream)", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto" }}>
          {/* Tab bar */}
          <div style={{ display: "flex", gap: "0", marginBottom: "3rem", borderBottom: "1px solid rgba(107,79,58,0.2)" }}>
            {(["learn", "quiz"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => { setActiveTab(tab); if (tab === "quiz" && !quiz && numbers.length > 0) generateQuiz(); }}
                style={{
                  background: "none",
                  border: "none",
                  borderBottom: activeTab === tab ? "2px solid var(--terracotta)" : "2px solid transparent",
                  marginBottom: "-1px",
                  padding: "0.75rem 1.5rem",
                  cursor: "pointer",
                  fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
                  fontSize: "0.82rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: activeTab === tab ? "var(--terracotta)" : "var(--warm-brown)",
                  fontWeight: activeTab === tab ? "600" : "400",
                }}
              >
                {tab === "learn" ? "Numbers" : "Quiz"}
              </button>
            ))}
          </div>

          {loading ? (
            <p style={{
              fontFamily: "var(--font-lora), Georgia, serif",
              fontSize: "0.95rem",
              color: "var(--warm-brown)",
            }}>Loading...</p>
          ) : activeTab === "learn" ? (
            <div>
              {numbers.map((n) => (
                <div key={n.number} style={{
                  borderBottom: "1px solid rgba(107,79,58,0.15)",
                  padding: "1.5rem 0",
                  display: "flex",
                  alignItems: "baseline",
                  gap: "2rem",
                  flexWrap: "wrap",
                }}>
                  <span style={{
                    fontFamily: "var(--font-playfair), Georgia, serif",
                    fontSize: "2rem",
                    color: "var(--terracotta)",
                    fontWeight: "400",
                    minWidth: "60px",
                  }}>{n.number}</span>
                  <span style={{
                    fontFamily: "var(--font-lora), Georgia, serif",
                    fontSize: "1.1rem",
                    color: "var(--deep-earth)",
                    fontWeight: "400",
                  }}>{n.yoruba}</span>
                  {n.phonetic && (
                    <span style={{
                      fontFamily: "var(--font-lora), Georgia, serif",
                      fontSize: "0.85rem",
                      color: "var(--warm-brown)",
                      fontStyle: "italic",
                      opacity: 0.7,
                    }}>/{n.phonetic}/</span>
                  )}
                  {n.note && (
                    <span style={{
                      fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
                      fontSize: "0.75rem",
                      color: "var(--warm-brown)",
                      opacity: 0.65,
                      letterSpacing: "0.04em",
                    }}>{n.note}</span>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div>
              {/* Score strip */}
              <div style={{
                display: "flex",
                gap: "3rem",
                borderBottom: "1px solid rgba(107,79,58,0.15)",
                paddingBottom: "2rem",
                marginBottom: "3rem",
              }}>
                {[
                  { lbl: "Score", val: score.toString(), color: "var(--forest)" },
                  { lbl: "Total", val: total.toString(), color: "var(--deep-earth)" },
                  { lbl: "Accuracy", val: total ? `${Math.round((score / total) * 100)}%` : "—", color: "var(--bronze)" },
                ].map((s) => (
                  <div key={s.lbl}>
                    <span style={{
                      fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
                      fontSize: "0.68rem",
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      color: "var(--warm-brown)",
                      display: "block",
                      marginBottom: "0.35rem",
                    }}>{s.lbl}</span>
                    <span style={{
                      fontFamily: "var(--font-playfair), Georgia, serif",
                      fontSize: "1.8rem",
                      color: s.color,
                    }}>{s.val}</span>
                  </div>
                ))}
              </div>

              {quiz && (
                <div>
                  {/* Question */}
                  <section style={{ background: "var(--deep-earth)", padding: "3rem 2.5rem", marginBottom: "2.5rem" }}>
                    <p style={{
                      fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
                      fontSize: "0.72rem",
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: "var(--bronze)",
                      marginBottom: "1rem",
                    }}>What is this number in Yoruba?</p>
                    <p style={{
                      fontFamily: "var(--font-playfair), Georgia, serif",
                      fontSize: "clamp(4rem, 10vw, 7rem)",
                      color: "var(--cream)",
                      fontWeight: "400",
                      lineHeight: 1,
                      margin: 0,
                    }}>{quiz.number.number}</p>
                  </section>

                  {/* Answer buttons */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "0.75rem", marginBottom: "2rem" }}>
                    {quiz.options.map((opt) => {
                      let bg = "transparent";
                      let borderColor = "rgba(107,79,58,0.3)";
                      let color = "var(--deep-earth)";
                      if (quiz.selected !== null) {
                        if (opt.number === quiz.number.number) {
                          bg = "#2C5530"; borderColor = "#2C5530"; color = "var(--cream)";
                        } else if (opt.number === quiz.selected) {
                          bg = "var(--terracotta)"; borderColor = "var(--terracotta)"; color = "var(--cream)";
                        }
                      }
                      return (
                        <button
                          key={opt.number}
                          onClick={() => handleAnswer(opt)}
                          disabled={quiz.selected !== null}
                          style={{
                            background: bg,
                            border: `2px solid ${borderColor}`,
                            padding: "1.25rem",
                            cursor: quiz.selected !== null ? "default" : "pointer",
                            color,
                            fontFamily: "var(--font-lora), Georgia, serif",
                            fontSize: "1.05rem",
                            textAlign: "left",
                          }}
                        >
                          {opt.yoruba}
                        </button>
                      );
                    })}
                  </div>

                  {quiz.selected !== null && (
                    <div style={{ marginBottom: "1.5rem" }}>
                      <p style={{
                        fontFamily: "var(--font-lora), Georgia, serif",
                        fontSize: "1rem",
                        color: quiz.correct ? "#2C5530" : "var(--terracotta)",
                        marginBottom: "0.5rem",
                      }}>
                        {quiz.correct ? "Correct." : "Not quite."}
                      </p>
                      {!quiz.correct && (
                        <p style={{
                          fontFamily: "var(--font-lora), Georgia, serif",
                          fontSize: "0.95rem",
                          color: "var(--warm-brown)",
                          marginBottom: "0.35rem",
                        }}>
                          The answer is <strong style={{ color: "var(--terracotta)" }}>{quiz.number.yoruba}</strong>
                          {quiz.number.phonetic && ` (/${quiz.number.phonetic}/)`}
                        </p>
                      )}
                      {quiz.number.note && (
                        <p style={{
                          fontFamily: "var(--font-lora), Georgia, serif",
                          fontSize: "0.88rem",
                          color: "var(--warm-brown)",
                          opacity: 0.75,
                        }}>
                          {quiz.number.note}
                        </p>
                      )}
                      <button
                        onClick={generateQuiz}
                        style={{
                          marginTop: "1.25rem",
                          background: "var(--deep-earth)",
                          color: "var(--cream)",
                          border: "none",
                          padding: "0.85rem 2rem",
                          cursor: "pointer",
                          fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
                          fontSize: "0.82rem",
                          letterSpacing: "0.08em",
                        }}
                      >
                        Next question →
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

    </div>
  );
}
