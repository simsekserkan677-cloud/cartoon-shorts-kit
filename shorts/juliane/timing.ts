// Juliane short · THE CLOCK: word times (words_en.json) → frames. The user's voice file is used as it is.
import WORDS from "./words_en.json";
export const FPS = 30, WIDTH = 1080, HEIGHT = 1920, FRAMES = 1784;   // ← length of the voice in frames (59.47 s)
export type W = { w: string; a: number; b: number };
export const words = WORDS as W[];
/** first frame of every shot of the film (cuts); read by tools/film.mjs too. Words: "It's" 266 · "Seventeen" 347 · "Then" 466 · "strikes" 551 · "breaks" 587 · "When" 646 · "opens" 663 · "alone" 703 · "candy" 869 · "Then" 904 · "follow" 1012 · "So" 1094 · "past caimans" 1221 · "Maggots" 1271 · "pours" 1325 · "just like" 1366 · "And when" 1427 · "sees" 1489 · "boat" 1501 · "hut" 1525 · "Forest" 1558 · "After" 1595 · "Of the 92" 1669 · "only" 1753 */
export const T = { a1: 0, b1: 266, b2: 346, c1: 465, d1: 645, d2: 695, d3: 731, d4: 777, d5: 851, d6: 875, e1: 903, e2: 966, e3: 1010, e4: 1046, f1: 1093, f2: 1151, f3: 1191, f4: 1221, g1: 1270, g2: 1317, g3: 1366, h1: 1426, h2: 1485, h3: 1513, h4: 1555, h5: 1596, h6: 1632, i1: 1667, i2: 1724, end: 1784 };
/** frame where word #i starts / ends */
export const wf = (i: number) => Math.round(words[i].a * FPS), we = (i: number) => Math.round(words[i].b * FPS);
