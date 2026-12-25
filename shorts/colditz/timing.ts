// Colditz short · THE CLOCK: word times (words_en.json, made by kit/cards/tools/words.py) → frames. The user's voice file is used as it is.
import WORDS from "./words_en.json";
export const FPS = 30, WIDTH = 1080, HEIGHT = 1920, FRAMES = 2124;   // 70.8 s: the voice (66.64 s), 2 s more in one pause, and the end of the music
/** the pause after "forward..." is made longer (user, 25 December 2026): at `at` seconds of the voice file `add` seconds of silence go in; the voice itself is not touched. Read by tools/music.py, film_qc.mjs and sound_check.py */
export const VOICE_GAP = { at: 64.9, add: 2.0 };
export type W = { w: string; a: number; b: number };
/** word times of the film = times of the voice file, after the longer pause 2 s later */
export const words: W[] = (WORDS as W[]).map((w) => (w.a < VOICE_GAP.at ? w : { w: w.w, a: w.a + VOICE_GAP.add, b: w.b + VOICE_GAP.add }));
/** frame where word #i starts / ends */
export const wf = (i: number) => Math.round(words[i].a * FPS), we = (i: number) => Math.round(words[i].b * FPS);
/** first frame of every shot of the film (PLAN.md section 9); a cut lies 2-4 frames before its word or in a pause */
export const T = { s1a: 0, s1b: 62, s1c: 134, s1d: 184, s2a: 252, s2b: 338, s2c: 424, s2d: 466, s2e: 509, s3a: 557, s3b: 606, s4a: 741, s4b: 789, s4c: 850, s5a: 884, s5b: 976, s6a: 1005, s6b: 1054, s6c: 1090, s7a: 1153, s7b: 1195, s7c: 1362, s8a: 1384, s8b: 1460, s8c: 1500, s9a: 1548, s9b: 1585, s9c: 1612, s10a: 1650, s10b: 1692, s10b2: 1732, s10c: 1768, s11: 1837, s11a: 1960, s11b: 2006, s11c: 2062, end: 2124 } as const;
