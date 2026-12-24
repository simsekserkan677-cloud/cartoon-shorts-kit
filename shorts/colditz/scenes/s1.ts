// Colditz short · SCENE 1 (0.0-8.4 s): "In World War Two, British prisoners secretly built a real plane... in their prison's attic! And the guards never noticed."
// 1a the dark attic, a canvas is pulled off the bare skeleton · 1b everybody builds · 1c the house cut open: the workshop above, the guards' tea below · 1d the guards close.
// The canvas is plain grey and no checked cloth is to be seen: what the plane is covered with is a surprise of scene 6.
import { BILL_YOUNG, GUARD_TALL, GUARD_TUBBY, JACK, MUSCLE } from "../cast";
import { std } from "../../goddard/lib/set";
import { cam } from "../lib/act";
import { E } from "../lib/chars";
import { cloth, type Cloth } from "../lib/drape";
import { FY, guardRoom, TABLE, type GuardRoom } from "../lib/guardroom";
import { coat } from "../lib/land";
import { bump, clamp, mix, mixV, ramp } from "../lib/move";
import { act, glide } from "../lib/play";
import type { AtticFilm } from "../places/attic";
import { T } from "../timing";
import { DOOR_CUT } from "../takes/tdoor";
import type { V3 } from "../../../kit/character/skeleton";
export const S1 = { b: T.s1b, c: T.s1c, d: T.s1d, end: T.s2a };
const A0 = cam([0.12, 2.77, 0.82], [0.02, 1.04, -4], 50), A1 = cam([0.1, 2.74, 0.66], [0.02, 1.05, -4], 50);
const CUT = cam([0, -0.69, 7.2], [0, -0.69, 0], 34, 4.6), CUT2 = cam([0, -0.78, 6.95], [0, -0.78, 0], 34, 4.3);
const G0 = cam([0.0, FY + 2.05, 1.35], [0.0, FY + 1.17, -3.4], 39), G1 = cam([0.0, FY + 2.02, 1.12], [0.0, FY + 1.18, -3.4], 39);
const canvas = () => coat(std("#7F7B70", 0.98), { k: 0.35, size: 0.9, col: "#3E3B34" });
/** the canvas pulled away: its far end still lies on the right half of the wing (u = 0), it hangs down in folds and ends in the two hands (u = 1) */
const away = (u: number, v: number, R: V3, L: V3, f: number): V3 => { const x0 = mix(0.62, 2.3, v) + 0.25, top: V3 = [x0, 1.735 + 0.035 * Math.sin(v * 9), mix(-4.75, -4.25, u * 6 > 1 ? 1 : u * 6) - 0.17 * (x0 + 0.3) * 0.14], end = mixV(R, L, v), t = clamp((u - 0.12) / 0.88), e = t ** 0.9, p = u < 0.12 ? top : mixV([top[0], top[1], -4.25], end, e), sag = 0.5 * Math.sin(Math.PI * t ** 0.85) * (0.75 + 0.35 * v), n = Math.sin(v * 31 + 3 * t + 0.04 * f) + 0.5 * Math.sin(v * 53 - 2 * t), fold = 0.045 * n * Math.min(1, t * 3) * (1 - 0.75 * t ** 3); return [p[0] + 0.5 * fold, Math.max(0.03, p[1] - sag + 0.35 * fold), p[2] + fold]; };
/** the canvas over the plane: a dark heap with a wing, a cockpit and a nose under it. Rows from behind the wing (u = 0) to the hem in front (u = 1), whose right corner is in Bill's hands */
const ROW = [0, 0.2, 0.42, 0.7, 1], over = (u: number, v: number, R: V3, L: V3): V3 => { let k = 0; while (k < 3 && u > ROW[k + 1]) k++; const q = (u - ROW[k]) / (ROW[k + 1] - ROW[k]), s = q * q * (3 - 2 * q), at = (i: number): V3 => { const x = mix(-2.7, 2.4, v) * mix(1, 0.44, ROW[i]) - 0.16 * ROW[i], b = Math.exp(-(((x + 0.03) / 0.52) ** 4)), lf = clamp((-0.47 - x) / 0.16) /* behind Jack on his side */, side: V3 = [[x, 1.76, -4.95], [x, 1.8, -4.2], [x, 1.42, mix(-3.95, -4.12, lf)], [x, 0.85, mix(-3.55, -4.06, lf)], [x, 0.2, mix(-3.2, -4.0, lf)]][i] as V3, mid: V3 = [[x, 1.8, -4.95], [x, 1.84, -4.2], [x, 1.5, -3.7], [x, 1.16, -2.9], [x * 1.05, 0.24, -2.72]][i] as V3; return mixV(side, mid, b); };
  const p = mixV(at(k), at(k + 1), s), post = 0.5 * Math.exp(-(((p[0] + 0.33) / 0.2) ** 2 + ((p[2] + 4.5) / 0.3) ** 2)), n = 0.03 * Math.sin(v * 44 + 5 * u) + 0.02 * Math.sin(v * 71 - 9 * u), hand = clamp((v - 0.72) / 0.2) * clamp((u - 0.62) / 0.38), h = hand * hand * (3 - 2 * hand), q2: V3 = [p[0] + n * u, p[1] + post + 0.6 * n, p[2] + n * (0.4 + u)]; return mixV(q2, mixV(R, L, clamp((v - 0.86) / 0.14)), h); };
/** off = when every point leaves: the right side goes first, the left hem flies after it */
const pull = (c: Cloth, R: V3, L: V3, f: number) => { c.set((u, v) => { const e = ramp(f, 3 + 10 * (1 - v), 15 + 12 * (1 - v)), a = over(u, v, R, L), b = away(u, v, R, L, f), p = mixV(a, b, e), w = Math.sin(Math.PI * e) ** 0.7, lf = clamp((0.62 - v) / 0.15), n = Math.sin(v * 13 - f * 0.5 + 4 * u); return [p[0] + 0.05 * n * w, p[1] + w * (0.5 * (1 - 0.45 * u) + 0.06 * n), mix(p[2], mix(a[2], b[2], e ** 2.4), lf) + w * (0.2 + 0.08 * n) * (1 - 0.5 * u) * (1 - lf)]; }); };
let tarp: Cloth, tail: Cloth, room: GuardRoom;
export const s1: AtticFilm = {
  set: async (k) => { const m = canvas(); tarp = cloth(m, [2.2, 1.9], 0.9, 80, 90); tail = cloth(m, [0.9, 0.5], 0.9, 40, 30); k.scene.add(tarp.m, tail.m); room = await guardRoom(k); },
  view: (f, k) => { const cut = f >= S1.c; room.g.visible = cut; tarp.m.visible = tail.m.visible = f < S1.b;
    k.floor.visible = !cut; // the floor of the workshop ends at the cut (the room below has its own beams and boards)
    if (f < S1.b) { const c = glide(ramp(f, -10, S1.b + 10), A0, A1), go = ramp(f, 4, 18), rest = ramp(f, 18, 32), see = ramp(f, 12, 22), tug = Math.sin(f / 6) * 0.02 * rest, hop = bump(f, 13, 24), nod = bump(f, 40, 54);
      const R: V3 = mixV(mixV([0.38, 0.98, -2.72], [0.8, 1.31, -2.84], go), [0.8, 1.2 + tug, -2.87], rest), L: V3 = mixV(mixV([0.52, 0.86, -2.7], [0.96, 1.12, -2.84], go), [0.96, 1.0 + tug, -2.85], rest);
      const bill = act(c, f, { m: BILL_YOUNG, x: 0.5, z: -3.0, g: 0.45 - 0.35 * (1 - go), seed: 1, ex: f < 9 ? { ...E.sly } : E.joy, up: -0.1 * (1 - go) + 0.05 * hop - 0.05 * nod, fwd: mix(0.12, -0.05, go), sd: mix(-0.12, 0.2, go) - 0.04 * rest, look: 0.02 - 0.1 * nod, tilt: mix(-0.08, 0.09, go) - 0.03 * rest, open: 0.06, R: { m: R }, L: { m: L }, eR: [0.4, -1, 0.3], eL: [0.9, -0.3, -0.4] });
      const jack = act(c, f, { m: JACK, x: -0.79, z: -3.62, g: 0.35, seed: 2, ex: f < 13 ? { ...E.curious, gaze: [0.6, 0] } : f < 34 ? { ...E.shock } : E.awe, up: -0.5 + 0.08 * see + 0.09 * hop, look: 0.05 + 0.05 * nod, sd: -0.05 * hop, tilt: 0.05 * Math.sin(f / 11), R: { b: [0.38, mix(0.86, 1.12, see) + 0.05 * nod, 0.66] }, L: { b: [0.3, mix(0.5, 0.76, see) + 0.03 * Math.sin(f / 7), 0.55] }, props: [{ t: "lantern", hand: "R", swing: 0.1 * Math.sin(f / 9) + 0.22 * hop }] });
      pull(tarp, R, L, f); tail.set((u, v) => { const p = mixV(R, L, v), w = 1 - go * (1 - rest); return [p[0] + 0.05 * Math.sin(v * 11 + u * 3) * u + mix(-0.25, 0.12, w) * u, p[1] - mix(0.55, 0.78, w) * u, p[2] + 0.09 * u + 0.045 * Math.cos(v * 13 + u * 2) * Math.min(1, u * 4)]; });
      return { c, who: [bill, jack], side: "in", plane: "bare", lamps: 0.3, key: 0.5, rim: 0.9, hemi: 0.3, lamp: [jack.R[0], jack.R[1] - 0.12, jack.R[2] + 0.12], lampK: mix(6, 13, ramp(f, 6, 24)) }; }
    if (f < S1.c) return { test: DOOR_CUT + f - S1.b };
    const wide = f < S1.d, c = wide ? glide(ramp(f, S1.c - 6, S1.d + 8), CUT, CUT2) : glide(ramp(f, S1.d - 10, S1.end + 10), G0, G1); room.fall(f, wide ? 0.8 : 1); room.shade(k.put);
    const st = Math.sin((2 * Math.PI * f) / 18), up = wide ? [
      act(c, f, { m: MUSCLE, x: -0.96, z: -2.05, g: 0.6, seed: 5, ex: E.effort, fwd: 0.16 + 0.04 * st, look: 0.1, R: { b: [0.5, 0.36, 0.6] }, L: { b: [0.12, 0.56 - 0.05 * st, 0.72 + 0.06 * st] }, props: [{ t: "saw", hand: "L", dir: [0.45, -0.9, 0.1] }] }),
      act(c, f, { m: BILL_YOUNG, x: 0.92, z: -2.05, g: -0.4, seed: 1, ex: E.joy, look: -0.06, R: { b: [0.62, 0.98, 0.42] }, L: { b: [0.5, 0.3, 0.4] }, props: [{ t: "hammer", hand: "R", dir: [-0.25, 1, 0.1] }] })] : [];
    // the guards sit behind the table on high stools (the cloth hides them); one hand on the table, the other holds the cup
    const sip = 0.5 + 0.5 * Math.sin(f / 19), zg = -3.52, ty = FY + TABLE.h + 0.075, down = [
      act(c, f, { m: GUARD_TALL, x: -0.5, z: zg, y: FY, g: 0.3, seed: 6, ex: E.smug, up: -0.3, look: 0.05, L: { m: [-0.16, FY + 1.33 + 0.03 * sip, zg + 0.36] }, R: { m: [-0.68, ty, zg + 0.36] }, eL: [0.9, -0.5, -0.2], props: [{ t: "mug", hand: "L", dir: 1 }] }),
      act(c, f, { m: GUARD_TUBBY, x: 0.47, z: zg, y: FY, g: -0.25, seed: 7, ex: E.sleepy, up: 0.86, look: -0.04, tilt: 0.05, R: { m: [0.23, ty + 0.05, zg + 0.44] }, L: { m: [0.68, ty, zg + 0.4] }, props: [{ t: "mug", hand: "R", dir: 1 }] })];
    return { c, who: [...up, ...down], side: "in", plane: "bare", lamps: 0.85, key: 0.9, hemi: 0.6 }; } };
