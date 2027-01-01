// Juliane short · CAST SHEETS: everybody in rows at true height, the shapes alone, three sides, six faces.
import * as THREE from "three";
import { D_SCALE, keyLight, setEnv, type Actor, type Cam, type Place, type PlaceBuilder } from "../lib/stage";
import * as C from "../lib/chars";
import { E, stand, type Expr, type Extras, type Hand, type Member, type Prop } from "../lib/chars";
import { SH_S, side } from "../lib/rig";
import { EVERYBODY } from "../cast";
import { hdr } from "../../goddard/lib/assets";
import { mesh, std } from "../../goddard/lib/set";
import { local, type V3 } from "../../../kit/character/skeleton";
const LIGHT: V3 = [-0.5, 0.8, 0.75], SITE = { color: "#FFF8EC", ambient: "#FBFDFF" };
/** the first one is the resting face */
export const X6: Record<string, Expr[]> = { Juliane: [E.warm, E.calm, E.startled, E.glad, E.uneasy, E.curious], Jungle: [E.firm, E.dazed, E.sad, E.tired, E.worry, E.relief], Mother: [E.warm, E.calm, E.worry, E.glad, E.startled, E.moved], Father: [E.warm, E.calm, E.tell, E.think, E.firm, E.moved], Boss: [E.calm, E.startled, E.warm, E.worry, E.curious, E.glad], Young: [E.glad, E.startled, E.curious, E.worry, E.warm, E.moved], Third: [E.neutral, E.startled, E.warm, E.think, E.worry, E.relief] };
/** how everybody stands on the sheets */
export const own = (m: Member, x: number, turn: number, f: number, seed: number, o: { z?: number; ex?: Expr; over?: Extras; bare?: boolean } = {}): Actor => { const b = m.body, br = 0.008 * Math.sin(f / 9 + seed), at: [number, number] = [x, o.z ?? 0], sh = side(b, SH_S), hp = stand(m, { at, turn }).hips, props: Prop[] = [], P = (r: number, u: number, d: number): V3 => local(hp, turn, r, u, d), n = m.name; let R: Hand | undefined, L: Hand | undefined, eR: V3 | undefined, eL: V3 | undefined, w: 1 | -1 = 1, lean: [number, number] | undefined; const hipR = () => { R = P(side(b, 0.12) + 0.2, 0.16, 0.14); eR = [1.4, 0.1, -0.35]; }, hipL = () => { L = P(-side(b, 0.12) - 0.2, 0.16, 0.14); eL = [1.4, 0.1, -0.35]; }, t = b.torso, a = b.arm;
  if (!o.bare) {
    if (n === "Juliane") { R = P(sh + 0.26, 0.1, 0.24); w = -1; L = P(-sh - 0.46, 0.34 + br, 0.34); eL = [1.3, -0.6, -0.2]; }
    if (n === "Jungle") { L = P(-sh - 0.12, 0.34 + br, 0.6); eL = [1.5, -0.5, -0.3]; R = P(sh + 0.24, 0.02, 0.16); w = -1; lean = [0.02, 0.03]; }
    if (n === "Mother") { L = P(-sh - 0.42, 0.42 + br, 0.36); eL = [1.3, -0.7, -0.2]; R = P(sh + 0.2, 0.06, 0.2); }
    if (n === "Father") { R = P(sh + 0.46, 0.66 * t + br, 0.34); eR = [1.2, -0.9, -0.1]; L = P(-sh - 0.2, 0.06, 0.2); }
    if (n === "Boss") { hipR(); hipL(); }
    if (n === "Young") { L = P(-sh - 0.52 * a, 0.8 * t + br, 0.14); eL = [1.2, -0.9, 0]; w = -1; lean = [-0.02, 0.0]; }
    if (n === "Third") { R = P(sh + 0.2, 0.04, 0.24); L = P(-sh - 0.22, 0.02, 0.26); w = -1; }
  }
  return { m, faceCam: false, pose: stand(m, { at, turn, weight: w, R, L, elbowR: eR, elbowL: eL, lean: lean && Math.abs(turn) < 0.2 ? lean : undefined }), over: { seed, ex: o.ex ?? X6[n][0], props, ...o.over } }; };
export const studio = async (scene: THREE.Scene, gl: THREE.WebGLRenderer, wall = "#A9C2C4") => { const env = await hdr("brown_photostudio_01_1k"), floorM = std("#B3A48E", 0.92); setEnv(scene, gl, env, { intensity: 0.9 }); scene.background = new THREE.Color(wall); keyLight(scene, { dir: LIGHT, color: "#FFF3DE", intensity: 2.2, size: 9, mapSize: 4096 }).aim([0, 1, 0]); scene.add(new THREE.HemisphereLight("#EAF4FF", "#A08A70", 0.8)); mesh(new THREE.PlaneGeometry(40, 10), floorM, [0, 0, 2], scene, [-Math.PI / 2, 0, 0]); mesh(new THREE.PlaneGeometry(60, 20), std(wall, 0.95), [0, 8, -2.6], scene); const chars = new THREE.Group(); chars.scale.setScalar(D_SCALE); scene.add(chars); return chars; };
export const out = (chars: THREE.Object3D, cam: Cam, cast: Actor[]) => ({ cam, cast, light: LIGHT, chars, shadow: "#4A3428", shadowStrength: 0.5, site: SITE });
const view = (x: number, y: number, h: number, d = 13): Cam => ({ pos: [x, y + 0.12, d], target: [x, y, 0], fov: (2 * Math.atan(h / 2 / d) * 180) / Math.PI });
/** room for each person (m, half width) from left to right */
const ORDER = [0, 1, 2, 3, 4, 5, 6], HALF = [0.76, 0.6, 0.6, 0.72, 0.78, 0.66, 0.74];
/** frame 0 = all in one row at one scale, 1 = only their shapes */
export const line: PlaceBuilder = async (scene, gl): Promise<Place> => { const chars = await studio(scene, gl), x: number[] = []; let s = 0; for (const h of HALF) { x.push((s + h) / 0.5); s += 2 * h; } return { frame: (f) => out(chars, view(0, 1.06, 2.62 * (s / 8.6) * 1.18, 16), ORDER.map((m, i) => own(EVERYBODY[m], x[i] - s, 0, 0, i, { over: f % 2 ? { shape: true } : {} }))) }; };
/** frame = person: front, three quarters, side, back */
export const body: PlaceBuilder = async (scene, gl): Promise<Place> => { const chars = await studio(scene, gl); return { frame: (f) => { const m = EVERYBODY[f % EVERYBODY.length]; return out(chars, view(0, 1.02, 2.5), [0, 0.62, Math.PI / 2, Math.PI].map((t, i) => own(m, (i - 1.5) * 1.95, t, 0, i))); } }; };
/** frame = person: six faces */
export const faces: PlaceBuilder = async (scene, gl): Promise<Place> => { const chars = await studio(scene, gl); return { frame: (f) => { const m = EVERYBODY[f % EVERYBODY.length], gp = 2.15, t = C.TALL(m) * D_SCALE, h = ((gp * 6 + 0.1) * D_SCALE) / 4; return out(chars, view(0, t - h * 0.46, h, 16), X6[m.name].map((ex, i) => own(m, (i - 2.5) * gp, [0, 0.36, 0, -0.36, 0, 0][i], 4, i, { ex, bare: true }))); } }; };
