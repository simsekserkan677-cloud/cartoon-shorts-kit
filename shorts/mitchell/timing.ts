// Mitchell short · THE CLOCK: word times (words_en.json) → frames. Every cut and beat looks up its word here.
import WORDS from "./words_en.json";

export const FPS = 30, WIDTH = 1080, HEIGHT = 1920, FRAMES = 1830;   // 61.0 s
export type W = { w: string; a: number; b: number };
export const words = WORDS as W[];
/** frame where word #i starts / ends */
export const wf = (i: number) => Math.round(words[i].a * FPS);
export const we = (i: number) => Math.round(words[i].b * FPS);

/** the 13 scenes of the brief; each cut lands 2 f before its first word */
export const SCENES = {
  s01: [0, wf(10) - 2],               // "In 1921, the US Navy laughed at one Army general."
  s02: [wf(10) - 2, wf(23) - 2],      // "His name was Billy Mitchell. … sink battleships."
  s03: [wf(23) - 2, wf(47) - 2],      // "The admirals laughed. … while Mitchell bombed it."
  s04: [wf(47) - 2, wf(55) - 2],      // "So Mitchell said: fine. Give me a ship."
  s05: [wf(55) - 2, wf(62) - 2],      // "They gave him a captured German battleship."
  s06: [wf(62) - 2, wf(66) - 2],      // "His bombers took off..."
  s07: [wf(66) - 2, wf(71) - 2],      // "and in about twenty minutes,"
  s08: [wf(71) - 2, wf(79) - 2],      // "the giant was gone. The admirals stopped laughing..."
  s09: [wf(79) - 2, wf(91) - 2],      // "and got angry. … Mitchell kept warning them."
  s10: [wf(91) - 2, wf(98) - 2],      // "So they put him on trial. Guilty."
  s11: [wf(98) - 2, wf(112) - 2],     // "He left the Army … the man who was wrong."
  s12: [wf(112) - 2, wf(141) - 2],    // "Then, one Sunday morning in 1941 … Mitchell warned."
  s13: [wf(141) - 2, FRAMES],         // "And years later? … The Mitchell."
} as const;
export type SceneId = keyof typeof SCENES;
