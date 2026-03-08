"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Place {
  id: number;
  name: string;
  yorubaName: string | null;
  location: string;
  description: string;
  significance: string | null;
  category: string | null;
  isIbadan: boolean;
}

const categoryIcon: Record<string, string> = {
  landmark: "🏛️",
  market: "🛒",
  palace: "👑",
  sacred: "🌿",
  natural: "⛰️",
};

const IBADAN_FACTS = [
  { label: "Founded", value: "~1829", icon: "📅" },
  { label: "State", value: "Oyo State, Nigeria", icon: "📍" },
  { label: "Significance", value: "Largest city in West Africa by area (19th c.)", icon: "🏙️" },
  { label: "Nickname", value: "Summit of the Brown Rocks", icon: "⛰️" },
  { label: "Governance", value: "No Oba — ruled by council of war chiefs", icon: "⚔️" },
  { label: "University", value: "First university in Nigeria (1948)", icon: "🎓" },
];

export default function IbadanPage() {
  const [places, setPlaces] = useState<Place[]>([]);
  const [allPlaces, setAllPlaces] = useState<Place[]>([]);
  const [showAll, setShowAll] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/places?ibadan=true").then((r) => r.json()),
      fetch("/api/places").then((r) => r.json()),
    ]).then(([ibadan, all]) => {
      setPlaces(ibadan);
      setAllPlaces(all);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const displayedPlaces = showAll ? allPlaces : places;

  return (
    <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "2rem 1rem" }}>
      {/* Hero */}
      <div
        style={{
          background: "linear-gradient(135deg, #4a0e0e, var(--accent))",
          borderRadius: "16px",
          padding: "3rem 2rem",
          color: "white",
          textAlign: "center",
          marginBottom: "2.5rem",
        }}
      >
        <h1 style={{ fontSize: "2.5rem", fontWeight: "bold", marginBottom: "0.5rem" }}>🏙️ Ibadan</h1>
        <p style={{ fontSize: "1.1rem", opacity: 0.9, fontStyle: "italic", marginBottom: "1rem" }}>
          "Ìbàdàn ò ní oba, ó ní àwọn olórí ológun"
        </p>
        <p style={{ opacity: 0.8, fontSize: "0.95rem" }}>
          Ibadan has no king, but it has chiefs of war.
        </p>
      </div>

      {/* Quick facts */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "0.75rem", marginBottom: "2.5rem" }}>
        {IBADAN_FACTS.map((f) => (
          <div
            key={f.label}
            style={{ background: "var(--surface)", border: "2px solid var(--border)", borderRadius: "10px", padding: "0.9rem 1rem" }}
          >
            <p style={{ fontSize: "1.3rem", marginBottom: "0.25rem" }}>{f.icon}</p>
            <p style={{ fontSize: "0.75rem", fontWeight: "bold", color: "var(--muted)", letterSpacing: "0.05em" }}>{f.label.toUpperCase()}</p>
            <p style={{ fontWeight: "bold", color: "var(--fg)", fontSize: "0.9rem" }}>{f.value}</p>
          </div>
        ))}
      </div>

      {/* History blurb */}
      <div
        style={{
          background: "var(--surface)",
          border: "2px solid var(--accent2)",
          borderRadius: "12px",
          padding: "1.5rem",
          marginBottom: "2.5rem",
          lineHeight: 1.8,
        }}
      >
        <h2 style={{ fontWeight: "bold", color: "var(--accent2)", marginBottom: "1rem", fontSize: "1.2rem" }}>
          A Brief History of Ibadan
        </h2>
        <p style={{ marginBottom: "1rem" }}>
          Ibadan began as a war camp established around 1829 by Yoruba warriors — initially from Ife, Oyo, Ijebu, and other groups — in the wake of the fall of the Old Oyo Empire. Its position on a range of seven hills gave it both strategic and symbolic strength.
        </p>
        <p style={{ marginBottom: "1rem" }}>
          Unlike traditional Yoruba kingdoms, Ibadan had no royal dynasty. Instead, it was governed by an oligarchy of military chiefs ranked by seniority and battlefield achievement. This warrior-republic model made it extraordinarily powerful and expansive.
        </p>
        <p>
          At its height in the 1860s–70s under Are-Ona-Kakanfo Latoosa, Ibadan controlled much of what is now southwestern Nigeria. Today it remains one of the most vibrant Yoruba cities, home to Nigeria's oldest university and a deeply rooted cultural identity.
        </p>
      </div>

      {/* Places toggle */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.25rem", flexWrap: "wrap", gap: "0.75rem" }}>
        <h2 style={{ fontSize: "1.4rem", fontWeight: "bold", color: "var(--fg)" }}>
          {showAll ? "All Yoruba Landmarks" : "Ibadan Landmarks"}
        </h2>
        <button
          onClick={() => setShowAll(!showAll)}
          style={{
            background: "var(--accent)",
            color: "white",
            border: "none",
            padding: "0.5rem 1.25rem",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
            fontSize: "0.9rem",
          }}
        >
          {showAll ? "Show Ibadan Only" : "Show All Yoruba Places"}
        </button>
      </div>

      {loading ? (
        <div style={{ textAlign: "center", padding: "3rem", color: "var(--muted)" }}>Loading places...</div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1rem" }}>
          {displayedPlaces.map((p) => (
            <div
              key={p.id}
              style={{
                background: "var(--surface)",
                border: "2px solid",
                borderColor: p.isIbadan ? "var(--accent)" : "var(--border)",
                borderRadius: "12px",
                padding: "1.25rem",
                position: "relative",
              }}
            >
              {p.isIbadan && (
                <span
                  style={{
                    position: "absolute",
                    top: "0.75rem",
                    right: "0.75rem",
                    background: "var(--accent)",
                    color: "white",
                    fontSize: "0.7rem",
                    fontWeight: "bold",
                    padding: "0.15rem 0.5rem",
                    borderRadius: "20px",
                  }}
                >
                  IBADAN
                </span>
              )}
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
                <span style={{ fontSize: "1.5rem" }}>{categoryIcon[p.category || ""] || "📌"}</span>
                <div>
                  <h3 style={{ fontWeight: "bold", fontSize: "1rem", color: "var(--accent)" }}>{p.name}</h3>
                  {p.yorubaName && p.yorubaName !== p.name && (
                    <p style={{ fontSize: "0.8rem", color: "var(--muted)", fontStyle: "italic" }}>{p.yorubaName}</p>
                  )}
                </div>
              </div>
              <p style={{ fontSize: "0.8rem", color: "var(--muted)", marginBottom: "0.5rem" }}>📍 {p.location}</p>
              <p style={{ fontSize: "0.9rem", color: "var(--fg)", lineHeight: 1.6, marginBottom: "0.5rem" }}>{p.description}</p>
              {p.significance && (
                <p style={{ fontSize: "0.8rem", color: "var(--accent2)", fontStyle: "italic", borderTop: "1px solid var(--border)", paddingTop: "0.5rem", marginTop: "0.5rem" }}>
                  {p.significance}
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Link to warriors */}
      <div
        style={{
          marginTop: "3rem",
          background: "linear-gradient(135deg, #4a0e0e, #8b1a1a)",
          borderRadius: "12px",
          padding: "1.5rem",
          color: "white",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1rem",
        }}
      >
        <div>
          <h3 style={{ fontWeight: "bold", fontSize: "1.1rem", marginBottom: "0.25rem" }}>
            Discover Ibadan's Warriors
          </h3>
          <p style={{ opacity: 0.85, fontSize: "0.9rem" }}>
            Latoosa, Oluyole, Kurumi — the men who made Ibadan great.
          </p>
        </div>
        <Link
          href="/warriors"
          style={{ background: "var(--accent2)", color: "white", padding: "0.6rem 1.5rem", borderRadius: "8px", fontWeight: "bold", textDecoration: "none", flexShrink: 0 }}
        >
          Meet the Warriors →
        </Link>
      </div>
    </div>
  );
}
