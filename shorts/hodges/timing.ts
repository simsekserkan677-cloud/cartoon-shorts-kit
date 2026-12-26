// Hodges short · THE CLOCK: word times (words_en.json, made by kit/cards/tools/words.py) → frames. The user's voice file is used as it is.
import WORDS from "./words_en.json";
export const FPS = 30, WIDTH = 1080, HEIGHT = 1920, FRAMES = 1411;   // ← length of the voice in frames
export type W = { w: string; a: number; b: number };
export const words = WORDS as W[];
/** frame where word #i starts / ends */
export const wf = (i: number) => Math.round(words[i].a * FPS), we = (i: number) => Math.round(words[i].b * FPS);
/** first frame of every shot (cuts lie 2-4 frames before the word) */
export const T = {
  a1: 0, a2: 38, a3: 58,                      // This woman was · hit by a meteorite · while sleeping on her couch
  b1: 95, b2: 152, b3: 196,                   // Alabama, 1954 · the mailman · Suddenly... BOOM (the ball of fire in the sky)
  c1: 234, c2: 300,                           // A space rock crashes through · Ann Hodges' roof (from inside)
  d1: 324, d2: 358,                           // bounces off her radio · slams into her hip (close and slow)
  e1: 404, e2: 459, e3: 485, e4: 509, e5: 550, // The room fills with dust · She thinks the chimney · fell · Then she sees it · A black rock
  s1: 579,                                    // from outer space
  f1: 639, f2: 694, g1: 729,                  // Crowds · Police take the rock · The Air Force
  h1: 777, h2: 813, h3: 852,                  // Ann wants it back · her landlady says · my house, my rock
  i1: 905, j1: 953, j2: 992,                  // court · Ann finally gets it · nobody wants to buy it
  k1: 1049, k2: 1105,                         // holds her door · a museum
  l1: 1151, l2: 1198, l3: 1257,               // a farmer nearby · His mules stopped · He sold it
  m1: 1283, n1: 1330, n2: 1365, end: 1411,    // a house and a car · The rock hit her · the luck hit him
};
