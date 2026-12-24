// CARDS · WALKING THAT STOPS WITHOUT SLIDING. The walk of the Parker short blended both feet into the standing pose while they lay on the ground: they slid up to
// 0.1 D over 5-8 frames at every stop (found with motion_qc.mjs after the film was finished). Here the last front foot stays where it came down, the other foot is lifted beside it.
import { act, rest, type Walk, type Who } from "../../shorts/parker/lib/play";
import { mix, mixF, mixV, ramp, stance, steps, type Foot, type Gait, type HandAt, type V3 } from "../../shorts/parker/lib/move";
import type { Cam } from "../../shorts/parker/lib/stage";
const T = 10, FRONT = 0.24;   // frames of slowing down; how far the front foot stands before the body (D)
/** walking: `from` = start (m), g = heading, v = metres a second; `start` = frame of the first step out of standing, `stop` = frame where the body stands (v is changed a little so that a foot is just down) */
export const walk = (c: Cam, f: number, o: Walk): Who => {
  const b = o.m.body, y = o.y ?? 0, F: V3 = [Math.sin(o.g), 0, Math.cos(o.g)], S0 = o.start, stop = o.stop, step = o.step ?? 0.95 * b.leg + 0.12, G: Gait = { o: [o.from[0] * 2, y * 2, o.from[1] * 2], g: o.g, step, down: 1.08, lift: 0.13 * b.leg, kick: 0.18, wide: 0.1 * b.w + 0.05, first: o.first ?? 0 }, lead = (G.down * step) / 2 + 0.1;
  const a0 = S0 === undefined ? 0 : S0 + 4, go = stop === undefined ? 1 : Math.max(1, stop - T / 2 - a0), n = stop === undefined ? 0 : Math.max(1, Math.round(((o.v / 15) * go - lead + FRONT) / step)), end = n * step + lead - FRONT, v = stop === undefined ? o.v / 15 : end / go;
  const way = (q: number) => { let w = v * (q - a0); if (S0 !== undefined) { const u = q - S0; if (u <= 0) return 0; if (u < 8) w = (v * u * u) / 16; } if (stop !== undefined && q > stop - T) { const e = Math.min(1, (q - stop + T) / T); w = v * (stop - T - a0 + T * (e - (e * e) / 2)); } return w; };
  const s = way(f), st = steps(G, s), feet: { R: Foot; L: Foot } = { R: st.R, L: st.L }, air = { R: st.R.t[1] > y * 2 + 0.005 || st.R.p > 0.8, L: st.L.t[1] > y * 2 + 0.005 || st.L.p > 0.8 };
  if (S0 !== undefined && f < S0 + 9) { const a = stance(o.m, G.o, o.g), k = ramp(f, S0, S0 + 7); feet.R = mixF(a.R, st.R, k, 0.07); feet.L = mixF(a.L, st.L, k, 0.07); }
  const still = stop === undefined ? 0 : ramp(f, stop - 5, stop + 6);
  if (stop !== undefined) { const sF = (step * (n + G.down - 1)), front = (n - (G.first ?? 0)) % 2 === 0 ? "R" : "L", back = front === "R" ? "L" : "R"; let off = stop; while (off > 0 && way(off - 1) > sF) off--;   // off = frame where the rear foot leaves the ground for the last time
    if (f >= off) { const A = steps(G, Math.max(0, sF - 1e-4))[back], at: V3 = [G.o[0] + F[0] * end, y * 2, G.o[2] + F[2] * end], B = stance(o.m, at, o.g)[back], q = ramp(f, off, stop + 5), t = mixV(A.t, B.t, q); t[1] += (0.03 + 0.08 * b.leg) * Math.sin(Math.PI * q); feet[back] = { t, h: mix(A.h, B.h, q), p: A.p * (1 - ramp(q, 0, 0.8)) }; feet[front] = { ...steps(G, step * n + 0.3 * step)[front], p: 0 }; const land = steps(G, s)[front]; if (land.p < 0) feet[front].p = land.p; air[back] = q > 0.01 && q < 0.99; air[front] = false; } }
  const ph = Math.sin(Math.PI * (st.u - 0.5)) * (o.first ? -1 : 1) * (1 - still) * (S0 === undefined ? 1 : ramp(f, S0 + 2, S0 + 10)), sw = (o.swing ?? 0.34) * ph, r = rest(o.m), arm = (sd: 1 | -1): HandAt => ({ b: [r[0], r[1] + 0.05 * Math.abs(sw), r[2] - sd * sw] });
  return act(c, f, { ...o, x: (G.o[0] + F[0] * s) / 2, z: (G.o[2] + F[2] * s) / 2, g: o.g + 0.06 * ph, feet, air, up: (o.up ?? -0.02) - 0.03 - 0.03 * Math.cos(2 * Math.PI * (st.u - 0.1)) * (1 - still), sd: (o.sd ?? 0) + 0.03 * ph, fwd: (o.fwd ?? 0.03), R: o.R ?? arm(1), L: o.L ?? arm(-1) });
};
