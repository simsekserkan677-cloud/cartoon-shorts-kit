// Colditz short · TEST c: the drawing on the blue plan comes to life. Bill shows it with his hands (the tub falls, the plane rises), cut: the prop falls, the tub drops, the rope runs over the wheel
// and pulls the trolley, the glider flies off. ONE number moves everything: s = way of the trolley = way of the rope = fall of the tub; so rope, tub and plane can never disagree.
import { BILL_YOUNG, JACK } from "../cast";
import { cam } from "../lib/act";
import { E } from "../lib/chars";
import { clamp, mix, mixV, ramp, tr, tv } from "../lib/move";
import { act, crowd, glide } from "../lib/play";
import type { Take } from "../lib/take";
import type { V3 } from "../../../kit/character/skeleton";
export const PLAN_CUT = 58, PLAN_N = 206;
// ---- the drawing, in pixels of the sheet (1536 x 2432) ----
export const CW = 1536, CH = 2432, WX = 900, RY = 860, PX = WX + 156, PY = RY - 44, RW = 49, K = 0.85, GX0 = 402, GY = RY - 50 - 145 * K, HOOK: [number, number] = [170 * K, 118 * K], WAY = 330, GO = 20, RUN = 40, STOP = 7;
/** way of the trolley (px) at frame t of the live drawing: evenly faster, then a short soft stop */
const V = WAY / (RUN / 2 + STOP / 2);
export const wayAt = (t: number) => { const u = t - GO; if (u <= 0) return 0; if (u <= RUN) return (V * u * u) / (2 * RUN); const e = Math.min(STOP, u - RUN); return (V * RUN) / 2 + V * (e - (e * e) / (2 * STOP)); };
/** the rope from the hook over the wheel: tangent point, and the free length down to the tub so that the whole rope keeps its length */
const over = (hx: number, hy: number) => { const dx = PX - hx, dy = PY - hy, d = Math.hypot(dx, dy), l = Math.sqrt(d * d - RW * RW), a = Math.atan2(dy, dx) - Math.asin(RW / d), T: [number, number] = [hx + l * Math.cos(a), hy + l * Math.sin(a)], th = Math.atan2(T[1] - PY, T[0] - PX); return { T, th, l, arc: -th * RW }; };
const R0 = over(GX0 + HOOK[0], GY + HOOK[1]), DROP0 = 92, LEN = R0.l + R0.arc + DROP0;
export type Live = { /** trolley */ tx: number; plane: { x: number; y: number; r: number }; rope: { hx: number; hy: number; T: [number, number]; th: number; y: number }; /** turn of the big wheel, of the small ones */ wheel: number; roll: number; /** the prop under the tub: 0 = holds, 1 = has fallen */ prop: number; /** how far the flight is drawn 0..1 */ trail: number; /** which of the four steps */ step: number; labels: number; fly: number };
const B: [number, number][] = [[GX0 + (V * RUN) / 2, GY], [905, GY], [1050, 585], [1168, 462]], bez = (u: number): [number, number] => [0, 1].map((k) => (1 - u) ** 3 * B[0][k] + 3 * u * (1 - u) ** 2 * B[1][k] + 3 * u * u * (1 - u) * B[2][k] + u ** 3 * B[3][k]) as [number, number];
const TAB = (() => { const l = [0]; for (let i = 1; i <= 200; i++) { const a = bez((i - 1) / 200), b = bez(i / 200); l.push(l[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1])); } return l; })(), FL = TAB[200], along = (s: number) => { let i = 0; while (i < 199 && TAB[i + 1] < s) i++; return Math.min(1, (i + (s - TAB[i]) / (TAB[i + 1] - TAB[i])) / 200); };
export const trailPoint = (u: number) => bez(u);
export const planLive = (t: number): Live => { const s = wayAt(t), tx = GX0 + s, hx = tx + HOOK[0], hy = GY + HOOK[1], q = over(hx, hy), y = LEN - q.l - q.arc + PY;
  // the glider leaves the trolley when the trolley begins to stop; it goes on with the same speed and slowly gets calm
  const u = t - GO - RUN, T = (3 * FL) / V, fl = u <= 0 ? 0 : (() => { const e = Math.min(1, u / T); return FL * (1 - (1 - e) ** 3); })(), k = along(fl), P = bez(k), e = 0.004, Q = bez(Math.min(1, k + e)), P2 = bez(Math.max(0, Math.min(1, k + e) - 2 * e)), sl = Math.atan2(Q[1] - P2[1], Q[0] - P2[0]), calm = ramp(k, 0.75, 1);
  return { tx, plane: u <= 0 ? { x: tx, y: GY, r: 0 } : { x: P[0], y: P[1] + 5 * calm * Math.sin(u / 11), r: mix(sl * 0.6, -0.2, calm) * ramp(u, 0, 12) + 0.015 * calm * Math.sin(u / 13) }, rope: { hx, hy, T: q.T, th: q.th, y }, wheel: s / RW, roll: s / (11 * K), prop: clamp((t - 10) / 10) ** 2, trail: k, step: t < 10 ? 0 : t < GO + 5 ? 1 : t < GO + RUN - 4 ? 2 : 3, labels: 1 - ramp(t, 8, 17), fly: ramp(t, 100, 124) }; };
// ---- the people ----
const A0 = cam([0, 1.56, 5.6], [0, 1.4, 0], 50), A1 = cam([0.0, 1.56, 5.3], [0.0, 1.39, 0], 50), PMID = 0.86 + (1.62 * CH) / CW / 2, S0 = cam([0, PMID, 3.5], [0, PMID, 0], 47), S1 = cam([0, PMID + 0.02, 3.3], [0, PMID + 0.02, 0], 47);
export const tplan: Take = { frames: PLAN_N, play: (f) => { if (f >= PLAN_CUT) return crowd(glide(ramp(f, PLAN_CUT - 10, PLAN_N + 20), S0, S1), []);
  const c = glide(ramp(f, 0, PLAN_CUT + 10), A0, A1), up: V3 = [-0.07, 1.5, 1.5], low: V3 = [0.03, 0.84, 1.62];
  // Bill: the right hand is the tub (up, hold, fall), the left hand is the plane (it rises while the tub falls)
  const R: V3 = /* up first, then out: clear of Jack's sleeve and of his own hair */ [tr(f, [4, 0.07], [11, up[0]], [17, up[0]], [22, 0.04], [57, 0.01]), tr(f, [0, 1.09], [10, up[1]], [17, up[1] + 0.02], [29, low[1]], [57, low[1] + 0.1]), tr(f, [0, 1.56], [10, up[2]], [17, up[2]], [29, low[2]])], L = tv(f, [0, [0.62, 0.86, 1.52]], [16, [0.6, 0.84, 1.55]], [32, [0.65, 1.2, 1.74]], [44, [0.665, 1.3, 1.72]], [57, [0.665, 1.28, 1.72]]);
  const gz = tr(f, [0, 0.2], [9, -0.7], [17, -0.7], [27, 0.7], [36, -0.3], [44, -0.75]);
  const bill = act(c, f, { m: BILL_YOUNG, x: 0.33, z: 1.3, g: -0.3, seed: 1, ex: f < 17 ? { ...E.smile, gaze: [-0.55, gz] } : f < 30 ? { ...E.joy, gaze: [-0.4, gz] } : { ...E.happy }, up: tr(f, [0, -0.02], [9, 0.02], [18, 0.02], [28, -0.1], [40, 0.0]), fwd: tr(f, [0, 0], [10, -0.05], [18, -0.05], [28, 0.1], [40, 0]), look: tr(f, [0, -0.2], [30, -0.24], [44, -0.06]), tilt: tr(f, [0, 0.02], [28, 0.06], [44, -0.04]), R: { m: R }, L: { m: L } });
  const wow = ramp(f, 24, 36), hop = Math.max(0, Math.sin((f - 34) / 5)) * ramp(f, 34, 40) * 0.035, jack = act(c, f, { m: JACK, x: -0.6, z: 1.0, g: 0.32, seed: 2, ex: f < 26 ? { ...E.curious, gaze: [0.75, gz] } : { ...E.awe, gaze: [0.5, mix(0.3, -0.7, ramp(f, 30, 42))] }, up: -0.04 + hop, fwd: tr(f, [0, 0.04], [20, 0.1], [36, -0.03]), look: tr(f, [0, 0.16], [40, 0.12]), tilt: tr(f, [0, -0.04], [28, -0.08], [44, 0.02]), R: { b: [mix(0.52, 0.3, wow), mix(0.14, 0.78, wow) + 0.5 * hop, mix(0.2, 0.55, wow)] }, L: { b: [mix(0.32, 0.3, wow), mix(0.72, 0.8, wow) + 0.5 * hop, mix(0.5, 0.56, wow)] } });
  return crowd(c, [bill, jack]); } };
