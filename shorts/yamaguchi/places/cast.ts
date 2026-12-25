// DEV · THE CAST SHEETS (step 1): the four Tsutomus side by side, everybody in one line, the shapes alone, each one from three sides, six faces, both hands close up.
import * as THREE from "three";
import { D_SCALE, keyLight, setEnv, type Actor, type Cam, type Place, type PlaceBuilder } from "../lib/stage";
import * as C from "../lib/chars";
import { E, stand, type Expr, type Extras, type Hand, type Member, type Prop } from "../lib/chars";
import { SH_S, side } from "../lib/rig";
import { ALL, BABY, OFFICE, TRAIN, TSUTOMUS, WIFE, BOSS } from "../cast";
import { hdr } from "../../goddard/lib/assets";
import { mesh, std } from "../../goddard/lib/set";
import { local, type V3 } from "../../../kit/character/skeleton";

const LIGHT: V3 = [-0.5, 0.8, 0.75], SITE = { color: "#FFF8EC", ambient: "#FBFDFF" };
/** the resting face of each one on the sheets */
const REST: Record<string, Expr> = { Tsutomu: E.calm, Soot: E.dazed, Office: E.firm, Ninety: E.hopeful, Boss: E.sceptical, Wife: E.warm, Clerk: E.curious, Keeper: E.listen, Draftsman: E.neutral, Grandma: E.calm, Farmer: E.neutral, Schoolboy: E.curious };
/** what everybody holds and how he stands on the sheets */
export const own = (m: Member, x: number, turn: number, f: number, seed: number, o: { z?: number; ex?: Expr; over?: Extras; bare?: boolean } = {}): Actor => { const b = m.body, br = 0.008 * Math.sin(f / 9 + seed), at: [number, number] = [x, o.z ?? 0], sh = side(b, SH_S), hp = stand(m, { at, turn }).hips, props: Prop[] = [], P = (r: number, u: number, d: number): V3 => local(hp, turn, r, u, d), dir = (r: number, u: number, d: number): V3 => local([0, 0, 0], turn, r, u, d), n = m.name; let R: Hand | undefined, L: Hand | undefined, eR: V3 | undefined, eL: V3 | undefined, w: 1 | -1 = 1, lean: [number, number] | undefined;
  if (!o.bare) {
    if (n === "Tsutomu") { R = P(sh + 0.24, 0.02, 0.16); props.push({ t: "bag", hand: "R", yaw: turn - 0.55 }); }
    if (n === "Soot") { R = P(sh + 0.12, 0.0, 0.2); L = P(-sh - 0.16, 0.0, 0.38); w = -1; lean = [0.03, 0.05]; }
    if (n === "Office") { L = P(-0.36, 0.42 + br, 0.6); eL = [1.1, -0.5, -0.35]; }
    if (n === "Ninety") { R = P(0.32, 0.3 + br, 0.7); L = P(-sh - 0.16, 0.0, 0.42); eR = [1.35, -0.3, -0.15]; w = -1; lean = [0, 0.035]; }
    if (n === "Boss") { L = P(-0.64, 0.34 + br, 0.98); eL = [1.4, 0.0, -0.3]; props.push({ t: "ledger", hand: "L", yaw: turn + 0.12, tilt: 0.08 }); R = P(side(b, 0.12) + 0.14, 0.14, 0.12); eR = [1.4, 0.1, -0.35]; }
    if (n === "Clerk") { R = P(sh + 0.46, 0.2 + br, 0.4); props.push({ t: "tsquare", hand: "R", dir: dir(0.3, 1, -0.04), yaw: turn }); w = -1; }
    if (n === "Keeper") { L = P(-0.24, 0.44 + br, 0.78); eL = [1.4, 0.0, -0.3]; R = P(sh + 0.17, 0.06, 0.2); eR = [1.2, -0.3, -0.4]; props.push({ t: "abacus", hand: "L", yaw: turn + 0.04, tilt: 0.05 }); }
    if (n === "Draftsman") { R = P(0.42, 0.56 + br, 0.74); eR = [1.2, -0.3, -0.3]; props.push({ t: "cup", hand: "R", dir: 1 }); L = P(-side(b, 0.1) - 0.12, 0.1, 0.5); eL = [1.4, 0.0, -0.2]; w = -1; }
    if (n === "Grandma") { R = P(0.2, 0.34 + br, 0.66); eR = [1.2, -0.3, -0.2]; props.push({ t: "bundle", hand: "R", yaw: turn }); L = P(-sh - 0.36, 0.08, 0.3); lean = [0, 0.13]; }
    if (n === "Farmer") { L = P(-sh - 0.4, 0.02, 0.32); props.push({ t: "basket", hand: "L", yaw: turn }); R = P(sh + 0.1, 0.02, 0.2); w = -1; }
    if (n === "Schoolboy") { props.push({ t: "satchel", side: 1 }); R = P(0.2, 0.4 + br, 0.48); eR = [1.4, -0.35, -0.15]; L = P(-sh - 0.2, 0.1, 0.3); }
  }
  if (n === "Wife") { // the child lies across her front, its head at her left arm: one hand under the foot end, one under the back; nothing comes near its face
    R = P(0.24, 0.08 + br, 0.88); L = P(-0.3, 0.34 + br, 0.86); eR = [1.9, 0.0, -0.4]; eL = [1.7, -0.1, -0.35]; props.push({ t: "baby", look: BABY, body: P(0.31, 0.28 + br, 0.8), head: P(-0.21, 0.72 + br, 0.8), tilt: -0.5, ex: E.calm, turn: 0 }); }
  return { m, faceCam: false, pose: stand(m, { at, turn, weight: w, R, L, elbowR: eR, elbowL: eL, lean: lean && Math.abs(turn) < 0.2 ? lean : undefined }), over: { seed, ex: o.ex ?? REST[n] ?? E.calm, props, /* the bent elbow points at the lens from the side: the ball stays before the forearm */ ...(n === "Grandma" || n === "Schoolboy" ? { handFront: 0.4 } : n === "Wife" ? { handFront: 0.36 } : {}), ...o.over } }; };

export const studio = async (scene: THREE.Scene, gl: THREE.WebGLRenderer, wall = "#8FA3A6") => { const env = await hdr("brown_photostudio_01_1k"), floorM = std("#A39B8E", 0.92); setEnv(scene, gl, env, { intensity: 0.9 }); scene.background = new THREE.Color(wall); keyLight(scene, { dir: LIGHT, color: "#FFF3DE", intensity: 2.2, size: 9, mapSize: 4096 }).aim([0, 1, 0]); scene.add(new THREE.HemisphereLight("#EAF4FF", "#A08A70", 0.8)); mesh(new THREE.PlaneGeometry(40, 10), floorM, [0, 0, 2], scene, [-Math.PI / 2, 0, 0]); mesh(new THREE.PlaneGeometry(60, 20), std(wall, 0.95), [0, 8, -2.6], scene); const chars = new THREE.Group(); chars.scale.setScalar(D_SCALE); scene.add(chars); return chars; };
export const out = (chars: THREE.Object3D, cam: Cam, cast: Actor[]) => ({ cam, cast, light: LIGHT, chars, shadow: "#4A3428", shadowStrength: 0.5, site: SITE });
/** the frame that shows h metres around (x, y) from distance d */
const view = (x: number, y: number, h: number, d = 13): Cam => ({ pos: [x, y + 0.12, d], target: [x, y, 0], fov: (2 * Math.atan(h / 2 / d) * 180) / Math.PI });
/** width a member needs in a row (D): body, arms, things in his hands, head */
const half = (m: Member) => Math.max(side(m.body, 0.3) + 0.36, 0.6 * (m.look.head.w ?? 1) + (m.look.hat?.kind === "straw" ? 0.36 : 0)) + ({ Tsutomu: 0.42, Clerk: 0.5, Boss: 0.2, Draftsman: 0.24, Farmer: 0.36, Schoolboy: 0.2, Keeper: 0.16, Wife: 0.14 } as Record<string, number>)[m.name] || side(m.body, 0.3) + 0.42;
/** frame 0: these people in one line · 1: the shapes alone · 2: only the four big faces */
export const buildLine = (who: Member[], asp = 16 / 9, pad = 0.2): PlaceBuilder => async (scene, gl): Promise<Place> => { const chars = await studio(scene, gl), xs: number[] = []; let x = 0; who.forEach((m, i) => { if (i) x += half(who[i - 1]) + half(m) + pad - 0.3; xs.push(x); }); const mid = x / 2, wide = x + half(who[0]) + half(who[who.length - 1]) + 0.4; return { frame: (f) => out(chars, ((h) => view(0, h * 0.5 - 0.14, h))(Math.max(2.4, (wide * D_SCALE) / asp)), who.map((m, i) => own(m, xs[i] - mid, 0, f > 1 ? f : 0, i, { over: f === 1 ? { shape: true } : {} }))) }; };
/** the four Tsutomus: 0 = whole, 1 = the four faces big with the SAME expression, 2 = the same three expressions of all four, 3 = heads turned a little */
export const buildTsutomu = (asp: number): PlaceBuilder => async (scene, gl): Promise<Place> => { const chars = await studio(scene, gl), T = TSUTOMUS, t = C.TALL(T[0]) * D_SCALE; return { frame: (f) => { if (f === 0) return out(chars, view(-0.05, 1.03, 2.34), T.map((m, i) => own(m, (i - 1.5) * 2.02, 0, 0, i))); const gp = 1.62, h = (gp * 4 * D_SCALE) / asp; return out(chars, view(0, t - h * 0.5 + 0.06, h, 15), T.map((m, i) => own(m, (i - 1.5) * gp, f === 3 ? 0.5 : f === 4 ? -0.5 : 0, 0, i, { bare: true, ex: f === 2 ? E.moved : E.calm }))); } }; };
/** frame = member: front, three-quarter, side */
export const buildBody: PlaceBuilder = async (scene, gl): Promise<Place> => { const chars = await studio(scene, gl); return { frame: (f) => { const m = ALL[f % ALL.length], h = (C.TALL(m) + 0.5) * D_SCALE, gp = Math.max(1.8, 2 * half(m) + 0.1), k = Math.max(h, ((gp * 3 + 0.5) * D_SCALE * 9) / 16); return out(chars, view(0, h / 2 - 0.1, k), [own(m, -gp, 0, 0, 0), own(m, 0, 0.62, 0, 1), own(m, gp, Math.PI / 2, 0, 2)]); } }; };
export const X6: Record<string, Expr[]> = {
  Tsutomu: [E.calm, E.warm, E.curious, E.startled, E.uneasy, E.firm], Soot: [E.dazed, E.stunned, E.tired, E.worry, E.firm, E.down], Office: [E.firm, E.tell, E.uneasy, E.startled, E.tired, E.relief], Ninety: [E.hopeful, E.calm, E.moved, E.tell, E.warm, E.relief],
  Boss: [E.sceptical, E.startled, E.stunned, E.stern, E.think, E.worry], Wife: [E.worry, E.uneasy, E.warm, E.glad, E.moved, E.startled], Clerk: [E.curious, E.startled, E.listen, E.worry, E.think, E.warm], Keeper: [E.listen, E.worry, E.startled, E.warm, E.curious, E.sad], Draftsman: [E.neutral, E.sceptical, E.startled, E.listen, E.stern, E.warm],
  Grandma: [E.calm, E.warm, E.worry, E.listen, E.startled, E.relief], Farmer: [E.neutral, E.uneasy, E.startled, E.warm, E.tired, E.listen], Schoolboy: [E.curious, E.startled, E.warm, E.worry, E.listen, E.sad] };
/** frame = member: six faces, the head a little turned in some of them */
export const buildFaces: PlaceBuilder = async (scene, gl): Promise<Place> => { const chars = await studio(scene, gl); return { frame: (f) => { const m = ALL[f % ALL.length], gp = Math.max(1.75, 2.0 * side(m.body, 0.9) + 0.72 + (m.name === "Boss" ? 0.3 : m.name === "Draftsman" ? 0.14 : 0), m.look.hat?.kind === "straw" ? 1.95 : 0), t = C.TALL(m) * D_SCALE, h = ((gp * 6 + 0.1) * D_SCALE) / 3.2; return out(chars, view(0, t - h * 0.4, h, 16), X6[m.name].map((ex, i) => own(m, (i - 2.5) * gp, [0, 0.36, 0, -0.36, 0, 0][i], 4, i, { ex, bare: true }))); } }; };
/** frame = member: one big portrait */
export const buildPortrait: PlaceBuilder = async (scene, gl): Promise<Place> => { const chars = await studio(scene, gl); return { frame: (f) => { const m = ALL[f % ALL.length], t = C.TALL(m) * D_SCALE; return out(chars, view(0, t - 0.36, 0.92, 9), [own(m, 0, 0, 0, 0)]); } }; };
/** frame = member × 2: the right hand and the left hand in close-up */
export const buildHands: PlaceBuilder = async (scene, gl): Promise<Place> => { const chars = await studio(scene, gl); return { frame: (f) => { const m = ALL[Math.floor(f / 2) % ALL.length], a = own(m, 0, 0.25, 0, 0), h = (f % 2 ? a.pose.handL : a.pose.handR).map((v) => v * D_SCALE); return out(chars, { pos: [h[0] + 0.25, h[1] + 0.12, h[2] + 4], target: [h[0], h[1], h[2]], fov: 7.5 }, [a]); } }; };
void OFFICE; void TRAIN; void WIFE; void BOSS;
