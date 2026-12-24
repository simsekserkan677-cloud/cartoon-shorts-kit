// Colditz short · THE CLOCK: word times (words_en.json, made by kit/cards/tools/words.py) → frames. The user's voice file is used as it is.
import WORDS from "./words_en.json";
export const FPS = 30, WIDTH = 1080, HEIGHT = 1920, FRAMES = 2000;   // length of the voice: 66.69 s (the last frame ends with the file)
export type W = { w: string; a: number; b: number };
export const words = WORDS as W[];
/** frame where word #i starts / ends */
export const wf = (i: number) => Math.round(words[i].a * FPS), we = (i: number) => Math.round(words[i].b * FPS);
/** first frame of every shot of the film (PLAN.md section 9); a cut lies 2-4 frames before its word or in a pause */
export const T = { s1a: 0, s1b: 62, s1c: 134, s1d: 184, s2a: 252, s2b: 338, s2c: 424, s2d: 466, s2e: 509, s3a: 557, s3b: 606, s4a: 741, s4b: 789, s4c: 850, s5a: 884, s5b: 976, s6a: 1005, s6b: 1054, s6c: 1090, s7a: 1153, s7b: 1195, s7c: 1362, s8a: 1384, s8b: 1460, s8c: 1500, s9a: 1548, s9b: 1585, s9c: 1612, s10a: 1650, s10b: 1692, s10b2: 1732, s10c: 1768, s11: 1837, end: FRAMES } as const;
