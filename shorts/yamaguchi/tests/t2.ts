// TEST 2 · the bomb sinks nose first between the clouds, silent and heavy; then one soft white light that only grows and stays.
import { cam } from "../lib/act"; import { buildFall, type Fall } from "../places/fall"; import { mixV, sm, tr } from "../lib/move"; import { swell } from "../lib/whitelight"; import type { Look } from "../lib/view";
export const N2 = 126;
export const view2 = (f: number, k: Fall): Look => { const t = f / (N2 - 1), e = 0.6 * t + 0.4 * sm(t); k.bomb.rotation.set(0.35 + 0.1 * t, 0, tr(f, [-30, -0.62], [60, -1.12], [126, -1.32]), "ZXY"); k.go(55 * (f / 30), -470 - 175 * (f / 30), 0); k.mist(-14 + 0.62 * f, 1); k.white(swell(f, 62, 104), 0.1, -0.8 + 0.5 * sm((f - 62) / 42));
  return { cam: cam(mixV([1.3, 1.7, 6.3], [1.9, 3.5, 5.3], e), mixV([0.05, -0.62, 0], [0.22, -0.95, 0], e), 51 + 3 * e, 0.05), aim: [2.4, [0, 0, 0]] }; };
export const buildT2 = buildFall(view2);
