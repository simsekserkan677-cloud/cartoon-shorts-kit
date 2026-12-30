// The voice: pieces of the file [from, to] -> second of the video (the table of the user). Captions are looked up from the word times.
import W from "./words_en.json";
export const CUTS: [number, number, number, ("man" | "whisper")?][] = [[0, 4.1, 0.5], [4.1, 8.1, 5], [8.1, 11, 10], [11, 15.5, 13.5], [15.5, 25.3, 18.5], [25.3, 30, 29], [30, 33.6, 34.2], [33.6, 37.4, 38.2], [37.4, 39, 42.2, "whisper"], [39, 46, 44.5], [46, 49.6, 51.8], [49.6, 52.1, 56, "man"], [52.1, 55.15, 59.5]];
export type Word = { w: string; a: number; b: number };
export const WORDS: Word[] = (W as Word[]).map((q, i, L) => { const m = (q.a + q.b) / 2, c = CUTS.find((k) => m >= k[0] && m < k[1])!, d = c[2] - c[0], n = L[i + 1], end = n && (n.a + n.b) / 2 < c[1] ? Math.min(n.a, q.b + 0.45) : q.b + 0.25; return { w: q.w, a: Math.round((q.a + d) * 30), b: Math.round((end + d) * 30) }; });
