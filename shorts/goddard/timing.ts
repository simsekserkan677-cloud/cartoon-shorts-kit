// Goddard short · THE CLOCK: word times from faster-whisper (words_en.json) → frames. Every cut and beat looks up its word here.
import WORDS from "./words_en.json";

export const FPS = 30, WIDTH = 1080, HEIGHT = 1920, FRAMES = 1830;   // 61.0 s (voice: atempo 1.0275 → exactly 61 s)
export type W = { w: string; a: number; b: number };
export const words = WORDS as W[];
/** frame where word #i starts / ends */
export const wf = (i: number) => Math.round(words[i].a * FPS);
export const we = (i: number) => Math.round(words[i].b * FPS);
/** index of the n-th occurrence of a word (case and punctuation ignored) */
export const find = (w: string, nth = 1) => { let k = 0; const key = w.toLowerCase().replace(/[^a-z0-9']/g, "");
  for (let i = 0; i < words.length; i++) if (words[i].w.toLowerCase().replace(/[^a-z0-9']/g, "") === key && ++k === nth) return i; throw new Error("word not found: " + w + " #" + nth); };
export const at = (w: string, nth = 1) => wf(find(w, nth));

/** the 13 scenes of the brief, each from the frame its first word starts (the cut lands 2 f before the word) */
export const SCENES = {
  press: [0, wf(5) - 2],                               // 1  "In 1920, America's biggest newspaper"
  laugh1: [wf(5) - 2, wf(19) - 2],                  // 2  "made fun of one professor … high school science."
  classroom: [wf(19) - 2, wf(38) + 0],             // 3  "His name was Robert Goddard … to the Moon."
  laugh2: [wf(38), wf(57) - 4],                  // 4  "The New York Times laughed. Rockets need air … they wrote. In space, there's nothing to push."
  space: [wf(57) - 4, wf(57) - 4],           // 5  (folded into scene 4 by the user's note, PLAN §11g: fast cuts to the laughing reporters on this line)
  street: [wf(57) - 4, wf(66) - 3],             // 6  "Newspapers called him the Moon Man. Everyone was laughing."
  workshop: [wf(66) - 3, wf(73) - 1],                // 7  "So Goddard stopped talking... and started building."
  field: [wf(73) - 1, wf(99) - 3],               // 8  "In 1926 … About twelve meters high."
  spectators: [wf(99) - 3, wf(102) - 3],            // 9  "People laughed again."
  desert: [wf(102) - 3, wf(126) - 3],                 // 10 "But Goddard never stopped … still the Moon Man."
  launch: [wf(126) - 3, wf(136) - 2],              // 11 "Then, in July 1969, three astronauts launched toward the Moon."
  correction: [wf(136) - 2, wf(161) - 2],     // 12 "And the very next day … The Times regrets the error."
  moon: [wf(161) - 2, FRAMES],                     // 13 "Forty-nine years too late."
} as const;
export type SceneId = keyof typeof SCENES;
