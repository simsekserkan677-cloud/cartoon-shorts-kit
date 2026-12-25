// Yamaguchi short · THE CLOCK: word times (words_en.json, made by kit/cards/tools/words.py) → frames. The user's voice file is used as it is.
import WORDS from "./words_en.json";
export const FPS = 30, WIDTH = 1080, HEIGHT = 1920, FRAMES = 1943;   // 64.757551 s
export type W = { w: string; a: number; b: number };
export const words = WORDS as W[];
/** frame where word #i starts / ends */
export const wf = (i: number) => Math.round(words[i].a * FPS), we = (i: number) => Math.round(words[i].b * FPS);
/** first frame of every shot (cuts lie 2-4 frames before the word); places change where the letter changes */
export const T = {
  a1: 0, a2: 42, a3: 93,                              // This man survived · two atomic bombs · in just three days
  b1: 136, b2: 198, b3: 229, c1: 286,                 // Hiroshima, 1945 · Tsutomu is walking to work · He looks up · A plane (from the field)
  c2: 312, c3: 343, c4: 382,                          // the aeroplane near · two tiny parachutes · the bomb, the sky turns white
  d1: 450, e1: 503, e2: 546, e3: 588,                 // He dives into a ditch · the blast lifts him · spins him · throws him into a field, he is burned
  g1: 672, g2: 716, g3: 755, h1: 806,                 // He can barely hear · But he's alive · only one thing · To go home
  i1: 845, j1: 891, j2: 918, k1: 942,                 // the ruined city · finds a train · it leaves · inside
  l1: 966, l2: 998, m1: 1062, m2: 1112,               // Nagasaki · covered in bandages, to work · tells his boss · One bomb
  n1: 1146, m3: 1185, m4: 1209, m5: 1254,             // one whole city · gone · the boss · the same white light
  o1: 1356, o2: 1394, o3: 1432,                       // he thinks the bomb has followed him · home · He survives again
  p1: 1481, p2: 1511, q1: 1538, q2: 1590,             // part of his house is gone · he sees it · he runs · they're alive
  r1: 1637, r2: 1664, r3: 1692, s1: 1728, s2: 1768,   // looking for medicine · for his burns · hid in a tunnel · may have saved · their lives
  t1: 1803, t2: 1850, t3: 1896, end: 1943,            // He lives to ninety-three · asking the world · never again
};
