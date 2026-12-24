// DEV · THE CAST SHEETS (step 1): all side by side, the shapes alone, each one from three sides, six faces, both hands in close-up, young and old Bill together.
import * as THREE from "three";
import { D_SCALE, keyLight, setEnv, type Actor, type Cam, type Place, type PlaceBuilder } from "../lib/stage";
import * as C from "../lib/chars";
import { E, stand, type Expr, type Extras, type Hand, type Member, type Prop } from "../lib/chars";
import { SH_S, side } from "../lib/rig";
import { ALL, BILL_OLD, BILL_YOUNG, PRISONERS, TEN, Y2000 } from "../cast";
import { hdr } from "../../goddard/lib/assets";
import { mesh, std } from "../../goddard/lib/set";
import { local, type V3 } from "../../../kit/character/skeleton";

const LIGHT: V3 = [-0.5, 0.8, 0.75], SITE = { color: "#FFF8EC", ambient: "#FBFDFF" };
/** what everybody holds and how he stands on the sheets */
export const own = (m: Member, x: number, turn: number, f: number, seed: number, o: { z?: number; ex?: Expr; over?: Extras; bare?: boolean } = {}): Actor => { const b = m.body, br = 0.008 * Math.sin(f / 9 + seed), at: [number, number] = [x, o.z ?? 0], sh = side(b, SH_S), hp = stand(m, { at, turn }).hips, props: Prop[] = [], P = (r: number, u: number, d: number): V3 => local(hp, turn, r, u, d), dir = (r: number, u: number, d: number): V3 => local([0, 0, 0], turn, r, u, d); let R: Hand | undefined, L: Hand | undefined, eR: V3 | undefined, eL: V3 | undefined, ex: Expr = E.calm, w: 1 | -1 = 1, lean: [number, number] | undefined, fr: number | undefined; const n = m.name;
  if (!o.bare) {
    if (n === "BillYoung") { L = P(-0.42, 0.42 + br, 0.5); props.push({ t: "roll", hand: "L", dir: dir(-0.42, 0.9, 0.1) }); eL = [1, -0.4, -0.4]; ex = E.smile; }
    if (n === "BillOld") { const h = P(sh + 0.34, 0.2, 0.3); R = h; props.push({ t: "crook", hand: "R", tip: [h[0] + dir(0.02, 0, 0)[0], 0.01, h[2]], dir: 1 }); lean = [0, 0.05]; ex = E.smile; w = -1; }
    if (n === "Jack") { R = P(sh + 0.3, 0.22, 0.2); props.push({ t: "saw", hand: "R", dir: [0.1, -1, 0.06] }); ex = E.oops; w = -1; }
    if (n === "Tubby") { L = P(-0.34, 0.5 + br, 0.92); R = P(sh + 0.12, 0.66 - br, 0.62); props.push({ t: "bowl", hand: "L" }, { t: "spoon", hand: "R", dir: dir(-0.42, 0.75, 0.25), load: true }); ex = E.yum; }
    if (n === "Lookout") { if (turn <= 1) { R = P(sh + 0.32, 0.84 + br, 0.42); eR = [1, -0.9, -0.2]; } ex = E.alert; }
    if (n === "Muscle") { R = P(side(b, 0.1) + 0.2, 0.12, 0.1); L = P(-side(b, 0.1) - 0.2, 0.12, 0.1); eR = [1.4, 0.1, -0.35]; eL = [1.4, 0.1, -0.35]; ex = E.firm; }
    if (n === "GuardTall") { R = P(sh + 0.42, 0.56 + br, 0.34); props.push({ t: "lantern", hand: "R", swing: 0.05 * Math.sin(f / 11) }); L = P(-side(b, 0.2) - 0.06, 0.24, 0.2); eL = [1.2, 0.1, -0.5]; ex = E.smug; }
    if (n === "GuardTubby") { R = P(0.34, 0.62 + br, 0.98); props.push({ t: "mug", hand: "R", dir: 1 }); L = P(-0.42, 0.3, 0.92); eL = [1.2, 0, -0.2]; ex = E.sleepy; }
    if (n === "American") { if (turn <= 1) { R = P(sh + 0.52, 1.2 + br, 0.3); eR = [1, -0.8, -0.1]; } L = P(-side(b, 0.2) - 0.08, 0.22, 0.2); eL = [1.3, 0.1, -0.4]; ex = E.joy; }
    if (n === "Pilot2000") { L = P(-side(b, 0.2) - 0.08, 0.24, 0.18); eL = [1.3, 0.1, -0.4]; ex = E.warm; }
    if (n === "Major") { R = P(0.3, 0.44, 0.62); eR = [1.1, 0, -0.3]; ex = E.proud; } if (n === "Mapper") { R = P(sh + 0.12, 0.56, 0.4); props.push({ t: "roll", hand: "R", dir: dir(0.35, 0.95, 0.1) }); ex = E.puzzled; } if (n === "Jerkin") { R = P(side(b, 0.2) + 0.1, 0.2, 0.18); eR = [1.3, 0.1, -0.4]; ex = E.smile; } if (n === "Kid") ex = E.awe; if (n === "Sailor") { ex = E.warm; L = P(-sh - 0.3, 0.3, 0.3); props.push({ t: "hammer", hand: "L", dir: dir(-0.2, 1, 0.15) }); } if (n === "Sleeper") { ex = E.yawn; } if (n === "Tailor") { R = P(0.5, 0.34, 0.6); L = P(-0.5, 0.34, 0.6); ex = E.focus; }
    if (n === "Boy") ex = E.awe; if (n === "Visitor") { ex = E.warm; } if (n === "Builder") { R = P(sh + 0.24, 0.34, 0.3); props.push({ t: "hammer", hand: "R", dir: dir(0.2, 1, 0.12) }); ex = E.smile; } if (n === "Father") ex = E.happy;
  }
  return { m, faceCam: false, pose: stand(m, { at, turn, weight: w, R, L, elbowR: eR, elbowL: eL, lean: lean && turn < 0.2 ? lean : undefined }), over: { seed, ex: o.ex ?? ex, props, handFront: fr, ...o.over } }; };

const studio = async (scene: THREE.Scene, gl: THREE.WebGLRenderer, wall = "#7E979E") => { const env = await hdr("brown_photostudio_01_1k"), floorM = std("#9B9488", 0.92); setEnv(scene, gl, env, { intensity: 0.9 }); scene.background = new THREE.Color(wall); keyLight(scene, { dir: LIGHT, color: "#FFF3DE", intensity: 2.2, size: 9, mapSize: 4096 }).aim([0, 1, 0]); scene.add(new THREE.HemisphereLight("#EAF4FF", "#A08A70", 0.8)); mesh(new THREE.PlaneGeometry(40, 10), floorM, [0, 0, 2], scene, [-Math.PI / 2, 0, 0]); mesh(new THREE.PlaneGeometry(60, 20), std(wall, 0.95), [0, 8, -2.6], scene); const chars = new THREE.Group(); chars.scale.setScalar(D_SCALE); scene.add(chars); return chars; };
const out = (chars: THREE.Object3D, cam: Cam, cast: Actor[]) => ({ cam, cast, light: LIGHT, chars, shadow: "#4A3428", shadowStrength: 0.5, site: SITE });
/** the frame that shows h metres around (x, y) from distance d */
const view = (x: number, y: number, h: number, d = 13): Cam => ({ pos: [x, y + 0.12, d], target: [x, y, 0], fov: (2 * Math.atan(h / 2 / d) * 180) / Math.PI });
/** width a member needs in a row (D): body, arms, things in his hands, head */
const half = (m: Member) => Math.max(side(m.body, 0.3) + 0.36, 0.62 * (m.look.head.w ?? 1) + (m.look.ears && m.look.ears > 1.8 ? 0.2 : 0)) + ({ Muscle: 0.62, Mapper: 0.3, Jerkin: 0.42, Major: 0.3, Jack: 0.18, GuardTall: 0.34, BillOld: 0.24, American: 0.4, Lookout: 0.2, Tubby: 0.12, Builder: 0.1, Sailor: 0.1, Sleeper: 0.2 } as Record<string, number>)[m.name] || side(m.body, 0.3) + 0.4;
export const LINES: Record<string, Member[]> = { ten: TEN, prisoners: PRISONERS, y2000: Y2000 };
/** frame 0: everybody · 1: the shapes alone */
export const buildLine = (who: Member[], asp = 16 / 9, pad = 0.16): PlaceBuilder => async (scene, gl): Promise<Place> => { const chars = await studio(scene, gl), xs: number[] = []; let x = 0; who.forEach((m, i) => { if (i) x += half(who[i - 1]) + half(m) + pad - 0.32; xs.push(x); }); const mid = x / 2, wide = x + half(who[0]) + half(who[who.length - 1]) + 0.5; return { frame: (f) => out(chars, ((h) => view(0, h * 0.5 - 0.14, h))(Math.max(2.5, (wide * D_SCALE) / asp)), who.map((m, i) => own(m, xs[i] - mid, 0, f > 1 ? f : 0, i, { over: f === 1 ? { shape: true } : {} }))) }; };
/** frame = member: front, three-quarter, side */
export const buildBody: PlaceBuilder = async (scene, gl): Promise<Place> => { const chars = await studio(scene, gl); return { frame: (f) => { const m = ALL[f % ALL.length], h = (C.TALL(m) + 0.5) * D_SCALE, gp = Math.max(1.8, 2 * half(m) + 0.1), k = Math.max(h, ((gp * 3 + 0.5) * D_SCALE * 9) / 16); return out(chars, view(0, h / 2 - 0.1, k), [own(m, -gp, 0, 0, 0), own(m, 0, 0.62, 0, 1), own(m, gp, Math.PI / 2, 0, 2)]); } }; };
const S = (...a: (Expr | [Expr, Extras])[]) => a.map((q) => (Array.isArray(q) ? q : [q]) as [Expr, Extras?]), PLAIN = S(E.warm, E.happy, E.shock, E.puzzled, E.worry, E.awe);
export const X6: Record<string, [Expr, Extras?][]> = {
  BillYoung: S(E.smile, E.curious, E.awe, E.happy, E.focus, E.worry), BillOld: S(E.smile, E.curious, E.awe, E.happy, [E.moved, {}], [E.moved, { tears: 0.45 }]), Jack: S(E.warm, E.oops, E.happy, E.shock, E.puzzled, [E.scared, { sweat: 1 }]), Tubby: S(E.yum, E.chew, E.happy, E.shock, E.worry, E.sad), Lookout: S(E.alert, [E.scared, { sweat: 1 }], E.smile, E.shock, E.puzzled, E.relief), Muscle: S(E.firm, E.effort, E.angry, E.oops, E.happy, E.puzzled),
  GuardTall: S(E.smug, E.stern, E.doubt, E.shock, E.puzzled, E.angry), GuardTubby: S(E.sleepy, E.snooze, E.yawn, E.shock, E.puzzled, E.happy), American: S(E.joy, E.laugh, E.awe, E.wink, E.warm, E.puzzled), Pilot2000: S(E.warm, E.joy, E.focus, E.firm, E.awe, E.worry), Sleeper: S(E.sleepy, E.snooze, E.yawn, E.shock, E.puzzled, E.happy) };
export const sixOf = (m: Member) => X6[m.name] ?? PLAIN;
/** frame = member: six faces, the head a little turned in some of them */
export const buildFaces: PlaceBuilder = async (scene, gl): Promise<Place> => { const chars = await studio(scene, gl); return { frame: (f) => { const m = ALL[f % ALL.length], gp = Math.max(1.75, 2.0 * side(m.body, 0.9) + 0.72, m.look.ears && m.look.ears > 1.8 ? 1.95 : 0, m.look.hat?.kind === "nightcap" ? 2.1 : 0), t = C.TALL(m) * D_SCALE, h = (gp * 6 * D_SCALE) / 3.75; return out(chars, view(0, t - h * 0.39, h, 16), sixOf(m).map(([ex, o], i) => own(m, (i - 2.5) * gp, [0, 0.3, 0, -0.3, 0, 0][i], 4, i, { ex, over: o, bare: true }))); } }; };
/** frame = member × 2: the right hand and the left hand in close-up */
export const buildHands: PlaceBuilder = async (scene, gl): Promise<Place> => { const chars = await studio(scene, gl); return { frame: (f) => { const m = ALL[Math.floor(f / 2) % ALL.length], a = own(m, 0, 0.25, 0, 0), h = (f % 2 ? a.pose.handL : a.pose.handR).map((v) => v * D_SCALE); return out(chars, { pos: [h[0] + 0.25, h[1] + 0.12, h[2] + 4], target: [h[0], h[1], h[2]], fov: 7.5 }, [a]); } }; };
/** young and old Bill: 0 whole · 1 the two faces big · 2 the same three expressions above each other (left young, right old) */
export const buildBills: PlaceBuilder = async (scene, gl): Promise<Place> => { const chars = await studio(scene, gl), y = BILL_YOUNG, o = BILL_OLD; return { frame: (f) => { if (f === 0) return out(chars, view(0, 0.93, 2.1), [own(y, -1.05, 0, 0, 0), own(o, 1.05, 0, 0, 1)]); const eye = (C.TALL(y) + C.TALL(o)) * 0.5 * D_SCALE; if (f === 1) return out(chars, view(0, eye - 0.36, 1.06), [own(y, -0.92, 0, 0, 0, { ex: E.smile, bare: true }), own(o, 0.92, 0, 0, 1, { ex: E.smile, bare: true })]); return out(chars, view(0, eye - 0.32, 3.2, 16), [E.smile, E.awe, E.happy].flatMap((ex, i) => [own(y, -4.72 + i * 1.8, 0, 4, i, { ex, bare: true }), own(o, 1.12 + i * 1.8, 0, 4, i + 3, { ex, bare: true })])); } }; };
