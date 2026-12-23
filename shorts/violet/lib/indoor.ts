// Violet short · INDOORS: rooms and gardens without the sea: a list of cuts, soft shadows under the feet, one key light.
import * as THREE from "three";
import type { Actor, Cam, FrameOut, Keep, Place } from "./stage";
import { person, type Who } from "./acting";
import { feet } from "./film";
import type { V3 } from "../../../kit/character/skeleton";
export type Shot2 = { f: number; cam: (u: number, f: number) => Cam; who?: (f: number, cam: V3) => Who[]; run?: (f: number, cam: Cam) => void; keep?: Keep[]; minFace?: number; k?: number; /** hidden while this cut runs */ off?: THREE.Object3D[] };
const live = (k: number, u: number) => (1 - k) * u + k * (1 - (1 - Math.min(1, Math.max(0, u))) ** 3);
export const indoor = (root: THREE.Object3D, chars: THREE.Group, cuts: Shot2[], end: number, o: { light: V3; site?: FrameOut["site"]; shadow?: string; all?: (f: number) => void }): Place => {
  const ground = feet(), hid = [...new Set(cuts.flatMap((c) => c.off ?? []))]; root.add(ground.g); const at = (f: number) => { let i = 0; while (i + 1 < cuts.length && f >= cuts[i + 1].f) i++; return i; };
  const camAt = (f: number): Cam => { const i = at(f), c = cuts[i], e = i + 1 < cuts.length ? cuts[i + 1].f : end; return c.cam(live(c.k ?? 0.35, (f - c.f) / Math.max(1, e - 1 - c.f)), f); };
  return { camAt, cuts: cuts.map((c) => c.f), last: end - 1, frame: (f) => { const c = cuts[at(f)], cam = camAt(f); for (const h of hid) h.visible = !(c.off ?? []).includes(h); o.all?.(f); c.run?.(f, cam); const who = c.who?.(f, cam.pos) ?? [], cast: Actor[] = who.map((q) => person(q, f, cam.pos)); ground.set(who); return { cam, cast, solid: true, keep: c.keep, minFace: c.minFace, light: o.light, chars, shadow: o.shadow, site: o.site ?? { color: "#FFFFFF", ambient: "#FFFFFF" } }; } }; };
