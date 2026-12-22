// DEV · THE CAST SHEETS: all characters side by side, head to toe, on a ship's deck-like studio floor (compositions "CastA".."CastD").
import * as THREE from "three";
import { D_SCALE, keyLight, setEnv, type Actor, type Place, type PlaceBuilder } from "../lib/stage";
import * as C from "../lib/chars";
import { E, stance, type Expr, type Extras, type Member } from "../lib/chars";
import { hdr, pbr } from "../../goddard/lib/assets";
import { mesh, std } from "../../goddard/lib/set";
import { local, type V3 } from "../../../kit/character/skeleton";
import { HOLD } from "../lib/baby";

type Item = { m: Member; ex: Expr; over?: Extras; arms?: "rest" | "baby" | "hips" | "wave" | "belly" | "salute" };
export const SHEETS: Record<string, Item[]> = {
  A: [{ m: C.VIOLET, ex: E.warm }, { m: C.VIOLET_COAT, ex: E.tender, over: { vest: true }, arms: "baby" }, { m: C.VIOLET_NURSE, ex: E.firm }, { m: C.VIOLET_OLD, ex: E.warm, arms: "belly" }],
  B: [{ m: C.OFFICER, ex: E.firm }, { m: C.MOTHER, ex: E.sob, over: { tears: 1 } }, { m: C.DOCTOR, ex: E.ponder, arms: "belly" }, { m: C.CAPTAIN, ex: E.stern }],
  C: [{ m: C.GENT, ex: E.proud, arms: "belly" }, { m: C.LADY, ex: E.warm }, { m: C.LAD, ex: E.happy, arms: "wave" }, { m: C.GRANNY, ex: E.worry }, { m: C.BOWLER, ex: E.stern }, { m: C.BOY, ex: E.happy }, { m: C.GIRL, ex: E.shock }],
  D: [{ m: C.SEAMAN, ex: E.firm }, { m: C.BOSUN, ex: E.warm }, { m: C.STEWARD, ex: E.proud }, { m: C.STOKER, ex: E.shock }, { m: C.RATING, ex: E.warm, arms: "salute" }],
};
const pose = (it: Item, x: number, floor: number, f: number, seed: number): Actor => { const t = 0, k = it.m.size ?? 1, at: [number, number] = [x, 0], p = (r: number, u: number, d: number): V3 => local([x, floor + 1.21, 0], t, r, u, d), b = 0.01 * Math.sin(f / 9 + seed);
  const wd = 0.4 * (it.m.width ?? 1) + 0.2 + (it.m.fit.lower.t === "skirt" || it.m.fit.tail ? 0.1 : 0); let hR = p(wd, -0.1 + b, 0.16), hL = p(-wd, -0.1 + b, 0.16), over: Extras = { seed, ex: it.ex, ...it.over };
  if (it.arms === "belly") { hR = p(0.2, 0.4 + b, 0.56); hL = p(-0.2, 0.4 - b, 0.56); } if (it.arms === "wave") hR = p(0.86, 1.18, 0.22); if (it.arms === "salute") hR = p(0.62, 1.42, 0.28);
  if (it.arms === "baby") { const q: V3 = p(-0.02, 0.6, 0.62), tl = 0.16, c = Math.cos(tl), s = Math.sin(tl), on = ([u, v]: [number, number]): V3 => [q[0] + u * c - v * s, q[1] + u * s + v * c, q[2] - 0.02]; over = { ...over, baby: { at: q, tilt: tl, mood: "sleep" } }; hR = on(HOLD.feet); hL = on(HOLD.head); }
  void k; return { m: it.m, faceCam: false, pose: stance({ at, turn: t, floor, weight: seed % 2 ? 1 : -1, handR: [0, 0, 0], handL: [0, 0, 0], handRAt: hR, handLAt: hL, face: C.BLANK, head: { turn: 0, tilt: 0 } }), over }; };
export const buildLineup = (key: string, gap = 1.95): PlaceBuilder => async (scene, gl): Promise<Place> => { const [floorM, env] = await Promise.all([pbr("weathered_planks", { rep: 2.4, w: 30, h: 10, tint: "#FFE6C4" }), hdr("brown_photostudio_01_1k")]); setEnv(scene, gl, env, { intensity: 0.9 }); scene.background = new THREE.Color("#A9C7D6"); const KL = keyLight(scene, { dir: [-0.45, 0.8, 0.7], color: "#FFF3DE", intensity: 2.2, size: 8, mapSize: 4096 }); KL.aim([0, 1, 0]); scene.add(new THREE.HemisphereLight("#EAF4FF", "#A08A70", 0.8));
  mesh(new THREE.PlaneGeometry(40, 10), floorM, [0, 0, 2], scene, [-Math.PI / 2, 0, 0]); mesh(new THREE.PlaneGeometry(60, 20), std("#B8D3DF", 0.9), [0, 8, -2.6], scene); const chars = new THREE.Group(); chars.scale.setScalar(D_SCALE); scene.add(chars); const S = SHEETS[key], n = S.length, W = (n * gap) * D_SCALE;
  return { frame: (f) => ({ cam: { pos: [0, 1.12, 9.2], target: [0, 1.0, 0], fov: (2 * Math.atan(Math.max(1.17, (W / 2 + 0.12) / (16 / 9)) / 9.2) * 180) / Math.PI }, cast: S.map((it, i) => pose(it, (i - (n - 1) / 2) * gap, 0, f, i)), light: [-0.45, 0.8, 0.7], chars, shadow: "#4A3428", site: { color: "#FFF8EC", ambient: "#FBFDFF" } }) }; };
/** faces in close-up: one row of six, frame = page */
export const buildFaces: PlaceBuilder = async (scene, gl): Promise<Place> => { setEnv(scene, gl, await hdr("brown_photostudio_01_1k")); scene.background = new THREE.Color("#A9C7D6"); const chars = new THREE.Group(); chars.scale.setScalar(D_SCALE); scene.add(chars);
  const V = C.VIOLET, N = C.VIOLET_NURSE, K = C.VIOLET_COAT, O = C.VIOLET_OLD, P: [Member, Expr, Extras?][][] = [[[V, E.calm], [V, E.warm], [V, E.shock], [V, E.scared]], [[K, E.tender], [K, E.worry, { breath: 1 }], [N, E.dare], [N, E.scream]], [[N, E.pain], [N, E.sad, { tears: 0.7 }], [O, E.warm], [O, E.happy]], [[C.OFFICER, E.order], [C.MOTHER, E.sob, { tears: 1 }], [C.DOCTOR, E.shock], [C.CAPTAIN, E.shock]], ...Array.from({ length: 3 }, (_, i) => C.ALL.slice(8 + i * 4, 12 + i * 4).map((m) => [m, E.shock] as [Member, Expr]))];
  return { frame: (f) => ({ cam: { pos: [0, 2.75 * D_SCALE, 7], target: [0, 2.75 * D_SCALE, 0], fov: 18.5 }, cast: P[f % P.length].map(([m, ex, o], i): Actor => { const x = (i - 1.5) * 1.95, y = -((m.size ?? 1) - 1) * 2.7; return { m, faceCam: false, over: { ex, seed: i, ...o }, pose: stance({ at: [x, 0], turn: 0, floor: y, handR: [0.72, 0.0, 0.3], handL: [-0.72, 0.0, 0.3], face: C.BLANK, head: { turn: 0, tilt: 0 } }) }; }), light: [-0.45, 0.8, 0.7], chars, site: { color: "#FFF8EC", ambient: "#FBFDFF" } }) }; };
