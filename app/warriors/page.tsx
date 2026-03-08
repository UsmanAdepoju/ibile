"use client";

import { useEffect, useState } from "react";

interface Warrior {
  id: number;
  name: string;
  yorubaName: string | null;
  period: string | null;
  origin: string | null;
  description: string;
  achievements: string | null;
}

export default function WarriorsPage() {
  const [warriors, setWarriors] = useState<Warrior[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/warriors")
      .then((r) => r.json())
      .then((d) => { setWarriors(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const warrior = warriors.find((w) => w.id === selected);

  return (
    <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "2rem 1rem" }}>
      <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: "bold", color: "var(--accent)", marginBottom: "0.5rem" }}>
          ⚔️ Yoruba Warriors
        </h1>
        <p style={{ color: "var(--muted)", lineHeight: 1.6, maxWidth: "600px", margin: "0 auto" }}>
          The Yoruba people produced some of West Africa's greatest military minds.
          Their legacy shaped the entire region. Click any warrior to learn more.
        </p>
      </div>

      {loading ? (
        <div style={{ textAlign: "center", padding: "3rem", color: "var(--muted)" }}>Loading warriors...</div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: selected ? "1fr 1fr" : "repeat(auto-fill, minmax(280px, 1fr))", gap: "1rem" }}>
          {/* List */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {warriors.map((w) => (
              <button
                key={w.id}
                onClick={() => setSelected(selected === w.id ? null : w.id)}
                style={{
                  background: selected === w.id ? "var(--accent)" : "var(--surface)",
                  border: "2px solid",
                  borderColor: selected === w.id ? "var(--accent)" : "var(--border)",
                  borderRadius: "10px",
                  padding: "1rem 1.25rem",
                  cursor: "pointer",
                  textAlign: "left",
                  color: selected === w.id ? "white" : "var(--fg)",
                  transition: "all 0.2s",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <p style={{ fontWeight: "bold", fontSize: "1rem", marginBottom: "0.2rem" }}>
                      {w.name}
                    </p>
                    {w.yorubaName && w.yorubaName !== w.name && (
                      <p style={{ fontSize: "0.85rem", opacity: 0.75, fontStyle: "italic" }}>
                        {w.yorubaName}
                      </p>
                    )}
                    {w.period && (
                      <p style={{ fontSize: "0.8rem", opacity: 0.7, marginTop: "0.2rem" }}>{w.period}</p>
                    )}
                  </div>
                  {w.origin && (
                    <span
                      style={{
                        fontSize: "0.75rem",
                        background: selected === w.id ? "rgba(255,255,255,0.2)" : "var(--border)",
                        color: selected === w.id ? "white" : "var(--muted)",
                        padding: "0.15rem 0.5rem",
                        borderRadius: "20px",
                        flexShrink: 0,
                        marginLeft: "0.5rem",
                      }}
                    >
                      {w.origin.split(",")[0]}
                    </span>
                  )}
                </div>
              </button>
            ))}
          </div>

          {/* Detail panel */}
          {warrior && (
            <div
              style={{
                background: "var(--surface)",
                border: "2px solid var(--accent2)",
                borderRadius: "12px",
                padding: "1.5rem",
                animation: "bounce-in 0.3s ease",
                alignSelf: "start",
                position: "sticky",
                top: "70px",
              }}
            >
              <div
                style={{
                  background: "linear-gradient(135deg, var(--accent), #5c1010)",
                  color: "white",
                  borderRadius: "8px",
                  padding: "1.25rem",
                  marginBottom: "1.25rem",
                }}
              >
                <h2 style={{ fontSize: "1.4rem", fontWeight: "bold", marginBottom: "0.25rem" }}>{warrior.name}</h2>
                {warrior.yorubaName && warrior.yorubaName !== warrior.name && (
                  <p style={{ fontStyle: "italic", opacity: 0.85, marginBottom: "0.25rem" }}>{warrior.yorubaName}</p>
                )}
                {warrior.period && <p style={{ opacity: 0.75, fontSize: "0.85rem" }}>{warrior.period}</p>}
                {warrior.origin && (
                  <p style={{ opacity: 0.75, fontSize: "0.85rem" }}>📍 {warrior.origin}</p>
                )}
              </div>

              <div style={{ marginBottom: "1rem" }}>
                <h3 style={{ fontWeight: "bold", color: "var(--fg)", marginBottom: "0.5rem", fontSize: "0.9rem" }}>BIOGRAPHY</h3>
                <p style={{ lineHeight: 1.7, color: "var(--fg)", fontSize: "0.95rem" }}>{warrior.description}</p>
              </div>

              {warrior.achievements && (
                <div>
                  <h3 style={{ fontWeight: "bold", color: "var(--accent2)", marginBottom: "0.5rem", fontSize: "0.9rem" }}>ACHIEVEMENTS</h3>
                  <p style={{ lineHeight: 1.6, color: "var(--fg)", fontSize: "0.9rem" }}>{warrior.achievements}</p>
                </div>
              )}

              <button
                onClick={() => setSelected(null)}
                style={{ marginTop: "1.25rem", background: "none", border: "1px solid var(--border)", borderRadius: "6px", padding: "0.4rem 0.8rem", cursor: "pointer", color: "var(--muted)", fontSize: "0.85rem" }}
              >
                Close ✕
              </button>
            </div>
          )}
        </div>
      )}

      {/* War chant banner */}
      <div
        style={{
          marginTop: "3rem",
          background: "linear-gradient(135deg, #1a1a5e, #3333a0)",
          borderRadius: "12px",
          padding: "1.5rem",
          color: "white",
          textAlign: "center",
        }}
      >
        <p style={{ fontStyle: "italic", fontSize: "1.05rem", marginBottom: "0.5rem" }}>
          "Ọmọ ẹlẹ́rù, ọmọ àgbàdo tuntun — Àwọn jagunjagun Yorùbá kò gbàgbé ìdílé wọn"
        </p>
        <p style={{ opacity: 0.75, fontSize: "0.85rem" }}>
          The Yoruba warriors never forgot their heritage — their stories live on in praise songs (oríkì) and festivals.
        </p>
      </div>
    </div>
  );
}
