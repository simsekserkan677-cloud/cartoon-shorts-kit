// Lustig short · THE CLOCK: word times (words_en.json) → frames. The user's voice file is used as it is.
import WORDS from "./words_en.json";
export const FPS = 30, WIDTH = 1080, HEIGHT = 1920, FRAMES = 1726;   // ← length of the voice in frames (57.52 s)
export type W = { w: string; a: number; b: number };
export const words = WORDS as W[];
/** first frame of every shot of the film (cuts); read by tools/film.mjs too */
export const T = { a1: 0, a2: 75, a3: 97, a4: 142, b1: 187, b2: 238, b3: 297, b4: 356, b5: 413, b6: 472, c1: 514, c2: 566, c3: 632, d1: 678, d2: 716, d3: 748, e1: 786, e2: 831, e3: 873, e4: 912, e5: 962, f1: 1008, f2: 1073, g1: 1118, g2: 1180, h1: 1230, h2: 1279, h3: 1333, h4: 1364, i1: 1391, i2: 1432, j1: 1480, j2: 1534, k1: 1570, k2: 1618, l1: 1666, end: 1726 };
/** frame where word #i starts / ends */
export const wf = (i: number) => Math.round(words[i].a * FPS), we = (i: number) => Math.round(words[i].b * FPS);
