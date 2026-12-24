// Colditz short · SCENE 2 (8.4-18.6 s): "The prison is Colditz, a German castle. It holds officers who keep escaping from other camps. They dig tunnels. They dress up as guards. They keep getting caught."
// 2a the castle in winter, two cold guards · 2b new officers with their suitcases, a guard counts their escapes on a board · 2c Jack's head comes out of the snow, right before the boots of the tall guard ·
// 2d a prisoner in a guard's coat beside the real guard, his moustache falls off · 2e at night at the great gate: Muscle in the light.
import * as THREE from "three";
import { GUARD_TALL, GUARD_TUBBY, JACK, JERKIN, MAJOR, MUSCLE, SAILOR, TUBBY } from "../cast";
import { std } from "../../goddard/lib/set";
import { model, place as put, sizeOf } from "../../goddard/lib/assets";
import { cam } from "../lib/act";
import { chalk, chalkBoard, falseTache, suitcase } from "../lib/bits";
import { E, type Member } from "../lib/chars";
import { bump, clamp, mix, ramp, tr } from "../lib/move";
import { act, glide } from "../lib/play";
import type { Film } from "../lib/scene";
import { walk } from "../lib/walk";
import { bankY } from "../places/castle";
import { HOLE, type YardFilm } from "../places/yard";
import { T } from "../timing";
import type { V3 } from "../../../kit/character/skeleton";
const C0 = cam([0.0, 1.24, 5.0], [0.0, 1.34, -1], 51), C1 = cam([0.04, 1.27, 4.72], [0.02, 1.4, -1], 51);
export const s2a: Film = { view: (f) => { const c = glide(ramp(f, T.s2a - 8, T.s2b + 8), C0, C1), t = f - T.s2a, rub = Math.sin(t / 2.4), up = ramp(t, 14, 30) * (1 - ramp(t, 60, 76)), bob = Math.sin(t / 3.2); // two freezing sentries: the tall one lifts his lantern on "Colditz", the round one hops from knee to knee and rubs his hands
  return { c, who: [
    act(c, f, { m: GUARD_TALL, x: -0.72, z: 0.1, y: bankY(-0.72, 0.1), g: 0.3, seed: 1, ex: t < 40 ? E.sleepy : { ...E.stern, gaze: [0.6, 0.1] }, up: -0.03 + 0.025 * Math.sin(t / 5), sd: 0.05 * up, look: 0.05 + 0.14 * ramp(t, 34, 46), tilt: -0.05 * up, R: { b: [0.55 + 0.06 * up, 0.86 + 0.36 * up, 0.36] }, L: { b: [0.3, 0.8 + 0.04 * Math.sin(t / 5), 0.44] }, props: [{ t: "lantern", hand: "R", swing: 0.2 * Math.sin(t / 6) }], over: { breath: 0.9 } }),
    act(c, f, { m: GUARD_TUBBY, x: 0.38, z: 0.3, y: bankY(0.38, 0.3), g: -0.2, seed: 2, ex: { ...E.worry, gaze: [-0.3, 0] }, up: -0.05 + 0.045 * Math.abs(bob), sd: 0.075 * bob, tilt: 0.05 * bob, R: { b: [0.21, 1.0 + 0.04 * rub, 0.92] }, L: { b: [0.21, 0.97 - 0.04 * rub, 0.92] }, over: { breath: 0.9 } })] }; } };
// ---- the yard ----
/** a prisoner in the coat and cap of a guard; before and after the moustache fell */
const FAKE_BARE: Member = { ...TUBBY, name: "FakeGuard", look: { ...TUBBY.look, hat: { ...GUARD_TUBBY.look.hat!, k: 0.62, y: -0.2, tilt: -0.1 } }, top: { ...GUARD_TUBBY.top }, sleeve: GUARD_TUBBY.sleeve, lower: GUARD_TUBBY.lower, shoes: GUARD_TUBBY.shoes, body: { ...TUBBY.body, torso: 1.06, arm: 0.95, leg: 0.7 }, crumple: 1.4 };
const B0 = cam([0.08, 2.05, 4.3], [0.06, 1.3, -1.6], 49), B1 = cam([0.04, 2.02, 4.0], [0.04, 1.31, -1.6], 49), H0 = cam([-0.28, 1.72, 4.45], [0.06, 0.62, -0.6], 47), H1 = cam([-0.2, 1.7, 4.15], [0.06, 0.64, -0.6], 47);
const D0 = cam([0.06, 1.43, 4.02], [0.05, 1.02, -0.6], 44), D1 = cam([0.03, 1.41, 3.8], [0.05, 1.04, -0.6], 44), N0 = cam([0.12, 1.5, 0.45], [-0.3, 1.18, -6], 50), N1 = cam([0.08, 1.48, 0.15], [-0.3, 1.2, -6], 50);
let board: ReturnType<typeof chalkBoard>, box: THREE.Object3D, boxH = 0.5, cases: THREE.Group[] = [], tache: THREE.Object3D, spade: THREE.Object3D, stock: THREE.Object3D[] = [], marks = -1;
const NAMES = ["MAJOR", "SAILOR", "JERKIN"], N = [9, 7, 5];
const writing = (n: number) => (x: CanvasRenderingContext2D, W: number, H: number) => { x.fillStyle = "#F4F3EA"; x.textAlign = "center"; x.font = "700 128px Oswald, sans-serif"; x.fillText("ESCAPED FROM", W / 2, 150); x.fillText("OTHER CAMPS", W / 2, 290); chalk(x, [[130, 335], [W - 130, 329]], 9); x.textAlign = "left"; NAMES.forEach((q, i) => { const y = 480 + i * 175; x.font = "700 108px Oswald, sans-serif"; x.fillStyle = "#F4F3EA"; x.fillText(q, 90, y); const cnt = N[i] + (i === 2 ? n : 0); for (let j = 0; j < cnt; j++) { const g = Math.floor(j / 5), k = j % 5, x0 = 560 + g * 270; if (k < 4) chalk(x, [[x0 + k * 46, y - 92], [x0 + k * 46 - 6, y + 4]], 13, "#FFE9A8"); else chalk(x, [[x0 - 26, y - 14], [x0 + 166, y - 78]], 13, "#FFE9A8"); } }); void H; };
export const yardWinter: YardFilm = { set: async (scene, k) => { board = chalkBoard(writing(0), 1.42, 1.02, 2.06, k.wood); board.g.position.set(0.42, 0, -2.35); const cr = await model("wooden_crate_02"), sh = await model("rusted_spade_01"); box = new THREE.Group(); box.add(cr.clone(true)); const z = sizeOf(box); box.scale.setScalar(0.5 / z.y); boxH = 0.5; put(scene, box, [-0.86, 0, -2.05], 0.12, box.scale.x); cases = [suitcase("#8A4B2C", "CAMP 4"), suitcase("#36506E", "CAMP 7", { band: "#2B2A33" }), suitcase("#6E7A46", "CAMP 9", { band: "#5A3A22" })]; tache = falseTache(0.3); spade = new THREE.Group(); spade.add(sh.clone(true)); scene.add(board.g, tache, ...cases); stock = [board.g, box]; void spade; void std; },
  view: (f) => { const two = f < T.s2c; stock.forEach((o) => { o.visible = two; }); cases.forEach((o) => { o.visible = two; }); tache.visible = false;
    if (two) { const t = f - T.s2b, c = glide(ramp(f, T.s2b - 8, T.s2c + 8), B0, B1), m = t < 52 ? 0 : 1; if (m !== marks) { board.redraw(writing(m)); marks = m; }
      const w = (m: Member, x: number, z: number, g: number, o: Partial<Parameters<typeof walk>[2]> = {}) => walk(c, t, { m, g, from: [x - 0.85 * Math.sin(g), z - 0.85 * Math.cos(g)], v: 0.9, stop: 30, ...o } as Parameters<typeof walk>[2]);
      const a = w(MAJOR, -0.4, -0.32, 0.12, { seed: 3, ex: t < 46 ? E.proud : E.wink, look: 0.04, L: { b: [0.16, 0.86, 0.5] } }), d = w(JERKIN, 0.42, -0.2, -0.12, { seed: 4, first: 1, ex: t < 58 ? { ...E.smug } : E.happy, R: { b: [0.2, 0.96 + 0.03 * Math.sin(t / 5), 0.5] } });
      ([[a, 0, "R"], [d, 1, "L"]] as const).forEach(([p, i, h]) => { const H = p[h]; cases[i].position.set(H[0], H[1] + 0.03, H[2] + 0.02); cases[i].rotation.set(0.05 * Math.sin(t / 4), h === "R" ? 0.35 : -0.35, 0.03 * Math.sin(t / 5 + i)); }); cases[2].visible = false;
      // the guard on his box draws one more line for the last one
      const go = ramp(t, 30, 44) * (1 - ramp(t, 58, 70)), wr = bump(t, 44, 56), H: V3 = [mix(-0.42, 0.42 - 0.71 + 0.61 + 0.02, 0), 0, 0]; void H; const chalkHand: V3 = [-0.33, 1.62 + 0.12 * (1 - wr) * go + 0.05 * Math.sin(t / 8) * (1 - go), -2.2];
      const g = act(c, f, { m: GUARD_TALL, x: -0.86, z: -2.05, y: boxH, g: 0.55, seed: 1, ex: t < 56 ? { ...E.stern, gaze: [0.5, 0] } : E.puzzled, look: 0.12, tilt: 0.04 * go, L: { m: chalkHand }, R: { b: [0.34, 0.72, 0.4] } });
      return { c, who: [g, a, d], put: [[-0.86, 0, -2.05, 0.8, 0.7], [0.42, 0, -2.6, 1.6, 0.7], ...[0, 1].map((i) => [cases[i].position.x, 0, cases[i].position.z, 0.5, 0.3] as [number, number, number, number, number])] }; }
    if (f < T.s2d) { const t = f - T.s2c, c = glide(ramp(f, T.s2c - 8, T.s2d + 8), H0, H1), up = tr(t, [0, -0.1], [5, 0.035], [9, 0.05], [15, 0]), see = ramp(t, 21, 27), [hx, , hz] = HOLE;
      const jack = act(c, f, { m: JACK, x: hx, z: hz - 0.02, y: -1.12 + up * 0.9, g: 0.05, seed: 2, ex: t < 21 ? { ...E.joy } : { ...E.oops, gaze: [-0.4, -0.7] }, look: tr(t, [0, 0.0], [12, 0.18], [20, 0.18], [27, -0.12]), tilt: 0.05 * see, R: { m: [hx - 0.4, 0.17 + Math.min(0, up), hz + 0.3] }, L: { m: [hx + 0.42, 0.17 + Math.min(0, up), hz + 0.28] }, eR: [1, 0.2, -0.5], eL: [1, 0.2, -0.5] });
      const g = act(c, f, { m: GUARD_TALL, x: -0.34, z: -0.62, g: 0.3, seed: 1, ex: { ...E.smug, gaze: [0.35, 0.8] }, fwd: 0.1 + 0.03 * see, look: 0.05, tilt: 0.06, R: { b: [0.42, 0.72, 0.42] }, L: { b: [0.1, 1.0 + 0.02 * Math.sin(t / 4), 0.5] } });
      return { c, who: [g, jack], hole: true }; }
    if (f < T.s2e) { const t = f - T.s2d, c = glide(ramp(f, T.s2d - 8, T.s2e + 8), D0, D1), drop = 21, q = ramp(t, 8, 15);
      const real = act(c, f, { m: GUARD_TUBBY, x: -0.44, z: -0.1, g: 0.55, seed: 2, ex: t < 14 ? { ...E.sleepy } : { ...E.doubt, gaze: [0.7, 0] }, look: 0.16 * q, fwd: 0.05 * q, tilt: -0.05 * q, R: { b: [0.2, 0.98, 0.86] }, L: { b: [0.3, 0.84, 0.84] } });
      const fake = act(c, f, { m: FAKE_BARE, x: 0.42, z: 0.02, g: -0.3, seed: 5, ex: t < drop ? { ...E.smug, gaze: [-0.7, 0] } : { ...E.oops, gaze: [-0.75, 0] }, up: 0.03 * bump(t, drop, drop + 8), look: -0.04, tilt: 0.04, R: { b: [0.24, 1.0, 0.86] }, L: { b: [mix(0.8, 0.42, ramp(t, drop + 1, drop + 11)), mix(-0.12, 0.92, ramp(t, drop + 1, drop + 11)), mix(0.26, 0.72, ramp(t, drop + 1, drop + 11))] } });
      // the moustache sits on the face, tilts, falls like a leaf
      const h = fake.head, dx = c.pos[0] - h[0], dy = c.pos[1] - h[1], dz = c.pos[2] - h[2], dl = Math.hypot(dx, dy, dz), n: V3 = [dx / dl, dy / dl, dz / dl], u = Math.max(0, t - drop), base: V3 = [h[0] + n[0] * 0.3, h[1] - 0.085 + n[1] * 0.3, h[2] + n[2] * 0.3], tip = ramp(t, 13, drop), fall = 0.012 * u + 0.0014 * u * u; tache.visible = true; tache.position.set(base[0] + 0.09 * Math.sin(u / 3.2) * clamp(u / 5), Math.max(0.05, base[1] - 0.02 * tip - fall), base[2] + 0.02 * u * 0.4); tache.rotation.set(0, Math.atan2(dx, dz), 0.55 * tip + (u ? 0.5 * Math.sin(u / 2.6) : 0) + 0.03 * Math.sin(t * 1.7) * tip);
      return { c, who: [real, fake] }; }
    const t = f - T.s2e, c = glide(ramp(f, T.s2e - 8, T.s3a + 8), N0, N1), on = tr(t, [0, 0], [6, 1], [8, 0.8], [11, 1]), hit = ramp(t, 8, 13), sh = 0.012 * Math.sin(t * 1.6) * hit;
    const m = act(c, f, { m: MUSCLE, x: 0.3, z: -5.35, sd: 0.5 * sh, g: mix(-2.6, -0.1, 1), seed: 5, ex: t < 8 ? { ...E.focus } : { ...E.oops }, up: -0.05 + 0.05 * bump(t, 8, 16), look: 0, tilt: 0.05 * hit, R: { b: [0.62, mix(0.6, 1.14, hit) - 0.12 * ramp(t, 20, 40), 0.42] }, L: { b: [0.62, mix(0.6, 1.14, hit) - 0.12 * ramp(t, 24, 44), 0.42] } });
    const g = act(c, f, { m: GUARD_TALL, x: -0.62, z: -3.05, g: 0.75, seed: 1, ex: { ...E.smug }, up: 0.025 * Math.sin(t / 4.5), sd: 0.03 * Math.sin(t / 9), look: 0.05 + 0.09 * Math.sin(t / 5) * ramp(t, 14, 22), tilt: 0.04 * Math.sin(t / 5), R: { b: [0.3, 0.7 + 0.05 * Math.sin(t / 4.5), 0.35] }, L: { b: [0.5, 1.02 + 0.07 * ramp(t, 6, 20), 0.55] }, props: [{ t: "lantern", hand: "L", swing: 0.16 * Math.sin(t / 5) }] });
    return { c, who: [g, m], night: { at: [0.3, 0.95, -5.6], k: 900 * on }, lamp: [g.L[0], g.L[1] - 0.12, g.L[2] + 0.12] }; } };
