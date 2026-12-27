// Lustig short · CAST SHEET of step A: frame 0 = the stances, frame 1 = the faces.
import * as THREE from "three";
import { D_SCALE, keyLight, setEnv, type Actor, type Cam, type PlaceBuilder } from "../lib/stage";
import { E, stand, TALL, type Expr, type Hand, type Member, type Prop } from "../lib/chars";
import { SH_S, side } from "../lib/rig";
import { LUSTIG, LUSTIG_BARE, LUSTIG_JAIL, VICTIM } from "../cast";
import { hdr } from "../../goddard/lib/assets";
import { mesh, std } from "../../goddard/lib/set";
import { local, type V3 } from "../../../kit/character/skeleton";
const LIGHT: V3 = [-0.5, 0.8, 0.75], SITE = { color: "#FFF8EC", ambient: "#FBFDFF" };
const studio = async (scene: THREE.Scene, gl: THREE.WebGLRenderer, wall = "#A9C2C4") => { const env = await hdr("brown_photostudio_01_1k"), floorM = std("#B3A48E", 0.92); setEnv(scene, gl, env, { intensity: 0.9 }); scene.background = new THREE.Color(wall); keyLight(scene, { dir: LIGHT, color: "#FFF3DE", intensity: 2.2, size: 9, mapSize: 4096 }).aim([0, 1, 0]); scene.add(new THREE.HemisphereLight("#EAF4FF", "#A08A70", 0.8)); mesh(new THREE.PlaneGeometry(40, 10), floorM, [0, 0, 2], scene, [-Math.PI / 2, 0, 0]); mesh(new THREE.PlaneGeometry(60, 20), std(wall, 0.95), [0, 8, -2.6], scene); const chars = new THREE.Group(); chars.scale.setScalar(D_SCALE); scene.add(chars); return chars; };
const view = (x: number, y: number, h: number, d = 13): Cam => ({ pos: [x, y + 0.12, d], target: [x, y, 0], fov: (2 * Math.atan(h / 2 / d) * 180) / Math.PI });
type Put = { m: Member; x: number; turn?: number; ex: Expr; pose?: "sign" | "case" | "jail" | "tummy" };
const put = (p: Put, f: number, i: number): Actor => { const b = p.m.body, t = p.turn ?? 0, hp = stand(p.m, { at: [p.x, 0], turn: t }).hips, sh = side(b, SH_S), P = (r: number, u: number, d: number): V3 => local(hp, t, r, u, d), props: Prop[] = []; let R: Hand | undefined, L: Hand | undefined, eR: V3 | undefined, eL: V3 | undefined;
  if (p.pose === "sign") { L = P(-sh - 0.42, 0.78, 0.3); eL = [1.2, -0.9, 0]; props.push({ t: "sign", hand: "L", tilt: -0.05 }); R = P(side(b, 0.12) + 0.2, 0.16, 0.14); eR = [1.4, 0.1, -0.35]; }
  if (p.pose === "case") { L = P(-sh - 0.56, 0.02, 0.5); props.push({ t: "case", hand: "L", yaw: 0.05 }); }
  if (p.pose === "tummy") { R = P(side(b, 0.3) + 0.24, 0.2, 0.3); L = P(-side(b, 0.3) - 0.24, 0.2, 0.3); }
  return { m: p.m, faceCam: false, pose: stand(p.m, { at: [p.x, 0], turn: t, weight: i % 2 ? 1 : -1, R, L, elbowR: eR, elbowL: eL }), over: { seed: i, ex: p.ex, props } }; };
const A: Put[] = [{ m: LUSTIG, x: -4.1, ex: E.sly, pose: "sign" }, { m: LUSTIG, x: -1.3, ex: E.smug, pose: "case", turn: 0.12 }, { m: LUSTIG_JAIL, x: 1.45, ex: E.smug }, { m: VICTIM, x: 4.0, ex: E.neutral, pose: "tummy" }];
const B: Put[] = [[LUSTIG, E.sly], [LUSTIG, E.serious], [LUSTIG_BARE, E.amazed], [LUSTIG_BARE, E.laugh], [VICTIM, E.suspicious], [VICTIM, E.relieved], [VICTIM, E.ashamed]].map(([m, ex], i) => ({ m: m as Member, ex: ex as Expr, x: i < 4 ? (i - 1.5) * 2.5 : (i - 5) * 3.0 }));
export const sheet: PlaceBuilder = async (scene, gl) => { const chars = await studio(scene, gl), out = (cam: Cam, cast: Actor[]) => ({ cam, cast, light: LIGHT, chars, shadow: "#4A3428", shadowStrength: 0.5, site: SITE }); return { frame: (f) => { if (f % 3 === 0) return out(view(0, 0.98, 2.35), A.map((p, i) => put(p, 0, i))); const t = TALL(LUSTIG) * D_SCALE, cast = B.map((p, i) => put(p, 4, i)); /* the short man stands on the same eye level */ const up = TALL(LUSTIG_BARE) - TALL(VICTIM) - 0.12; cast.slice(4).forEach((a) => { a.pose = { ...a.pose, hips: [a.pose.hips[0], a.pose.hips[1] + up, a.pose.hips[2]], footR: { ...a.pose.footR, p: [a.pose.footR.p[0], a.pose.footR.p[1] + up, a.pose.footR.p[2]] }, footL: { ...a.pose.footL, p: [a.pose.footL.p[0], a.pose.footL.p[1] + up, a.pose.footL.p[2]] }, handR: [a.pose.handR[0], a.pose.handR[1] + up, a.pose.handR[2]], handL: [a.pose.handL[0], a.pose.handL[1] + up, a.pose.handL[2]] }; }); return f % 3 === 1 ? out(view(0, t - 0.55, 2.0, 16), cast.slice(0, 4)) : out(view(0, t - 0.62, 1.75, 16), cast.slice(4)); } }; };
