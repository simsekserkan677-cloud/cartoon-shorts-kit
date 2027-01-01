// Juliane short · GOING UP A STAIRCASE: every foot stands still on its tread until it leaves, swings over the nose of the next one and lands flat; the hips rise evenly.
import { act, type Act, type Who } from "./play";
import { bump, clamp, sm, type Foot, type V3 } from "./move";
import type { Cam } from "./stage";
import { side } from "./rig";
export type Climb = Omit<Act, "x" | "z" | "y" | "g" | "feet" | "air"> & { x: number; /** heading of the feet (Math.PI = towards -z) */ g: number; /** the trunk turns away from the way (rad, + = to the own left) */ twist?: number; /** step under the first foot at u = 0 */ k0: number; /** steps gone */ u: number; /** foot that stands on k0 */ first?: 0 | 1; step: (k: number) => [number, number] };
const AHEAD = 0.62, DOWN = 1.14;
/** where the middle of the body is, in steps */
export const posOf = (o: { k0: number; u: number }) => o.k0 + o.u - AHEAD;
export const climb = (c: Cam, f: number, o: Climb): Who => { const P = posOf(o), a = o.step(0), b = o.step(1), at = (k: number): [number, number] => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k], wide = 0.5 * side(o.m.body, 0.12) * 0.56 + 0.012, R0: V3 = [-Math.cos(o.g), 0, Math.sin(o.g)], F: V3 = [Math.sin(o.g), 0, Math.cos(o.g)];
  const foot = (odd: 0 | 1, sd: 1 | -1): [Foot, boolean] => { const n = 2 * Math.floor((o.u - odd) / 2) + odd, q = o.u - n, w = clamp((q - DOWN) / (2 - DOWN)), e = sm(w), k = o.k0 + n + 2 * e, [y0, z0] = at(o.k0 + n), rise = (b[0] - a[0]) * 2; /* first up, then over, then down */ const y = y0 + rise * sm(w / 0.72) + 0.045 * Math.sin(Math.PI * w) ** 1.2, z = z0 + (at(k)[1] - z0), lead = 0.045; const p = w > 0 ? 0.62 * (1 - sm(w / 0.5)) : 0.62 * sm((q - 0.72) / (DOWN - 0.72)); return [{ t: [2 * (o.x + R0[0] * sd * wide + F[0] * lead), 2 * (y + 0.002), 2 * (z + R0[2] * sd * wide + F[2] * lead)], h: o.g - sd * 0.08, p }, w > 0 || p > 0.25]; };
  const fr = o.first ?? 0, [R, aR] = foot(fr, 1), [L, aL] = foot((1 - fr) as 0 | 1, -1), [y, z] = at(P); void bump;
  const w = act(c, f, { ...o, z, y: y - 0.01, g: o.g + (o.twist ?? 0), feet: { R, L }, air: { R: aR, L: aL }, sd: (o.sd ?? 0) + 0.035 * Math.sin(Math.PI * (o.u + 0.5 + fr)), fwd: o.fwd ?? 0.07, over: { ...o.over, skirtY: 2 * y } }); return w; };
