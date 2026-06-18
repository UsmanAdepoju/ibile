"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/",           label: "Home" },
  { href: "/yoruba",     label: "Yoruba" },
  { href: "/proverbs",   label: "Owe" },
  { href: "/dictionary", label: "Dictionary" },
  { href: "/numbers",    label: "Numbers" },
  { href: "/wordle",     label: "Wọ́dù" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav style={{
      background: "var(--deep-earth)",
      borderBottom: "2px solid rgba(166,124,61,0.3)",
      position: "sticky",
      top: 0,
      zIndex: 50,
      fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
    }}>
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "0 1.5rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: "74px",
      }}>
        <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center" }}>
          <img src="/logo-dark.png" alt="Gbòngbò" style={{ height: "65px", width: "auto", mixBlendMode: "lighten" }} />
        </Link>

        {/* Desktop links */}
        <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }} className="hidden-mobile">
          {links.slice(1).map((l) => (
            <Link
              key={l.href}
              href={l.href}
              style={{
                color: pathname === l.href ? "var(--cream)" : "rgba(245,239,224,0.55)",
                textDecoration: "none",
                padding: "0.4rem 0.75rem",
                fontSize: "0.95rem",
                fontWeight: pathname === l.href ? "600" : "400",
                letterSpacing: "0.01em",
                borderBottom: pathname === l.href ? "1px solid var(--bronze)" : "1px solid transparent",
                transition: "color 0.15s, border-color 0.15s",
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
            color: "var(--cream)",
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
        <div style={{
          background: "var(--deep-earth)",
          borderTop: "1px solid rgba(245,239,224,0.08)",
          padding: "0.75rem 1.5rem 1.25rem",
          display: "flex",
          flexDirection: "column",
          gap: "0.25rem",
        }}>
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{
                color: pathname === l.href ? "var(--cream)" : "rgba(245,239,224,0.65)",
                textDecoration: "none",
                padding: "0.6rem 0.5rem",
                fontSize: "1rem",
                fontWeight: pathname === l.href ? "600" : "400",
                borderBottom: "1px solid rgba(245,239,224,0.06)",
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
          .show-mobile   { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
