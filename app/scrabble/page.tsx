"use client";

import { useState, useEffect } from "react";

const TILE_POINTS: Record<string, number> = {
  a: 1, e: 1, i: 1, o: 1, u: 1,
  l: 2, m: 2, n: 2, r: 2, w: 2,
  b: 3, d: 3, k: 3, s: 3, t: 3, y: 3,
  f: 4, g: 4, h: 4, j: 4, p: 4,
  ẹ: 2, ọ: 2, ṣ: 3,
};

// Valid Yoruba words (subset for the game)
const VALID_WORDS = new Set([
  "ori", "oju", "enu", "owo", "ese", "ara", "eti", "omi", "ina", "orun",
  "ojo", "igbo", "odo", "baba", "iya", "omo", "oko", "eba", "efo", "obe",
  "eja", "isu", "oka", "ola", "iwa", "ife", "ayo", "omo", "aja", "esin",
  "erin", "obo", "pupa", "sare", "owo", "aanu", "ogbon", "obe", "omi",
  "ara", "ese", "eran", "agbon", "obe", "rin", "lo", "wa", "mu", "je",
  "ra", "ba", "bo", "da", "di", "fi", "fun", "gba", "joko", "ka",
  "na", "ni", "pa", "pe", "re", "ro", "se", "ti", "wo", "ye",
  "abe", "abi", "ada", "ade", "ado", "age", "agi", "ago", "agu",
  "ake", "aki", "ako", "aku", "ala", "ale", "ali", "alo", "alu",
  "ama", "ame", "ami", "amo", "amu", "ana", "ane", "ani", "ano",
  "anu", "apo", "are", "ari", "aro", "aru", "asa", "ase", "asi",
  "aso", "asu", "ata", "ate", "ati", "ato", "atu", "awa", "awo",
  "aya", "aye", "ayi", "ayo", "ibi", "idi", "ife", "igi", "ijo",
  "ika", "iko", "ila", "ile", "ima", "imo", "ina", "ipa", "ira",
  "iru", "ise", "isu", "ita", "iti", "ito", "oba", "obi", "ode",
  "ofe", "ofi", "ofo", "ofu", "ogi", "ogo", "oja", "oji", "ojo",
  "oka", "oke", "oki", "oko", "oku", "ola", "ole", "oli", "olo",
  "olu", "oma", "omo", "ona", "oni", "ono", "onu", "opa", "ope",
  "ori", "oro", "oru", "osa", "ose", "osi", "oso", "ota", "ote",
  "oti", "oto", "otu", "owa", "owe", "owi", "owo", "oya", "oye",
]);

function generateRack(): string[] {
  const POOL = "aaaaaaaeeeeeeeiiiiiiooooooouuuubbdddẹẹeefgghjjkklmnnọọrrssṣttwy";
  const pool = [...POOL];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, 7);
}

function scoreWord(word: string): number {
  return [...word].reduce((sum, ch) => sum + (TILE_POINTS[ch] || 1), 0);
}

export default function ScrabblePage() {
  const [rack, setRack] = useState<string[]>([]);
  const [selected, setSelected] = useState<number[]>([]);
  const [formed, setFormed] = useState("");
  const [score, setScore] = useState(0);
  const [roundScore, setRoundScore] = useState(0);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error" | "info">("info");
  const [submittedWords, setSubmittedWords] = useState<{ word: string; pts: number }[]>([]);
  const [round, setRound] = useState(1);
  const [turnsLeft, setTurnsLeft] = useState(10);

  useEffect(() => {
    setRack(generateRack());
  }, []);

  useEffect(() => {
    const letters = selected.map((i) => rack[i]).join("");
    setFormed(letters);
  }, [selected, rack]);

  const showMsg = (msg: string, type: "success" | "error" | "info" = "info") => {
    setMessage(msg);
    setMessageType(type);
    setTimeout(() => setMessage(""), 2500);
  };

  const toggleTile = (idx: number) => {
    if (selected.includes(idx)) {
      setSelected(selected.filter((i) => i !== idx));
    } else {
      setSelected([...selected, idx]);
    }
  };

  const clearSelection = () => setSelected([]);

  const submitWord = () => {
    if (formed.length < 2) {
      showMsg("Word must be at least 2 letters", "error");
      return;
    }

    const normalised = formed.toLowerCase();

    if (!VALID_WORDS.has(normalised)) {
      showMsg(`"${formed}" is not in our word list`, "error");
      return;
    }

    if (submittedWords.some((w) => w.word === normalised)) {
      showMsg("Word already played!", "error");
      return;
    }

    const pts = scoreWord(normalised);
    const bonus = formed.length >= 5 ? Math.floor(pts * 0.5) : 0;
    const total = pts + bonus;

    setScore((s) => s + total);
    setRoundScore((s) => s + total);
    setSubmittedWords((prev) => [{ word: formed, pts: total }, ...prev]);
    showMsg(`+${total} points${bonus ? ` (${pts} + ${bonus} bonus!)` : ""}`, "success");

    // Remove used tiles from rack, add new ones
    const newRack = [...rack];
    const usedIndices = [...selected].sort((a, b) => b - a);
    usedIndices.forEach((idx) => newRack.splice(idx, 1));

    // Refill
    const POOL = "aaaaaaaeeeeeiiiiioooouuubbddẹẹeeffggjkkllmmnnoọrrsṣttyyw";
    const poolArr = [...POOL];
    while (newRack.length < 7) {
      const idx = Math.floor(Math.random() * poolArr.length);
      newRack.push(poolArr[idx]);
    }

    setRack(newRack);
    setSelected([]);
    setTurnsLeft((t) => {
      const next = t - 1;
      if (next <= 0) {
        showMsg(`Game over! Round score: ${roundScore + total}`, "info");
      }
      return next;
    });
  };

  const shuffleRack = () => {
    const shuffled = [...rack].sort(() => Math.random() - 0.5);
    setRack(shuffled);
    setSelected([]);
  };

  const newRound = () => {
    setRack(generateRack());
    setSelected([]);
    setRoundScore(0);
    setSubmittedWords([]);
    setTurnsLeft(10);
    setRound((r) => r + 1);
  };

  const tileColor = (letter: string) => {
    const pts = TILE_POINTS[letter] || 1;
    if (pts === 1) return "#e8d5b7";
    if (pts === 2) return "#c9e8c4";
    if (pts === 3) return "#e8c4c4";
    return "#c4c4e8";
  };

  const gameOver = turnsLeft <= 0;

  return (
    <div style={{ maxWidth: "700px", margin: "0 auto", padding: "2rem 1rem", textAlign: "center" }}>
      <h1 style={{ fontSize: "1.8rem", fontWeight: "bold", color: "var(--accent)", marginBottom: "0.25rem" }}>
        🎲 Yoruba Scrabble
      </h1>
      <p style={{ color: "var(--muted)", fontSize: "0.9rem", marginBottom: "1.5rem" }}>
        Form Yoruba words from your tiles. Longer words earn bonus points!
      </p>

      {/* Scores */}
      <div style={{ display: "flex", gap: "1rem", justifyContent: "center", marginBottom: "1.5rem", flexWrap: "wrap" }}>
        {[
          { label: "Total Score", val: score, color: "var(--accent)" },
          { label: "Round Score", val: roundScore, color: "#538d4e" },
          { label: "Round", val: round, color: "var(--accent2)" },
          { label: "Turns Left", val: turnsLeft, color: turnsLeft <= 3 ? "#8b1a1a" : "var(--muted)" },
        ].map((s) => (
          <div key={s.label} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "8px", padding: "0.75rem 1.25rem" }}>
            <p style={{ fontSize: "0.75rem", color: "var(--muted)", fontWeight: "bold" }}>{s.label.toUpperCase()}</p>
            <p style={{ fontSize: "1.5rem", fontWeight: "bold", color: s.color }}>{s.val}</p>
          </div>
        ))}
      </div>

      {/* Message */}
      {message && (
        <div
          style={{
            background: messageType === "success" ? "#538d4e" : messageType === "error" ? "var(--accent)" : "var(--fg)",
            color: "white",
            padding: "0.6rem 1.25rem",
            borderRadius: "6px",
            fontWeight: "bold",
            marginBottom: "1rem",
            display: "inline-block",
            animation: "bounce-in 0.3s ease",
          }}
        >
          {message}
        </div>
      )}

      {/* Formed word preview */}
      <div style={{ minHeight: "56px", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1rem" }}>
        {formed ? (
          <div style={{ display: "flex", gap: "4px" }}>
            {[...formed].map((ch, i) => (
              <div
                key={i}
                style={{
                  width: "48px",
                  height: "48px",
                  background: "#538d4e",
                  color: "white",
                  borderRadius: "6px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: "bold",
                  fontSize: "1.2rem",
                  position: "relative",
                }}
              >
                {ch}
                <span style={{ position: "absolute", bottom: "2px", right: "4px", fontSize: "0.6rem" }}>
                  {TILE_POINTS[ch] || 1}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>Select tiles below to form a word</p>
        )}
      </div>

      {/* Rack */}
      <div style={{ display: "flex", gap: "8px", justifyContent: "center", marginBottom: "1.5rem", flexWrap: "wrap" }}>
        {rack.map((letter, idx) => (
          <button
            key={idx}
            onClick={() => toggleTile(idx)}
            style={{
              width: "52px",
              height: "52px",
              background: selected.includes(idx) ? "var(--accent2)" : tileColor(letter),
              border: `2px solid ${selected.includes(idx) ? "var(--accent)" : "var(--border)"}`,
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
              fontSize: "1.2rem",
              color: selected.includes(idx) ? "white" : "var(--fg)",
              position: "relative",
              transform: selected.includes(idx) ? "translateY(-4px)" : "none",
              transition: "all 0.15s",
              boxShadow: selected.includes(idx) ? "0 4px 8px rgba(0,0,0,0.2)" : "0 2px 4px rgba(0,0,0,0.1)",
            }}
          >
            {letter}
            <span style={{ position: "absolute", bottom: "2px", right: "4px", fontSize: "0.55rem", opacity: 0.7 }}>
              {TILE_POINTS[letter] || 1}
            </span>
          </button>
        ))}
      </div>

      {/* Actions */}
      <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", marginBottom: "2rem", flexWrap: "wrap" }}>
        <button
          onClick={submitWord}
          disabled={formed.length < 2 || gameOver}
          style={{
            background: formed.length >= 2 && !gameOver ? "#538d4e" : "var(--muted)",
            color: "white",
            border: "none",
            padding: "0.75rem 1.75rem",
            borderRadius: "8px",
            fontWeight: "bold",
            cursor: formed.length >= 2 && !gameOver ? "pointer" : "not-allowed",
            fontSize: "1rem",
          }}
        >
          Submit Word
        </button>
        <button
          onClick={clearSelection}
          disabled={selected.length === 0}
          style={{
            background: "var(--surface)",
            color: "var(--fg)",
            border: "2px solid var(--border)",
            padding: "0.75rem 1.25rem",
            borderRadius: "8px",
            fontWeight: "bold",
            cursor: "pointer",
            fontSize: "1rem",
          }}
        >
          Clear
        </button>
        <button
          onClick={shuffleRack}
          style={{
            background: "var(--surface)",
            color: "var(--fg)",
            border: "2px solid var(--border)",
            padding: "0.75rem 1.25rem",
            borderRadius: "8px",
            fontWeight: "bold",
            cursor: "pointer",
            fontSize: "1rem",
          }}
        >
          Shuffle
        </button>
        {gameOver && (
          <button
            onClick={newRound}
            style={{ background: "var(--accent)", color: "white", border: "none", padding: "0.75rem 1.75rem", borderRadius: "8px", fontWeight: "bold", cursor: "pointer", fontSize: "1rem" }}
          >
            New Round
          </button>
        )}
      </div>

      {/* Played words */}
      {submittedWords.length > 0 && (
        <div
          style={{
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: "10px",
            padding: "1rem",
            marginBottom: "1.5rem",
            textAlign: "left",
          }}
        >
          <h3 style={{ fontWeight: "bold", marginBottom: "0.75rem", fontSize: "0.9rem", color: "var(--muted)" }}>
            WORDS PLAYED THIS ROUND
          </h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            {submittedWords.map((w, i) => (
              <span
                key={i}
                style={{
                  background: "#538d4e",
                  color: "white",
                  padding: "0.25rem 0.75rem",
                  borderRadius: "20px",
                  fontSize: "0.9rem",
                  fontWeight: "bold",
                }}
              >
                {w.word} <span style={{ opacity: 0.8 }}>+{w.pts}</span>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Tile value legend */}
      <div
        style={{
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "10px",
          padding: "1rem",
          textAlign: "left",
        }}
      >
        <h3 style={{ fontWeight: "bold", marginBottom: "0.5rem", fontSize: "0.85rem" }}>Tile Values</h3>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem", fontSize: "0.8rem" }}>
          {Object.entries(TILE_POINTS)
            .sort((a, b) => a[1] - b[1])
            .map(([letter, pts]) => (
              <span key={letter} style={{ background: tileColor(letter), padding: "0.15rem 0.4rem", borderRadius: "4px", fontWeight: "bold" }}>
                {letter}={pts}
              </span>
            ))}
        </div>
        <p style={{ marginTop: "0.75rem", fontSize: "0.8rem", color: "var(--muted)" }}>
          💡 Words of 5+ letters earn a 50% bonus! Special characters (ẹ, ọ, ṣ) are worth extra.
        </p>
      </div>
    </div>
  );
}
