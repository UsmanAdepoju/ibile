"use client";

import { useState, useEffect, useCallback } from "react";

type TileState = "correct" | "present" | "absent" | "empty" | "filled";
type KeyState = "correct" | "present" | "absent";
type GameState = "playing" | "won" | "lost";

const MAX_GUESSES = 6;
const WORD_LENGTH = 5;

const YORUBA_KEYBOARD = [
  ["a", "b", "d", "e", "ẹ", "f", "g", "h", "i"],
  ["j", "k", "l", "m", "n", "o", "ọ", "p", "r"],
  ["⌫", "s", "ṣ", "t", "u", "w", "y", "↵"],
];

export default function WordlePage() {
  const [wordLength, setWordLength] = useState(WORD_LENGTH);
  const [guesses, setGuesses] = useState<string[]>([]);
  const [currentGuess, setCurrentGuess] = useState("");
  const [results, setResults] = useState<TileState[][]>([]);
  const [gameState, setGameState] = useState<GameState>("playing");
  const [message, setMessage] = useState("");
  const [shake, setShake] = useState(false);
  const [revealedWord, setRevealedWord] = useState("");
  const [revealedEnglish, setRevealedEnglish] = useState("");
  const [keyStates, setKeyStates] = useState<Record<string, KeyState>>({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("/api/wordle")
      .then((r) => r.json())
      .then((d) => setWordLength(d.length || WORD_LENGTH))
      .catch(() => {});
  }, []);

  const showMessage = (msg: string, duration = 2500) => {
    setMessage(msg);
    setTimeout(() => setMessage(""), duration);
  };

  const submitGuess = useCallback(async () => {
    if (currentGuess.length !== wordLength) {
      setShake(true);
      setTimeout(() => setShake(false), 400);
      showMessage(`Word must be ${wordLength} letters`);
      return;
    }
    if (loading) return;

    setLoading(true);
    try {
      const res = await fetch("/api/wordle", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ guess: currentGuess }),
      });

      if (!res.ok) {
        const err = await res.json();
        setShake(true);
        setTimeout(() => setShake(false), 400);
        showMessage(err.error || "Not a valid Yoruba word");
        setLoading(false);
        return;
      }

      const data = await res.json();
      const newGuesses = [...guesses, currentGuess];
      const newResults = [...results, data.result as TileState[]];

      setGuesses(newGuesses);
      setResults(newResults);
      setCurrentGuess("");

      // Update key states
      setKeyStates((prev) => {
        const next = { ...prev };
        currentGuess.split("").forEach((ch, i) => {
          const r = data.result[i] as KeyState;
          const existing = next[ch] as KeyState | undefined;
          if (existing === "correct") return;
          if (r === "correct") next[ch] = "correct";
          else if (r === "present") next[ch] = "present";
          else if (!existing) next[ch] = "absent";
        });
        return next;
      });

      if (data.won) {
        setGameState("won");
        setRevealedWord(data.word || "");
        setRevealedEnglish(data.english || "");
        showMessage("Ẹ kú àárọ̀! You got it! 🎉", 5000);
      } else if (newGuesses.length >= MAX_GUESSES) {
        setGameState("lost");
        setRevealedWord(data.word || "");
        setRevealedEnglish(data.english || "");
        showMessage("Better luck tomorrow!", 5000);
        // Fetch the answer
        const revealRes = await fetch("/api/wordle", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ guess: "REVEAL" }),
        });
        const revealData = await revealRes.json();
        if (revealData.word) {
          setRevealedWord(revealData.word);
          setRevealedEnglish(revealData.english);
        }
      }
    } catch {
      showMessage("Network error, try again");
    }
    setLoading(false);
  }, [currentGuess, guesses, results, wordLength, loading]);

  const handleKey = useCallback(
    (key: string) => {
      if (gameState !== "playing") return;
      if (key === "⌫" || key === "Backspace") {
        setCurrentGuess((g) => g.slice(0, -1));
      } else if (key === "↵" || key === "Enter") {
        submitGuess();
      } else if (currentGuess.length < wordLength && /^[a-zA-ZẹọṣẸỌṢ]$/.test(key)) {
        setCurrentGuess((g) => g + key.toLowerCase());
      }
    },
    [gameState, currentGuess, wordLength, submitGuess]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => handleKey(e.key);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [handleKey]);

  const getTileStyle = (state: TileState): React.CSSProperties => {
    const base: React.CSSProperties = {
      width: "52px",
      height: "52px",
      border: "2px solid",
      borderRadius: "4px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "1.4rem",
      fontWeight: "bold",
      transition: "background 0.3s",
      textTransform: "uppercase",
    };
    switch (state) {
      case "correct": return { ...base, background: "#538d4e", borderColor: "#538d4e", color: "white" };
      case "present": return { ...base, background: "#b59f3b", borderColor: "#b59f3b", color: "white" };
      case "absent":  return { ...base, background: "#3a3a3c", borderColor: "#3a3a3c", color: "white" };
      case "filled":  return { ...base, background: "var(--surface)", borderColor: "var(--fg)", color: "var(--fg)" };
      default:        return { ...base, background: "transparent", borderColor: "var(--border)", color: "var(--fg)" };
    }
  };

  const getKeyStyle = (key: string): React.CSSProperties => {
    const state = keyStates[key] as KeyState | undefined;
    const base: React.CSSProperties = {
      padding: "0.6rem 0.5rem",
      minWidth: "36px",
      borderRadius: "4px",
      border: "none",
      cursor: "pointer",
      fontWeight: "bold",
      fontSize: "0.85rem",
      transition: "background 0.2s",
    };
    switch (state) {
      case "correct": return { ...base, background: "#538d4e", color: "white" };
      case "present": return { ...base, background: "#b59f3b", color: "white" };
      case "absent":  return { ...base, background: "#818384", color: "white" };
      default:        return { ...base, background: "var(--border)", color: "var(--fg)" };
    }
  };

  const renderGrid = () => {
    const rows = [];
    for (let row = 0; row < MAX_GUESSES; row++) {
      const tiles = [];
      const isCurrentRow = row === guesses.length;
      const guess = guesses[row] || "";
      const rowResult = results[row] || [];
      const isShaking = isCurrentRow && shake;

      for (let col = 0; col < wordLength; col++) {
        let letter = "";
        let state: TileState = "empty";

        if (row < guesses.length) {
          letter = guess[col] || "";
          state = rowResult[col] || "absent";
        } else if (isCurrentRow) {
          letter = currentGuess[col] || "";
          state = letter ? "filled" : "empty";
        }

        tiles.push(
          <div key={col} style={getTileStyle(state)}>
            {letter}
          </div>
        );
      }
      rows.push(
        <div
          key={row}
          style={{ display: "flex", gap: "5px", animation: isShaking ? "shake 0.4s ease" : undefined }}
        >
          {tiles}
        </div>
      );
    }
    return rows;
  };

  return (
    <div style={{ maxWidth: "500px", margin: "0 auto", padding: "2rem 1rem", textAlign: "center" }}>
      <h1 style={{ fontSize: "1.8rem", fontWeight: "bold", color: "var(--accent)", marginBottom: "0.25rem" }}>
        🔤 Yoruba Wordle
      </h1>
      <p style={{ color: "var(--muted)", fontSize: "0.9rem", marginBottom: "1.5rem" }}>
        Guess today's Yoruba word in {MAX_GUESSES} tries
      </p>

      {/* Message toast */}
      {message && (
        <div
          style={{
            background: "var(--fg)",
            color: "var(--bg)",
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

      {/* Grid */}
      <div style={{ display: "flex", flexDirection: "column", gap: "5px", alignItems: "center", marginBottom: "1.5rem" }}>
        {renderGrid()}
      </div>

      {/* Result */}
      {gameState !== "playing" && revealedWord && (
        <div
          style={{
            background: gameState === "won" ? "#538d4e" : "var(--accent)",
            color: "white",
            padding: "1rem",
            borderRadius: "8px",
            marginBottom: "1rem",
          }}
        >
          <p style={{ fontWeight: "bold", fontSize: "1.1rem" }}>
            {gameState === "won" ? "🎉 Excellent!" : "The word was:"}
          </p>
          <p style={{ fontSize: "1.4rem", fontWeight: "bold" }}>{revealedWord}</p>
          <p style={{ opacity: 0.85 }}>"{revealedEnglish}"</p>
        </div>
      )}

      {/* Keyboard */}
      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
        {YORUBA_KEYBOARD.map((row, ri) => (
          <div key={ri} style={{ display: "flex", gap: "4px", justifyContent: "center" }}>
            {row.map((key) => (
              <button
                key={key}
                onClick={() => handleKey(key === "↵" ? "Enter" : key === "⌫" ? "Backspace" : key)}
                style={
                  key === "⌫" || key === "↵"
                    ? { ...getKeyStyle(key), minWidth: "52px", fontSize: "0.9rem" }
                    : getKeyStyle(key)
                }
              >
                {key}
              </button>
            ))}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div
        style={{
          marginTop: "2rem",
          background: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "8px",
          padding: "1rem",
          textAlign: "left",
        }}
      >
        <h3 style={{ fontWeight: "bold", marginBottom: "0.75rem", fontSize: "0.9rem" }}>How to play:</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem", fontSize: "0.85rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <div style={{ ...getTileStyle("correct"), width: "28px", height: "28px", fontSize: "0.7rem" }}>A</div>
            <span>Correct letter, correct position</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <div style={{ ...getTileStyle("present"), width: "28px", height: "28px", fontSize: "0.7rem" }}>A</div>
            <span>Correct letter, wrong position</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <div style={{ ...getTileStyle("absent"), width: "28px", height: "28px", fontSize: "0.7rem" }}>A</div>
            <span>Letter not in the word</span>
          </div>
        </div>
        <p style={{ marginTop: "0.75rem", fontSize: "0.8rem", color: "var(--muted)" }}>
          Yoruba special characters: <strong>ẹ ọ ṣ</strong> — use the on-screen keyboard
        </p>
      </div>
    </div>
  );
}
