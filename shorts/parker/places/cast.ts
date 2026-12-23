// DEV · THE CAST SHEETS (step 1): all side by side, the shapes alone, each one from the front and the side, faces, hands in close-up.
import * as THREE from "three";
import { D_SCALE, keyLight, setEnv, type Actor, type Cam, type Place, type PlaceBuilder } from "../lib/stage";
import * as C from "../lib/chars";
import { E, stand, type Expr, type Extras, type Hand, type Member, type Prop } from "../lib/chars";
import { SH_S, side } from "../lib/rig";
import { hdr, pbr } from "../../goddard/lib/assets";
import { mesh, std } from "../../goddard/lib/set";
import { local, type V3 } from "../../../kit/character/skeleton";

const LIGHT: V3 = [-0.45, 0.8, 0.7], SITE = { color: "#FFF8EC", ambient: "#FBFDFF" };
/** the pose of the sheets: what everybody holds and how */
export const own = (m: Member, x: number, turn: number, f: number, seed: number, o: { z?: number; floor?: number; ex?: Expr; over?: Extras; bare?: boolean } = {}): Actor => { const b = m.body, T = b.torso, br = 0.008 * Math.sin(f / 9 + seed), at: [number, number] = [x, o.z ?? 0], fl = o.floor ?? 0, sh = side(b, SH_S), base = stand(m, { at, turn, floor: fl }), hp = base.hips, props: Prop[] = [], P = (r: number, u: number, d: number): V3 => local(hp, turn, r, u, d); let R: Hand | undefined, L: Hand | undefined, eR: V3 | undefined, eL: V3 | undefined, ex: Expr = E.calm, w: 1 | -1 = 1; const n = m.name;
  if (!o.bare) {
    if (n === "Parker") { const h = P(sh + 0.42, 0.42, 0.2); R = h; props.push({ t: "cane", hand: "R", tip: [h[0], fl + 0.01, h[2]] }); L = P(-0.2, 0.62 + br, 0.42); eL = [1, -0.1, 0.0]; ex = E.sly; w = -1; }
    if (n === "ParkerCoat") { ex = E.wink; }
    if (n === "Buyer") { const h = P(-side(b, 0.3) - 0.46, 0.12, 0.06); L = h; props.push({ t: "suitcase", hand: "L", turn }); R = P(0.3, 0.42 + br, 0.86); ex = E.hope; }
    if (n === "Lanky") { props.push({ t: "purse", hand: "R" }); R = P(0.3, 0.5 + br, 0.4); ex = E.warm; }
    if (n === "Dame") { L = P(-0.24, 0.38, 0.92); props.push({ t: "dog", at: P(-0.4, 0.6 + br * 0.5, 0.88), mood: "calm" }); ex = E.proud; }
    if (n === "Worker") { props.push({ t: "hammer", hand: "R", dir: [-0.3, 1, 0.15] }); R = P(sh + 0.32, 0.36, 0.35); L = P(-side(b, 0.3) - 0.12, 0.2, 0.12); eL = [1.2, 0.1, -0.5]; ex = E.warm; }
    if (n === "CopTall") { props.push({ t: "stick", hand: "R", dir: [-0.12, -1, 0.1] }); ex = E.calm; }
    if (n === "CopShort") { props.push({ t: "whistle", hand: "R" }); R = P(0.36, 0.56 + br, 0.92); ex = E.stern; }
    if (n === "Sheriff" || n === "SheriffBare") { R = P(side(b, 0.36) + 0.1, 0.36 * T, 0.2); L = P(-side(b, 0.36) - 0.1, 0.36 * T, 0.2); eR = [1.3, 0.1, -0.3]; eL = [1.3, 0.1, -0.3]; ex = E.stern; }
    if (n === "Guard") { props.push({ t: "keys", hand: "R" }); R = P(sh + 0.3, 0.5, 0.36); ex = E.worry; }
    if (n === "Market") ex = E.warm; if (n === "Fruitman") { ex = E.happy; } if (n === "Girl") ex = E.dreamy; if (n === "Newsboy") ex = E.happy; if (n === "Professor") ex = E.doubt; if (n === "Butcher") ex = E.proud; if (n === "GuardOld") ex = E.stern; if (n === "Teacher") ex = E.warm;
  }
  return { m, faceCam: false, pose: stand(m, { at, turn, floor: fl, weight: w, R, L, elbowR: eR, elbowL: eL }), over: { seed, ex: o.ex ?? ex, props, ...o.over } }; };

const studio = async (scene: THREE.Scene, gl: THREE.WebGLRenderer, wall = "#B9D2DE") => { const [floorM, env] = await Promise.all([pbr("weathered_planks", { rep: 2.4, w: 30, h: 10, tint: "#FFE6C4" }), hdr("brown_photostudio_01_1k")]); setEnv(scene, gl, env, { intensity: 0.9 }); scene.background = new THREE.Color(wall); keyLight(scene, { dir: LIGHT, color: "#FFF3DE", intensity: 2.2, size: 8, mapSize: 4096 }).aim([0, 1, 0]); scene.add(new THREE.HemisphereLight("#EAF4FF", "#A08A70", 0.8)); mesh(new THREE.PlaneGeometry(40, 10), floorM, [0, 0, 2], scene, [-Math.PI / 2, 0, 0]); mesh(new THREE.PlaneGeometry(60, 20), std(wall, 0.95), [0, 8, -2.6], scene); const chars = new THREE.Group(); chars.scale.setScalar(D_SCALE); scene.add(chars); return chars; };
const out = (chars: THREE.Object3D, cam: Cam, cast: Actor[]) => ({ cam, cast, light: LIGHT, chars, shadow: "#4A3428", shadowStrength: 0.5, site: SITE });
/** the frame that shows w × h metres around (x, y) from distance d (16:9) */
const view = (x: number, y: number, h: number, d = 11): Cam => ({ pos: [x, y + 0.12, d], target: [x, y, 0], fov: (2 * Math.atan(h / 2 / d) * 180) / Math.PI });

/** frame 0: everybody · 1: the shapes alone */
export const buildLine = (who: Member[], gaps: number[]): PlaceBuilder => async (scene, gl): Promise<Place> => { const chars = await studio(scene, gl), xs: number[] = []; let x = 0; who.forEach((_, i) => { x += i ? gaps[i - 1] : 0; xs.push(x); }); const mid = x / 2; return { frame: (f) => out(chars, view(0, 1.08, Math.max(2.5, ((x + 2.3) * D_SCALE * 9) / 16)), who.map((m, i) => own(m, xs[i] - mid, 0, f > 1 ? f : 0, i, { over: f === 1 ? { shape: true } : {} }))) }; };
export const ALL: Member[] = [...C.NINE, C.SHERIFF_BARE, C.PARKER_COAT, ...C.CROWD];
/** frame = member: front, three-quarter, side */
export const buildBody: PlaceBuilder = async (scene, gl): Promise<Place> => { const chars = await studio(scene, gl); return { frame: (f) => { const m = ALL[f % ALL.length], h = (C.TALL(m) + 0.5) * D_SCALE, gp = Math.max(1.75, 2.1 * side(m.body, 0.3) + 1.3), k = Math.max(h, ((gp * 3 + 0.6) * D_SCALE * 9) / 16); return out(chars, view(0, h / 2 - 0.1, k), [own(m, -gp, 0, 0, 0), own(m, 0, 0.62, 0, 1), own(m, gp, Math.PI / 2, 0, 2)]); } }; };
const X6: Record<string, [Expr, Extras?][]> = {
  Parker: [[E.sly], [E.wink], [E.happy], [E.dreamy], [E.shock], [E.worry, { sweat: 1 }]], Buyer: [[E.hope], [E.happy], [E.proud], [E.shock], [E.sad], [E.sob, { tears: 1 }]], Lanky: [[E.warm], [E.happy], [E.dreamy], [E.shock], [E.scared, { sweat: 1 }], [E.sad]],
  Dame: [[E.proud], [E.laugh], [E.shock], [E.angry], [E.rage], [E.sniff]], Worker: [[E.warm], [E.happy], [E.doubt], [E.shock], [E.angry], [E.sad]], CopTall: [[E.sleepy], [E.yawn], [E.doubt], [E.shock], [E.laugh, { tears: 1 }], [E.stern]],
  CopShort: [[E.stern], [E.whistle], [E.rage], [E.shock], [E.doubt], [E.laugh, { tears: 1 }]], Sheriff: [[E.stern], [E.calm], [E.warm], [E.angry], [E.shock], [E.laugh, { tears: 1 }]], Guard: [[E.warm], [E.happy], [E.worry, { sweat: 1 }], [E.shock], [E.sleepy], [E.laugh, { tears: 1 }]] };
/** frame = member: six faces */
export const buildFaces: PlaceBuilder = async (scene, gl): Promise<Place> => { const chars = await studio(scene, gl); return { frame: (f) => { const m = ALL[f % ALL.length], gp = Math.max(1.9, 2.0 * side(m.body, 0.9) + 0.75, m.look.hat?.kind === "grande" ? 2.35 : 0, m.look.hat?.kind === "stetson" ? 2.2 : 0), t = C.TALL(m) * D_SCALE, set: [Expr, Extras?][] = X6[m.name] ?? X6[m.name.replace(/Bare|Coat/, "")] ?? [[E.warm], [E.happy], [E.shock], [E.doubt], [E.angry], [E.sad]], h = (gp * 6 * D_SCALE * 9) / 16; return out(chars, view(0, t - h * 0.2, h, 16), set.map(([ex, o], i) => own(m, (i - 2.5) * gp, [0, 0.3, 0, -0.3, 0, 0][i], 4, i, { ex, over: o, bare: true }))); } }; };
/** frame = member × 2: the right hand and the left hand in close-up */
export const buildHands: PlaceBuilder = async (scene, gl): Promise<Place> => { const chars = await studio(scene, gl); return { frame: (f) => { const m = ALL[Math.floor(f / 2) % ALL.length], a = own(m, 0, 0.25, 0, 0), h = (f % 2 ? a.pose.handL : a.pose.handR).map((v) => v * D_SCALE); return out(chars, { pos: [h[0] + 0.25, h[1] + 0.12, h[2] + 4], target: [h[0], h[1], h[2]], fov: 11 }, [a]); } }; };
/** the short policeman alone: 0, 1 twelve expressions · 2 the soft flush while he whistles, and back · 3 front, 3/4 and side of the head */
export const buildCop: PlaceBuilder = async (scene, gl): Promise<Place> => { const chars = await studio(scene, gl), m = C.COP_SHORT, gp = 2.6, t = C.TALL(m) * D_SCALE, S: [Expr, number?][][] = [[[E.stern], [E.calm], [E.doubt], [E.shock], [E.laugh], [E.happy]], [[E.angry], [E.rage], [E.whistle], [E.worry], [E.sleepy], [E.sad]], [[E.stern, 0], [E.whistle, 0.25], [E.whistle, 0.8], [E.whistle, 0.8], [E.stern, 0.3], [E.stern, 0]]]; return { frame: (f) => { const h = (gp * 6 * D_SCALE * 9) / 16; if (f % 4 === 3) { const h3 = (2.5 * 3 * D_SCALE * 9) / 16; return out(chars, view(0, t - h3 * 0.42, h3, 16), [0, 0.62, Math.PI / 2].map((a, i) => own(m, (i - 1) * 2.4, a, 0, i, { bare: true }))); } return out(chars, view(0, t - h * 0.25, h, 16), S[f % 4].map(([ex, fl], i) => own(m, (i - 2.5) * gp, 0, 4, i, { ex, over: fl === undefined ? {} : { flush: fl }, bare: true }))); } }; };
