// Juliane short · THE CLOCK: word times (words_en.json) → frames. The user's voice file is used as it is.
import WORDS from "./words_en.json";
export const FPS = 30, WIDTH = 1080, HEIGHT = 1920, FRAMES = 1784;   // ← length of the voice in frames (59.47 s)
export type W = { w: string; a: number; b: number };
export const words = WORDS as W[];
/** first frame of every shot of the film (cuts); read by tools/film.mjs too. Filled in when the scenes are built */
export const T = { a1: 0, end: FRAMES };
/** frame where word #i starts / ends */
export const wf = (i: number) => Math.round(words[i].a * FPS), we = (i: number) => Math.round(words[i].b * FPS);
