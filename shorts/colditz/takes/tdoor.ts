// Colditz short · TEST b: the wall that is a door. Bill knocks at the dirty plaster (short, short, long); a thread of light appears; Jack pushes from inside, the wall swings open, warm light runs over the
// floor, Bill steps aside and takes the edge of the door in his hand. Cut: the secret workshop, everybody at work.
import { BILL_YOUNG, JACK, MUSCLE } from "../cast";
import { cam } from "../lib/act";
import { E, type Expr } from "../lib/chars";
import { bump, clamp, mix, mixV, ramp, tr, type HandAt } from "../lib/move";
import { act, crowd, glide } from "../lib/play";
import type { Take } from "../lib/take";
import { walk } from "../lib/walk";
import type { V3 } from "../../../kit/character/skeleton";
export const DOOR_CUT = 112, DOOR_N = 184;
const W = 1.168, HX = -0.584, D2 = Math.PI / 180;
/** how far the wall stands open (rad, positive) */
export const doorOpen = (f: number) => D2 * tr(f, [25, 0], [30, 3.2], [36, 11], [52, 44], [66, 82], [78, 104], [84, 107.5], [94, 106], [999, 106]);
/** a point of the door: r from the hinge, `n` = distance in front (+) or behind (−) of the plaster */
export const doorAt = (a: number, r: number, y: number, n: number): V3 => [HX + r * Math.cos(a) - n * Math.sin(a), y, r * Math.sin(a) + n * Math.cos(a)];
// the bench with the rib (right) and the trestles with the board (left) of the workshop; places/attic.ts builds them here
export const RIB = { x: 0.52, y: 0.74, z: -2.12 }, BOARD = { x: -0.29, y: 0.7, z: -2.3 }, SAW: V3 = [0.8, -0.6, 0];
const A = cam([-0.6, 1.34, 4.85], [-0.6, 1.24, 0], 55), B = cam([-0.63, 1.32, 4.55], [-0.62, 1.24, 0], 55), I0 = cam([0.13, 1.86, 1.95], [0.08, 0.98, -4.2], 60), I1 = cam([0.08, 1.72, 1.5], [0.08, 1.0, -4.2], 60);
/** hammer: slow up, fast down, a small rebound; 0 = on the wood, 1 = up */
const blow = (f: number, T: number) => { const u = (((f % T) + T) % T) / T; return u < 0.55 ? 0.5 - 0.5 * Math.cos(Math.PI * (u / 0.55)) : u < 0.76 ? 1 - ((u - 0.55) / 0.21) ** 2 : 0.12 * Math.sin(Math.PI * clamp((u - 0.76) / 0.24)); };
export const tdoor: Take = { frames: DOOR_N, play: (f) => {
  if (f < DOOR_CUT) { const c = glide(ramp(f, 20, DOOR_CUT + 20), A, B), th = doorOpen(f);
    // Bill: three knocks, then forwards and to the left, out of the way of the door
    const kn = Math.max(bump(f, 2, 9), bump(f, 8, 15), bump(f, 16, 24)), wall: V3 = [-0.32, 1.27, 0.075], catchIt = ramp(f, 58, 77), hold = doorAt(th, W + 0.045, 1.13, -0.03), free: HandAt = { b: [0.62, 0.3, 0.3] };
    const go = f >= 26, gesture = ramp(f, 82, 94);
    const start: V3 = [-0.72, 0, 0.48], g = -0.72, ex: Expr = f < 24 ? { ...E.sly, gaze: [0.7, 0.05] } : f < 60 ? { ...E.smug, gaze: [0.75, 0] } : f < 88 ? E.joy : E.wink;
    const L: HandAt = f < 26 ? { m: mixV(wall, [wall[0] - 0.02, wall[1] + 0.05, wall[2] + 0.17], 1 - kn) } : f < 58 ? { m: [0, 0, 0] } : { m: hold };
    const R: HandAt = { b: [0.62, 0.12 + 0.02 * Math.sin(f / 9), 0.2] };
    const base = { m: BILL_YOUNG, g, seed: 1, ex, R, look: tr(f, [0, 0.1], [24, 0.16], [60, 0.22], [84, 0.16], [96, 0]), tilt: tr(f, [0, 0.03], [26, 0], [84, 0], [96, -0.05]) };
    const bodyAt = (L2: HandAt, R2: HandAt = R) => (go ? walk(c, f, { ...base, L: L2, R: R2, from: [start[0], start[2]], v: 0.86, start: 26, stop: 53 }) : act(c, f, { ...base, L: L2, x: start[0], z: start[2] }));
    let w = bodyAt(L); if (go) { const q = bodyAt(free), up: V3 = [q.p.hips[0] / 2 + 0.33, 1.2, q.p.hips[2] / 2 + 0.05]; w = f < 58 ? bodyAt({ m: mixV(up, [wall[0] - 0.02, wall[1] + 0.05, wall[2] + 0.17], 1 - ramp(f, 26, 40)) }) : bodyAt({ m: mixV(up, hold, catchIt) }, /* "come in": the hand swings across in front of the jacket */ (gesture > 0 ? { m: mixV(q.R, [q.p.hips[0] / 2 - 0.1 + 0.05 * Math.sin((f - 88) / 4.5), 0.99, q.p.hips[2] / 2 + 0.36], gesture) } : R)); }
    // Jack: hand on the inner boards until his arm is straight, then he waves us in
    const reach = 0.71, let1 = ramp(f, 42, 60), wave = Math.sin((f - 66) / 4.2) * ramp(f, 64, 74), push = doorAt(Math.min(th, 0.8), reach - 0.06, 1.3, -0.14), beck: V3 = [-0.125 + 0.06 * wave, 1.48 + 0.05 * wave, -0.32]; const jk = act(c, f, { m: JACK, x: 0.21, z: -0.62, g: -0.12, up: -0.22, seed: 2, ex: f < 62 ? E.joy : E.happy, fwd: tr(f, [24, 0.0], [51, 0.24], [70, 0.02]), look: -0.05, tilt: 0.03 * wave, R: { m: mixV(push, beck, let1) }, L: { b: [0.42, 0.42 + 0.03 * Math.sin(f / 7), 0.5] } });
    return crowd(c, th > 0 ? [w, jk] : [w]); }
  const t = f - DOOR_CUT, c = glide(ramp(t, -14, DOOR_N - DOOR_CUT + 16), I0, I1); return crowd(c, workers(c, f)); } };
/** the men at work: Muscle saws a board, Jack nails a rib */
const workers = (c: Parameters<typeof act>[0], f: number) => { const T = 18, st = Math.sin((2 * Math.PI * f) / T), saw: V3 = [BOARD.x - SAW[0] * (0.25 - 0.085 * st), BOARD.y + 0.02 - SAW[1] * (0.25 - 0.085 * st), BOARD.z + 0.16];
  const mus = act(c, f, { m: MUSCLE, x: -0.87, z: -2.42, g: 0.62, seed: 5, ex: E.effort, fwd: 0.2 + 0.05 * st, sd: -0.03 * st, look: 0.12, L: { m: saw }, R: { b: [0.62, 0.34 - 0.06 * st, 0.42] }, eL: [0.9, 0.1, -0.4], props: [{ t: "saw", hand: "L", dir: SAW }] });
  const u = blow(f - 3, 20), low: V3 = [RIB.x - 0.215, RIB.y + 0.2, RIB.z + 0.02], jk = act(c, f, { m: JACK, x: 0.66, z: -2.62, g: -0.1, seed: 2, ex: u > 0.4 ? E.focus : { ...E.focus, mouth: "grit" }, fwd: 0.2 - 0.07 * u, up: -0.3, look: -0.06, tilt: 0.03 * u, R: { m: mixV(low, [low[0] - 0.06, low[1] + 0.33, low[2] + 0.02], u) }, L: { m: [RIB.x + 0.3, RIB.y + 0.1, RIB.z + 0.02] }, props: [{ t: "hammer", hand: "R", dir: mixV([0.82, -0.2, 0.05], [0.35, 1, 0.1], u) }] });
  return [mus, jk]; };
