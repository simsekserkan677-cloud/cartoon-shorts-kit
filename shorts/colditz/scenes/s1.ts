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
import { clamp, mix, mixV, ramp } from "../lib/move";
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
/** the canvas: its far end still lies on the right half of the wing (u = 0), it hangs down in folds and ends in the two hands (u = 1) */
const pull = (c: Cloth, R: V3, L: V3, off: number, f: number) => { c.set((u, v) => { const x0 = mix(0.62, 2.3, v) + 0.25 * off, top: V3 = [x0, 1.735 + 0.035 * Math.sin(v * 9), mix(-4.75, -4.25, u * 6 > 1 ? 1 : u * 6) - 0.17 * (x0 + 0.3) * 0.14], end = mixV(R, L, v), t = clamp((u - 0.12) / 0.88), e = t ** 0.9, p = u < 0.12 ? top : mixV([top[0], top[1], -4.25], end, e), sag = 0.5 * Math.sin(Math.PI * t ** 0.85) * (0.75 + 0.35 * v), n = Math.sin(v * 31 + 3 * t + 0.04 * f) + 0.5 * Math.sin(v * 53 - 2 * t), fold = 0.045 * n * Math.min(1, t * 3) * (1 - 0.75 * t ** 3); return [p[0] + 0.5 * fold, Math.max(0.03, p[1] - sag + 0.35 * fold), p[2] + fold]; }); };
let tarp: Cloth, tail: Cloth, room: GuardRoom;
export const s1: AtticFilm = {
  set: async (k) => { const m = canvas(); tarp = cloth(m, [2.2, 1.9], 0.9, 80, 90); tail = cloth(m, [0.9, 0.5], 0.9, 40, 30); k.scene.add(tarp.m, tail.m); room = await guardRoom(k); },
  view: (f, k) => { const cut = f >= S1.c; room.g.visible = cut; tarp.m.visible = tail.m.visible = f < S1.b;
    k.floor.visible = !cut; // the floor of the workshop ends at the cut (the room below has its own beams and boards)
    if (f < S1.b) { const c = glide(ramp(f, -10, S1.b + 10), A0, A1), pullK = ramp(f, -14, 26), tug = Math.sin(f / 6) * 0.02;
      const R: V3 = [0.72 + 0.08 * pullK, 1.2 + tug, -2.92 + 0.05 * pullK], L: V3 = [0.9 + 0.06 * pullK, 1.0 + tug, -2.9 + 0.05 * pullK];
      const bill = act(c, f, { m: BILL_YOUNG, x: 0.5, z: -3.0, g: 0.45, seed: 1, ex: E.joy, fwd: -0.05, sd: 0.1 + 0.06 * pullK, look: 0.02, tilt: 0.06, open: 0.06, R: { m: R }, L: { m: L }, eR: [0.4, -1, 0.3], eL: [0.9, -0.3, -0.4] });
      const jack = act(c, f, { m: JACK, x: -0.79, z: -3.62, g: 0.35, seed: 2, ex: E.awe, up: -0.42, look: 0.05, R: { b: [0.46, 1.1, 0.62] }, L: { b: [0.3, 0.72, 0.55] }, props: [{ t: "lantern", hand: "R", swing: 0.1 * Math.sin(f / 9) }] });
      pull(tarp, R, L, pullK, f); tail.set((u, v) => { const p = mixV(R, L, v); return [p[0] + 0.05 * Math.sin(v * 11 + u * 3) * u + 0.12 * u, p[1] - 0.78 * u, p[2] + 0.09 * u + 0.045 * Math.cos(v * 13 + u * 2) * Math.min(1, u * 4)]; });
      return { c, who: [bill, jack], side: "in", plane: "bare", lamps: 0.3, key: 0.5, rim: 0.9, hemi: 0.3, lamp: [jack.R[0], jack.R[1] - 0.12, jack.R[2] + 0.12], lampK: 13 }; }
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
