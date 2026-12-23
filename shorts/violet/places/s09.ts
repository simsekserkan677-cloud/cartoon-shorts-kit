// Violet short · SCENE 9 (844–985): the rescue ship in the morning. The mother takes her child out of Violet's arms and runs.
import * as THREE from "three";
import type { PlaceBuilder } from "../lib/stage";
import { half, liner } from "../lib/liner";
import * as C from "../lib/chars";
import { babyAt, E, headAt, mix, mixV, ramp, type Who } from "../lib/acting";
import { HOLD } from "../lib/baby";
import { fontsReady, model, place as put } from "../../goddard/lib/assets";
import { dayWorld } from "../lib/world";
import { film, pan, rel, type Cut, type Hull } from "../lib/film";
import { faceShot, fit, headBalls } from "../lib/shot";
import { berg, iceBits } from "../lib/ice";
import { Bag } from "../../mitchell/lib/bag";
import { std } from "../../goddard/lib/set";
import { bench, deckChair, lifebuoy, ropeCoil } from "../lib/dress";
import { funnels } from "./ships";
import type { V3 } from "../../../kit/character/skeleton";
type G2 = [[number, number], [number, number]];
export const buildS09: PlaceBuilder = async (scene, gl) => { const w = await dayWorld(scene, gl, { sky: "wasteland_clouds_puresky", turn: 2.4, sun: [-0.66, 0.46, -0.44], sunCol: "#FFD9A8", sunK: 3.2, sea: { k: 0.16, clear: 6 } }); await fontsReady(); const s = liner("olympic", { name: "CARPATHIA" }), ICE = await berg(w.ice, 1.0), bits = await iceBits(w.ice, { n: 80, rx: 140, rz: 90, seed: 3 }), sm = funnels(w, s, { wind: 6 }), D = 18.5, kit = new THREE.Group(); scene.add(s.g, ICE, bits.g, kit); ICE.position.set(-34, 0, 360); bits.g.position.set(-10, 0, 300);
  for (const x of [2.6, 7.4, 12.2, 17]) { const l = lifebuoy("CARPATHIA"); l.position.set(x, D + 0.62, half(x, 13.1) - 0.29); l.rotation.y = Math.PI; kit.add(l); } for (const [x, z, a, c] of [[13.6, 12.5, -2.0, "#7C2B34"], [15.2, 12.5, -2.0, "#2F4F7C"], [16.8, 12.5, -2.0, "#5B6B3A"]] as const) { const q = deckChair(c); q.position.set(x, D, z); q.rotation.y = a; kit.add(q); } const bn = bench(1.9); bn.position.set(12.4, D, 5.4); kit.add(bn); const rc = ropeCoil(); rc.position.set(4.7, D, 12.95); kit.add(rc); put(kit, await model("wooden_crate_01"), [18.4, D, 6.6], 0.4, 0.8);
  const AZ = Math.PI + 0.2, V0 = { x: 8.6, z: 11.5 }, CAM: V3 = [V0.x + 3.6 * Math.sin(AZ), D + 1.4, V0.z + 3.6 * Math.cos(AZ)], GRAB = 884, OUT = 885, GV: G2 = [[-0.47, -0.05], [-0.18, -0.25]], GM: G2 = [[0.2, -0.37], [0.5, -0.2]];
  const v0: Who = { m: C.VIOLET_COAT, ...V0, y: D, turn: Math.PI + 0.5, bodyCam: 0.55, seed: 1 }, held = (f: number): Who => ({ ...v0, ex: { ...E.worry, gaze: [0, 0.7] }, baby: { mood: "sleep" } });
  const mx = (f: number) => mix(0.9, 0.74, ramp(f, 844, 872)) + 0.12 * ramp(f, 896, 914), mo = (f: number): Who => ({ m: C.MOTHER, ...rel(V0, AZ, mx(f), mix(0.4, 0.06, ramp(f, 844, 872))), y: D, turn: Math.PI - 0.35, bodyCam: 0.8, seed: 3, ex: E.sob, over: { tears: 1, elbow: { L: [0.05, -0.06, 0] } }, lean: 0.04 });
  const B = (f: number) => babyAt(held(f), f, CAM), gm = (k: number): G2 => [0, 1].map((i) => [0, 1].map((j) => mix(GM[i][j], (i ? HOLD.head : HOLD.feet)[j], k) - (i ? 0 : [0, 0.09][j] * Math.sin(Math.PI * k)))) as G2;
  const v = (f: number): Who => { const b = B(f); if (f < OUT) return { ...held(f), ex: f < 872 ? held(f).ex : E.shock, baby: { mood: f < 876 ? "sleep" : "cry", grip: f < 878 ? undefined : GV } }; const k = ramp(f, OUT, OUT + 16), p = rel(V0, AZ, 0.02, -0.5), q = rel(V0, AZ, 0.4, -0.44), o1 = rel(V0, AZ, -0.22, -0.3), o2 = rel(V0, AZ, 0.08, -0.32); return { ...v0, ex: E.shock, handR: mixV([o1.x, b[1] - 0.06, o1.z], [p.x, D + 1.0, p.z], k), handL: mixV([o2.x, b[1] - 0.1, o2.z], [q.x, D + 1.12, q.z], k), lean: 0.08 * k }; };
  // her sleeves come out from under the long hair: the upper arm hangs down to the elbow, the forearm goes on to the hand
  const EL = (k: number): { L: V3; R: V3 } => ({ L: [0.12 + 0.13 * k, -0.13 - 0.14 * k, -0.08 - 0.03 * k], R: [0.06 * k, -0.12 * k, 0] });
  const m = (f: number): Who => { const p = mo(f), b = B(f); if (f < OUT) { const k = ramp(f, 862, 882), a = rel(V0, AZ, 0.3, -0.33), c = rel(V0, AZ, 0.42, -0.3), r0 = rel(p, AZ, -0.36, -0.2), l0 = rel(p, AZ, -0.1, -0.36); return { ...p, over: { ...p.over, elbow: EL(k) }, handR: mixV([r0.x, D + 1.02, r0.z], [a.x, b[1] - 0.08, a.z], k), handL: mixV([l0.x, D + 0.92, l0.z], [c.x, b[1] - 0.02, c.z], k) }; } const k = ramp(f, OUT, OUT + 14); return { ...p, over: { ...p.over, elbow: EL(1 - k), handFront: 0.13 + 0.12 * (1 - k) }, baby: { mood: "cry", out: b, in: k, grip: gm(k), front: true } }; };
  const two = (f: number) => [held(860), mo(f)].flatMap((q) => headBalls(headAt(q, CAM), q.m));
  // she runs along the deck towards the lens, Violet stays behind with empty arms
  const RX = (f: number) => mix(7.4, 1.6, (f - 916) / 46), run = (f: number): Who => ({ m: C.MOTHER, x: RX(f), z: 11.0, y: D, turn: -Math.PI / 2, bodyCam: 0.2, seed: 2, ex: E.sob, over: { tears: 1.4 }, run: 17, lean: 0.03, baby: { mood: "cry", front: true } }), left: Who = { ...v0, x: 10.2, z: 11.62, turn: -1.4, ex: E.sad, arms: "wide" }, hr = (f: number) => headAt({ ...run(916), x: RX(f), run: undefined }, [RX(f) - 3, D + 1.4, 11]);
  const last: Who = { ...v0, x: 8.6, z: 10.6, turn: -1.9, ex: E.sad, arms: "pray", over: { tears: 0 } }, hl = headAt(last, [5, D + 1.4, 9.4]);
  // in front of their feet: a coil of rope and the blankets handed out to the people from the boats
  const fore = new THREE.Group(); scene.add(fore); { const c = ropeCoil(0.3, 4), p = rel(V0, AZ, -0.42, -1.0), q = rel(V0, AZ, 0.62, -1.12), b = new Bag(); c.position.set(p.x, D, p.z); ["#2F4F7C", "#D9D0B4", "#5B6B3A", "#8A3440"].forEach((k, i) => b.box(0.46 - 0.02 * i, 0.075, 0.34 - 0.015 * i, std(k, 0.98), [0.012 * (i % 2 ? 1 : -1), 0.04 + i * 0.077, 0], [0, 0.07 * (i % 2 ? 1 : -1), 0], 0.034)); const g = b.build("blankets"); g.position.set(q.x, D, q.z); g.rotation.y = AZ + 0.35; fore.add(c, g); }
  const all = [s.g, ICE, bits.g, kit], two2 = [...all, fore], HULL: Hull[] = [[0, 0, 0, 130, 13.6, 0.1]], go = (f: number) => { sm.forEach((q) => q.update(f)); bits.update(f, w.sea.k); }, SUN: [number, V3] = [8, [7, D + 1, 11]];
  const cuts: Cut[] = [{ f: 844, on: two2, hulls: HULL, sun: SUN, cam: pan(fit(two(850), { az: AZ + 0.1, el: 0.06, fov: 50, box: [0.06, 0.2, 0.88, 0.54] }), fit(two(880), { az: AZ, el: 0.06, fov: 48, box: [0.07, 0.18, 0.88, 0.52] })), who: (f) => [v(f), m(f)], run: go },
    { f: 882, on: two2, hulls: HULL, sun: SUN, cam: pan(fit(two(884), { az: AZ - 0.14, el: 0.08, fov: 46, box: [0.07, 0.18, 0.88, 0.52] }), fit(two(912), { az: AZ - 0.04, el: 0.06, fov: 48, box: [0.07, 0.19, 0.88, 0.52] })), who: (f) => [v(f), m(f)], run: go },
    { f: 916, on: all, hulls: HULL, sun: [9, [6, D + 1, 11]], k: 0, cam: (u, f) => faceShot(hr(f), { az: -Math.PI / 2 + 0.2 - 0.06 * u, el: 0.05, ry: 0.096 + 0.008 * u, fx: 0.38, fy: 0.36, fov: 52 }), who: (f) => [run(f), left], run: go },
    { f: 962, on: all, hulls: HULL, sun: SUN, cam: pan(faceShot(hl, { az: -1.98, el: 0.03, ry: 0.115, fx: 0.42, fy: 0.36, fov: 46 }), faceShot(hl, { az: -1.9, el: 0.02, ry: 0.13, fx: 0.42, fy: 0.36, fov: 44 })), who: () => [last], run: go }];
  return film(w, all, cuts, 986); };
