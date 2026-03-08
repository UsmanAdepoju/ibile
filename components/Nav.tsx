"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/wordle", label: "Wordle" },
  { href: "/scrabble", label: "Scrabble" },
  { href: "/proverbs", label: "Owe (Proverbs)" },
  { href: "/dictionary", label: "Dictionary" },
  { href: "/numbers", label: "Numbers" },
  { href: "/warriors", label: "Warriors" },
  { href: "/ibadan", label: "Ibadan" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav
      style={{
        background: "var(--accent)",
        borderBottom: "3px solid var(--accent2)",
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 1rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "56px",
        }}
      >
        <Link
          href="/"
          style={{
            color: "white",
            fontWeight: "bold",
            fontSize: "1.2rem",
            textDecoration: "none",
            letterSpacing: "0.05em",
          }}
        >
          🥁 Yoruba Hub
        </Link>

        {/* Desktop links */}
        <div style={{ display: "flex", gap: "0.25rem" }} className="hidden-mobile">
          {links.slice(1).map((l) => (
            <Link
              key={l.href}
              href={l.href}
              style={{
                color: pathname === l.href ? "var(--accent2)" : "rgba(255,255,255,0.85)",
                textDecoration: "none",
                padding: "0.35rem 0.6rem",
                borderRadius: "4px",
                fontSize: "0.85rem",
                fontWeight: pathname === l.href ? "bold" : "normal",
                background: pathname === l.href ? "rgba(255,255,255,0.1)" : "transparent",
                transition: "all 0.15s",
              }}
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          style={{
            background: "none",
            border: "none",
            color: "white",
            fontSize: "1.5rem",
            cursor: "pointer",
            display: "none",
          }}
          className="show-mobile"
          aria-label="Menu"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div
          style={{
            background: "var(--accent)",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            padding: "0.5rem 1rem 1rem",
            display: "flex",
            flexDirection: "column",
            gap: "0.25rem",
          }}
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{
                color: pathname === l.href ? "var(--accent2)" : "white",
                textDecoration: "none",
                padding: "0.5rem 0.75rem",
                borderRadius: "4px",
                fontWeight: pathname === l.href ? "bold" : "normal",
              }}
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
