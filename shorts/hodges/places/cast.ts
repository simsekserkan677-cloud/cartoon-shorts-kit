// Hodges short · CAST SHEETS: one person from three sides, the whole line, black shapes, portraits.
import * as THREE from "three";
import { loadPeople } from "../lib/people";
import type { Ex, Extras, Member } from "../lib/chars";
import { tallOf } from "../lib/chars";
import { headAt, who, type At } from "../lib/act";
import { D_SCALE, type Cam, type Place, type PlaceBuilder } from "../lib/stage";
import { solve } from "../lib/rig";
import { EVERYBODY } from "../cast";
import { out, studio } from "./studio";
import type { V3 } from "../../../kit/character/skeleton";
const view = (x: number, y: number, h: number, d = 14): Cam => ({ pos: [x, y + 0.25, d], target: [x, y, 0], fov: (2 * Math.atan(h / 2 / d) * 180) / Math.PI });
const make = (fn: (f: number) => { l: (At & { over?: Extras })[]; cam: Cam }): PlaceBuilder => async (scene, gl): Promise<Place> => { await loadPeople(); const chars = await studio(scene, gl); return { frame: (f) => { const { l, cam } = fn(f), cast = l.map((a) => who(a, 40 + f, a.over?.shape ? cam.pos : cam.pos)); return out(chars, cam, cast); } }; };
/** the pose everybody likes to stand in */
export const POSE: Record<string, Partial<At>> = {
  Ann: { L: [0.34, 0.3, 0.12], elbowL: [1, 0, -0.55], tilt: 0.05, weight: 1 },
  AnnDust: { R: [0.5, 0.42, 0.42], L: [0.52, 0.36, 0.4], shrug: 0.7, tilt: -0.05 },
  AnnCourt: { R: [0.2, 0.16, 0.42], L: [0.42, -0.02, 0.06], nod: -0.03 },
  Birdie: { R: [0.4, 0.34, 0.1], L: [0.4, 0.34, 0.1], elbowR: [1, 0, -0.5], elbowL: [1, 0, -0.5], nod: -0.05 },
  Chief: { R: [0.3, 0.36, 0.5], L: [0.3, 0.36, 0.5], elbowR: [1, 0.1, -0.4], elbowL: [1, 0.1, -0.4], open: 0.1 },
  Major: { nod: -0.05, lean: [0, -0.02], R: [0.5, -0.14, 0.06], L: [0.5, -0.14, 0.06], elbowR: [0.6, 0, -1], elbowL: [0.6, 0, -1] },
  Judge: { R: [0.36, 0.2, 0.36], elbowR: [0.8, -0.6, -0.5], nod: 0.06 },
  Lawyer: { R: [0.6, 0.62, 0.5], elbowR: [0.5, -1, -0.4], L: [0.2, 0.74, 0.42], elbowL: [0.7, -1, -0.2], nod: -0.04, twist: 0.08 },
  Eugene: { R: [0.33, 0.36, 0.22], elbowR: [1, 0, -0.5], L: [0.46, 0.0, 0.06], open: 0.1 },
  Julius: { R: [0.2, 0.86, 0.36], L: [0.47, 0.02, 0.08], tilt: 0.04 },
  Mabel: { R: [0.12, 0.8, 0.46], L: [0.46, 0.34, 0.1], elbowL: [1, 0, -0.5], tilt: -0.05 },
  Curator: { R: [0.28, 0.6, 0.52], L: [0.3, 0.54, 0.5], lean: [0, 0.05], nod: 0.03 },
  Dealer: { R: [0.2, 0.7, 0.5], L: [0.5, 0.0, 0.1], look: 0.1, tilt: 0.06 },
  Neighbour: { R: [0.78, 1.18, 0.3], elbowR: [0.6, -1, -0.2], L: [0.44, -0.02, 0.04], tilt: 0.07 },
  Teen: { R: [0.2, 0.34, 0.36], L: [0.5, 0.02, 0.02], shrug: 0.25, tilt: 0.06 },
  Boy: { R: [0.62, 1.22, 0.2], L: [0.4, 0.02, 0.06], nod: -0.1 },
  Girl: { R: [0.34, 0.0, 0.1], L: [0.2, 0.44, 0.34], tilt: 0.09 },
  Grandpa: { R: [0.3, 0.16, 0.42], elbowR: [0.8, -0.5, -0.5], L: [0.42, 0.0, 0.16], nod: 0.04 },
  Hotrod: { R: [0.34, 0.34, 0.14], elbowR: [1, 0, -0.5], L: [0.48, 0.02, 0.0], open: 0.14, tilt: -0.07, lean: [0.03, -0.03] },
  Press: { R: [0.5, 0.56, 0.55], elbowR: [0.6, -1, -0.3], L: [0.46, 0.0, 0.08], lean: [0, 0.05] },
  Mailman: { R: [0.18, 0.72, 0.4], elbowR: [0.7, -1, -0.2], L: [0.42, 0.34, 0.24], elbowL: [1, 0, -0.5], nod: 0.02 },
  Farmhand: { R: [0.56, 0.02, 0.1], L: [0.32, 0.4, 0.32], elbowL: [1, 0, -0.4], open: 0.12 },
};
/** frame = person: front, three quarters, side, back */
export const body = make((f) => { const m = EVERYBODY[f % EVERYBODY.length], P = POSE[m.name] ?? {}, H = tallOf(m.body) * D_SCALE; void H; return { l: [0, 0.75, 1.5, 3.14].map((t, i) => ({ m, x: [-1.44, -0.4, 0.55, 1.42][i], z: 0, turn: t, body: 0, look: [0, 0.35, 1.0, 2.6][i], seed: 0 + i, over: { ex: { ...MOOD[m.name][0], gaze: [0, 0] as [number, number] }, seed: i }, ...(i < 2 ? P : {}), ...(i === 1 ? { look: 0.35 } : {}) })), cam: view(0, 0.94, 2.16) }; });
/** head and chest, from the front and three quarters */
export const bust = make((f) => { const n = f % 100, m = EVERYBODY[n % EVERYBODY.length], H = headAt({ m, x: 0, z: 0 }); return { l: [0, 0.8].map((t, i) => ({ m, x: (i - 0.5) * 0.72, z: 0, turn: t, body: 0, look: [0, 0.35][i], over: { ex: { smile: 0.1 }, seed: i } })), cam: view(0, H[1] - 0.12, 0.76, 6) }; });
/** everybody in one line at true height; +50 = only the black shapes */
const GROUPS: [string, number][][] = [["Ann", "AnnDust", "AnnCourt", "Birdie", "Eugene", "Chief"], ["Major", "Lawyer", "Judge", "Curator", "Dealer", "Julius", "Mabel"], ["Neighbour", "Teen", "Boy", "Girl", "Grandpa"], ["Hotrod", "Press", "Mailman", "Farmhand"]].map((g) => g.map((n) => [n, EVERYBODY.findIndex((m) => m.name === n)] as [string, number]));
export const line = make((f) => { const g = GROUPS[f % 50 % 4], w = 6.3 / g.length, big = Math.min(1.12, w); return { l: g.map(([n, i], k) => ({ m: EVERYBODY[i], x: (k - (g.length - 1) / 2) * big, z: 0, turn: 0, body: 0, look: 0, seed: i, ex: MOOD[n]?.[0] ?? {}, ...POSE[n], over: { ex: MOOD[n]?.[0] ?? {}, seed: i, shape: f >= 50 } })), cam: view(0, 0.98, 2.24, 18) }; });
const LOOK: Record<string, Ex> = {
  calm: { smile: 0.12 }, glad: { smile: 0.75, cheek: 0.55, dimple: 0.4, squint: 0.2 }, grin: { smile: 0.95, cheek: 0.75, upper: 0.35, jaw: 0.22, squint: 0.35, dimple: 0.5 }, wow: { browIn: 0.8, browOut: 0.85, wide: 0.9, jaw: 0.5, funnel: 0.1, upper: 0.4 }, scared: { browIn: 1, browOut: 0.25, wide: 0.95, stretch: 0.55, jaw: 0.28, lower: 0.35 }, sad: { browIn: 0.9, frown: 0.6, squint: 0.15, shrugL: 0.4, gaze: [0, -0.25] }, tired: { browIn: 0.35, frown: 0.3, blink: 0.16, gaze: [0, -0.2] }, firm: { browDown: 0.75, press: 0.6, squint: 0.35, frown: 0.25 }, cross: { browDown: 1, sneer: 0.45, frown: 0.6, press: 0.3, squint: 0.4 }, doubt: { browDown: [0.7, 0], browOut: [0, 0.9], browIn: 0.1, mouthL: 0.5, press: 0.3, squint: [0.3, 0] }, sly: { smile: [0.7, 0.1], squint: 0.45, browOut: [0, 0.5], dimple: [0.5, 0], gaze: [0.3, 0] }, puzzled: { browIn: 0.5, browDown: [0.5, 0], browOut: [0, 0.6], pucker: 0.45, gaze: [0.25, 0.1] }, think: { browDown: 0.25, pucker: 0.35, gaze: [0.35, 0.28], browOut: [0, 0.4] }, moved: { browIn: 0.75, smile: 0.5, cheek: 0.3, squint: 0.15 }, aim: { gaze: [0.45, 0.35], browIn: 0.5, browOut: 0.6, wide: 0.4, jaw: 0.16 }, sleep: { blink: 1, jaw: 0.05 },
};
/** six faces for each; the first one is the person's own look in rest */
export const MOOD: Record<string, Ex[]> = Object.fromEntries(Object.entries({ Ann: "calm sleep wow sad firm moved", AnnDust: "scared wow puzzled aim sad tired", AnnCourt: "firm calm sad glad doubt tired", Birdie: "cross firm doubt sly wow calm", Chief: "firm calm puzzled wow doubt glad", Major: "calm firm think wow doubt glad", Judge: "firm calm doubt think tired wow", Lawyer: "sly firm grin doubt wow think", Eugene: "calm scared sad cross wow moved", Julius: "calm puzzled wow glad moved grin", Mabel: "glad wow moved grin puzzled calm", Curator: "glad wow think grin calm moved", Dealer: "doubt sly firm think puzzled tired", Neighbour: "aim wow scared doubt glad sad", Teen: "wow glad scared grin aim calm", Boy: "grin wow aim glad scared sly", Girl: "aim wow glad scared sad calm", Grandpa: "puzzled firm wow glad tired aim", Hotrod: "sly wow grin doubt aim calm", Press: "aim wow sly think glad firm", Mailman: "puzzled wow glad calm scared aim", Farmhand: "firm aim wow doubt glad calm" }).map(([n, l]) => [n, l.split(" ").map((k) => LOOK[k])]));
/** frame = person: six faces */
export const faces = make((f) => { const m = EVERYBODY[f % EVERYBODY.length], M = MOOD[m.name], H = headAt({ m, x: 0, z: 0 }); return { l: M.map((ex, i) => ({ m, x: ((i % 3) - 1) * 1.6, z: 0, y: i < 3 ? 0 : -4, turn: 0, body: 0, look: [0, 0.25, -0.2, 0.15, -0.25, 0.1][i], seed: i, over: { ex, seed: i, noLegs: true } })).slice(0, 6).map((a, i) => ({ ...a, y: 0, x: (i - 2.5) * 0.5 })), cam: view(0, H[1] + 0.005, 0.44, 7) }; });
/** frame = person: big, front, three quarters and side */
export const portrait = make((f) => { const m = EVERYBODY[f % EVERYBODY.length], ex = MOOD[m.name][0], H = headAt({ m, x: 0, z: 0 }); return { l: [0, 0.75, 1.5].map((t, i) => ({ m, x: (i - 1) * 0.6, z: 0, turn: t, body: 0, look: [0, 0.55, 1.45][i], over: { ex: { ...ex, gaze: [0, 0] as [number, number] }, seed: i } })), cam: view(0, H[1] - 0.03, 0.56, 7) }; });
/** two frames per person: right hand, left hand of the standing pose */
export const hands = make((f) => { const m = EVERYBODY[(f >> 1) % EVERYBODY.length], a: At = { m, x: 0, z: 0, turn: 0, body: 0, seed: 0, ...POSE[m.name], over: { ex: MOOD[m.name][0], seed: 0 } } as At, w = who(a, 40, [0, 1, 10]), j = solve(w.pose, m.body), h = f & 1 ? j.handL : j.handR; return { l: [a], cam: view(h.x * D_SCALE, h.y * D_SCALE + 0.02, 0.34, 6) }; });
void THREE; void (0 as unknown as Ex | Member | V3);
