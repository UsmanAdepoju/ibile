// Yoruba special characters and utilities

// Map of base characters to their tonal variants
export const YORUBA_SPECIAL_CHARS = ["ẹ", "ọ", "ṣ", "ẹ́", "ẹ̀", "ọ́", "ọ̀", "á", "à", "é", "è", "í", "ì", "ó", "ò", "ú", "ù"];

// Normalize Yoruba text for comparison (strip diacritics for loose matching)
export function normalizeYoruba(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // remove combining diacritical marks
    .toLowerCase()
    .trim();
}

// Get letter tiles for Yoruba Scrabble
export const YORUBA_TILES: Record<string, { count: number; points: number }> = {
  a: { count: 9, points: 1 },
  e: { count: 7, points: 1 },
  ẹ: { count: 5, points: 2 },
  i: { count: 6, points: 1 },
  o: { count: 7, points: 1 },
  ọ: { count: 5, points: 2 },
  u: { count: 4, points: 1 },
  b: { count: 3, points: 3 },
  d: { count: 3, points: 3 },
  f: { count: 2, points: 4 },
  g: { count: 2, points: 4 },
  gb: { count: 2, points: 5 },
  h: { count: 2, points: 4 },
  j: { count: 2, points: 4 },
  k: { count: 3, points: 3 },
  kp: { count: 2, points: 5 },
  l: { count: 4, points: 2 },
  m: { count: 4, points: 2 },
  n: { count: 4, points: 2 },
  p: { count: 2, points: 4 },
  r: { count: 4, points: 2 },
  s: { count: 3, points: 3 },
  ṣ: { count: 3, points: 3 },
  t: { count: 3, points: 3 },
  w: { count: 3, points: 3 },
  y: { count: 3, points: 3 },
};

// Generate a random tile bag for Scrabble
export function generateTileBag(): string[] {
  const bag: string[] = [];
  for (const [letter, { count }] of Object.entries(YORUBA_TILES)) {
    for (let i = 0; i < count; i++) {
      bag.push(letter);
    }
  }
  // Shuffle
  for (let i = bag.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [bag[i], bag[j]] = [bag[j], bag[i]];
  }
  return bag;
}

// Draw N tiles from bag
export function drawTiles(bag: string[], n: number): { drawn: string[]; remaining: string[] } {
  const drawn = bag.slice(0, n);
  const remaining = bag.slice(n);
  return { drawn, remaining };
}

// Tone markers for display
export const TONE_GUIDE = [
  { mark: "́", name: "High tone", example: "á, é, í, ó, ú" },
  { mark: "̀", name: "Low tone", example: "à, è, ì, ò, ù" },
  { mark: "(none)", name: "Mid tone", example: "a, e, i, o, u" },
];

// Yoruba alphabet
export const YORUBA_ALPHABET = [
  "a", "b", "d", "e", "ẹ", "f", "g", "gb", "h", "i", "j", "k", "kp",
  "l", "m", "n", "o", "ọ", "p", "r", "s", "ṣ", "t", "u", "w", "y"
];

// Get today's day index (0-365) for daily rotation
export function getDayIndex(): number {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now.getTime() - start.getTime();
  const oneDay = 1000 * 60 * 60 * 24;
  return Math.floor(diff / oneDay);
}
