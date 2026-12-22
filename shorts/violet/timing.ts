// Violet short · THE CLOCK: word times (words_en.json) → frames. The user's voice file is used as it is: no cut, no tempo change.
import WORDS from "./words_en.json";
export const FPS = 30, WIDTH = 1080, HEIGHT = 1920, FRAMES = 1991;   // 66.35 s of voice
export type W = { w: string; a: number; b: number };
export const words = WORDS as W[];
/** frame where word #i starts / ends */
export const wf = (i: number) => Math.round(words[i].a * FPS);
export const we = (i: number) => Math.round(words[i].b * FPS);
