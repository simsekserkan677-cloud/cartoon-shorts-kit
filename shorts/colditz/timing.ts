// Colditz short · THE CLOCK: word times (words_en.json, made by kit/cards/tools/words.py) → frames. The user's voice file is used as it is.
import WORDS from "./words_en.json";
export const FPS = 30, WIDTH = 1080, HEIGHT = 1920, FRAMES = 2000;   // length of the voice: 66.69 s (the last frame ends with the file)
export type W = { w: string; a: number; b: number };
export const words = WORDS as W[];
/** frame where word #i starts / ends */
export const wf = (i: number) => Math.round(words[i].a * FPS), we = (i: number) => Math.round(words[i].b * FPS);
/** first frames of the places (cuts lie 2-4 frames before the word) */
export const PL = { yard: 0, end: FRAMES };
