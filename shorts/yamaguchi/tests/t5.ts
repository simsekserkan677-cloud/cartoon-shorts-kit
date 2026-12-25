// TEST 5 · the steam train leaves the station: wheels and rods turn exactly with the way, smoke comes out in chuffs and stays behind.
import { cam } from "../lib/act"; import { stationSet } from "../places/station"; import { shown, type Look } from "../lib/view"; import type { PlaceBuilder } from "../lib/stage"; import { mix, mixV, sm, tr } from "../lib/move"; import { P } from "./who"; import { SCHOOLBOY } from "../cast"; import { E } from "../lib/chars"; import { mixEx } from "./who";
export const N5 = 150; const ACC = 0.72, T0 = 8;
/** metres rolled at frame f: a soft start, then an even pull */
export const rolled = (f: number) => { const t = Math.max(0, f - T0) / 30, r = 0.7; return t < r ? (ACC * t * t * t) / (6 * r) : (ACC * r * r) / 6 + (ACC * r * (t - r)) / 2 + (ACC * (t - r) ** 2) / 2; };
export const speed = (f: number) => (rolled(f + 0.5) - rolled(f - 0.5)) * 30;
export const view5 = (f: number): Look => { const t = f / (N5 - 1), e = sm(t) * 0.7 + 0.3 * t, wave = Math.sin(f / 5.2) * tr(f, [40, 0], [56, 1]);
  // the axis of the lens keeps its angle to the rails: the boy on the platform stays whole at the left, the engine comes past at the right
  const pos = mixV([-1.72, 1.6, 4.5], [-1.42, 1.06, 3.0], e), a = 0.236; return { cam: cam(pos, [pos[0] + 9 * Math.sin(a), pos[1] - tr(e, [0, 0.12], [1, 0.62]), pos[2] - 9 * Math.cos(a)], mix(56, 57, e)), minFace: 0.012, aim: [12, [0.4, 0, -4]], cast: [
    P(SCHOOLBOY, -1.16, -4.5, { turn: 0.5, body: 0.35, look: 0.1, ex: mixEx(E.curious, E.glad, tr(f, [24, 0], [50, 1])), seed: 5, L: [tr(f, [30, 0.62], [54, 0.82]) + 0.1 * wave, tr(f, [30, 0.1], [54, 1.22]) + 0.02 * wave, tr(f, [30, 0.3], [54, 0.42])] })] }; };
export const rollingStation = (view: (f: number) => Look, /** frame of the roll of the train */ at: (f: number) => number = (f) => f): PlaceBuilder => async (scene, gl) => { const s = await stationSet(scene, gl), { tr: tn, e, sm: smoke, jet, y0, z0 } = s.train, S = tn.position; smoke[0].g.visible = false;
  // the same smoke as in the approved picture, in a wider room, because it bends back further the faster the train is
  const big = jet([S.x + e.stack[0], S.y + e.stack[1] - 0.12, S.z + e.stack[2]], { a: 0.3, b: 0.3, h: 5.2, foot: 0, spread: 5, lean: 1.5, ry: Math.PI * 0.62, dens: 2.1, cell: 1.25, rise: 1.5, col: "#A7A9AE", ground: "#6E7076", seed: 3 });
  const chuff = (f: number) => { /* the smoke rises faster the harder the engine works: way of the rising pattern (s), never backwards */ const t = f / 30; return 47 + t + 0.32 * Math.max(0, t - 0.4) ** 1.5; };
  return shown(scene, s.w.chars, s.site, (q) => { const L = view(q), f = at(q); return { ...L, act: () => { const r = rolled(f), v = speed(f); tn.position.z = z0 + r; e.roll(r); big.at(S.x + e.stack[0], S.y + e.stack[1] - 0.12, S.z + e.stack[2]); big.u.uT.value = chuff(f); big.u.uLean.value = 2.86 + 3.6 * sm(v / 3.4); smoke[1].at(S.x - 1.25, y0 - 0.12, S.z - 1.9); smoke[1].u.uLean.value = 0.375 + 0.9 * sm(v / 3.0); smoke[1].u.uDens.value = (1.3 / 0.5) * tr(f, [0, 1], [60, 0.85], [150, 0.4]); } }; }, { aim: s.w.aim, tick: s.tick, ground: s.ground }); };
export const buildT5 = rollingStation(view5);
