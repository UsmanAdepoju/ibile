import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";

export const metadata: Metadata = {
  title: "Yoruba Hub — Learn Yoruba, Discover Ibadan",
  description: "Gamified Yoruba language learning: Wordle, Scrabble, proverbs, dictionary, warriors and more. Centred on Ibadan culture.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="yo">
      <body>
        <Nav />
        <main className="min-h-screen">{children}</main>
        <footer
          style={{
            background: "var(--accent)",
            color: "white",
            textAlign: "center",
            padding: "1.5rem",
            marginTop: "4rem",
            fontSize: "0.9rem",
          }}
        >
          <p>
            <strong>Yoruba Hub</strong> — Preserving and celebrating Yoruba culture &amp; language
          </p>
          <p style={{ opacity: 0.8, marginTop: "0.25rem" }}>
            Ibadan · Ile-Ife · Oyo · Abeokuta · Osogbo · and beyond
          </p>
        </footer>
      </body>
    </html>
  );
}
