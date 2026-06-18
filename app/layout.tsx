import type { Metadata } from "next";
import { Playfair_Display, Lora, DM_Sans } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gbòngbò — Roots. Identity. Community.",
  description: "A Yoruba cultural restoration project. Language games, proverbs, history, and living archive — told with wit, warmth, and personal authority.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="yo" className={`${playfair.variable} ${lora.variable} ${dmSans.variable}`}>
      <body>
        <Nav />
        <main className="min-h-screen">{children}</main>
        <footer
          style={{
            background: "var(--deep-earth)",
            color: "var(--linen)",
            textAlign: "center",
            padding: "2rem 1rem",
            marginTop: "4rem",
            fontSize: "0.85rem",
            fontFamily: "var(--font-dm-sans), system-ui, sans-serif",
          }}
        >
          <img src="/logo-dark.png" alt="Gbòngbò" style={{ height: "80px", width: "auto", marginBottom: "0.5rem" }} />
          <p style={{ opacity: 0.5, letterSpacing: "0.1em", textTransform: "uppercase", fontSize: "0.75rem" }}>
            rooted · connected · restored
          </p>
          <p style={{ opacity: 0.5, marginTop: "1rem", fontSize: "0.8rem" }}>
            Ibadan · Ile-Ife · Oyo · Abeokuta · Osogbo · and beyond
          </p>
        </footer>
      </body>
    </html>
  );
}
