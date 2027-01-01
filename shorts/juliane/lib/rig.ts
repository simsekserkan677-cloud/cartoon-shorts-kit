// Juliane short (engine of the Yamaguchi short) · THE RIG: from a pose to the joints of one member. Unit: D (0.5 m). Every member has its own leg, torso and arm length, so the
// cast can be told apart by silhouette. Arms and legs are two bones of CONSTANT length: a hand or foot that is asked for out of reach is pulled
// back onto the reach, so nothing ever stretches, shrinks or comes off the body.
import * as THREE from "three";
import { type Joints, type Pose3, type V3 } from "../../../kit/character/skeleton";
import { headLift, RY0, type Head } from "../../violet/lib/head";
export type { V3, Pose3 };
/** two bones of constant length; the limb may be almost straight (the kit's version keeps the knee bent) */
export function ik2(root: THREE.Vector3, target: THREE.Vector3, l1: number, l2: number, pole: THREE.Vector3) { const d = target.clone().sub(root); let L = d.length(); const dir = L > 1e-5 ? d.divideScalar(L) : new THREE.Vector3(0, -1, 0); L = Math.min(Math.max(L, Math.abs(l1 - l2) + 0.02), (l1 + l2) * 0.998); const tip = root.clone().addScaledVector(dir, L), m = (l1 * l1 + L * L - l2 * l2) / (2 * L), h = Math.sqrt(Math.max(0, l1 * l1 - m * m)), perp = pole.clone().addScaledVector(dir, -pole.dot(dir)); if (perp.lengthSq() < 1e-8) perp.set(dir.y, -dir.x, 0.3); return { joint: root.clone().addScaledVector(dir, m).addScaledVector(perp.normalize(), h), tip }; }
/** leg, torso, arm: length (1 = 1.3 / 1.08 / 1.14 D) · w: width of the body · head: size of the head · hand: size of the hand */
export type Body = { leg: number; torso: number; arm: number; w: number; head: number; hand?: number; /** thickness of sleeves and trousers */ limb?: number; legR?: number; /** the head sits higher (+) or sinks between the shoulders (−), D */ neck?: number;
  /** figure: belly (round), gut (belly pushed forwards), waist (in), chest (shoulders and chest wider), bust (forwards), hips (wider), depth (front to back) */ /** how round the elbow is (1 = a soft arc, small = a clear elbow) */ elbow?: number; shape?: { belly?: number; gut?: number; waist?: number; chest?: number; bust?: number; hips?: number; depth?: number; /** the back of the shirt is straight: this much less behind, the front stays (D) */ flat?: number; /** a round ball of a belly in front (D) */ ball?: number; /** shoulders that hang (a coat too big) */ drop?: number } };
export const TOP_S = 1.28, CHIN_S = 1.08, SH_S = 0.93;
const G = (s: number, m: number, w: number) => Math.exp(-(((s - m) / w) ** 2)), RMAX = 0.365, RTOP = 0.31;
const prof = (s: number) => (s < 0.3 ? RMAX * (1 - 0.05 * Math.min(1, (0.3 - s) / 0.4) ** 2) : s < 1.06 ? RMAX + ((RTOP - RMAX) * (1 - Math.cos((Math.PI * (s - 0.3)) / 0.76))) / 2 : RTOP * Math.sqrt(Math.max(0.0004, 1 - ((s - 1.06) / 0.22) ** 2)));
/** radius of the body at height s: side to side and front to back; how far the middle is pushed forwards */
const FLAT = (f: number | undefined, s: number) => { if (!f) return 0; const t = Math.min(1, Math.max(0, (0.95 - s) / 0.55)); return f * t * t * (3 - 2 * t); };
export const side = (b: Body, s: number) => { const q = b.shape ?? {}; return prof(s) * 1.26 * b.w * (1 + (q.belly ?? 0) * G(s, 0.34, 0.27) - (q.waist ?? 0) * G(s, 0.42, 0.17) + (q.chest ?? 0) * G(s, 0.9, 0.24) + (q.hips ?? 0) * G(s, 0.08, 0.2)) * (1 - (q.drop ?? 0) * Math.min(1, Math.max(0, (s - 0.66) / 0.5)) ** 1.4); };
const BALL = (s: number) => { const x = (s - 0.47) / 0.62; return Math.max(0, 1 - x * x) ** 1.3; };
export const deep = (b: Body, s: number) => { const q = b.shape ?? {}; return prof(s) * 1.26 * b.w * (q.depth ?? 0.94) * (1 + (q.belly ?? 0) * G(s, 0.34, 0.27) + (q.gut ?? 0) * 0.7 * G(s, 0.36, 0.26) - (q.waist ?? 0) * 0.7 * G(s, 0.42, 0.17) + (q.chest ?? 0) * 0.35 * G(s, 0.86, 0.22) + (q.bust ?? 0) * 0.6 * G(s, 0.74, 0.17) + (q.hips ?? 0) * 0.8 * G(s, 0.08, 0.2)) + 0.5 * (q.ball ?? 0) * BALL(s) - FLAT(q.flat, s); };
export const push = (b: Body, s: number) => { const q = b.shape ?? {}; return 0.36 * b.w * (0.55 * (q.gut ?? 0) * G(s, 0.36, 0.26) + 0.5 * (q.bust ?? 0) * G(s, 0.74, 0.17) - 0.45 * (q.hips ?? 0) * G(s, 0.12, 0.2)) + 0.5 * (q.ball ?? 0) * BALL(s) + FLAT(q.flat, s); };

export const LEG = 0.65, UP = 0.6, FORE = 0.54;
/** height of the hips when standing with softly bent knees */
export const hipOf = (b: Body) => 0.034 + 2 * LEG * b.leg * 0.992 - 0.07 * b.torso;
const v = (a: V3) => new THREE.Vector3(...a);
export type J = Joints & { k: number };
export function solve(pose: Pose3, b: Body, H: Head, toCam: THREE.Vector3): J { const P0 = v(pose.hips), len = TOP_S * b.torso, [ax, az] = pose.lean ?? [0, 0], dir = new THREE.Vector3(Math.sin(ax), Math.cos(ax) * Math.cos(az), Math.sin(az) * Math.cos(ax)).normalize(), [cx, cz] = pose.bend ?? [0, 0], P2 = P0.clone().addScaledVector(dir, len), P1 = P0.clone().addScaledVector(dir, len / 2).add(new THREE.Vector3(cx, 0, cz));
  const spine = (t: number) => { const u = 1 - t; return { p: P0.clone().multiplyScalar(u * u).addScaledVector(P1, 2 * u * t).addScaledVector(P2, t * t), tan: P1.clone().sub(P0).multiplyScalar(2 * u).addScaledVector(P2.clone().sub(P1), 2 * t).normalize() }; };
  const g = pose.turn, front = new THREE.Vector3(Math.sin(g), 0, Math.cos(g)), right = new THREE.Vector3(-Math.cos(g), 0, Math.sin(g)), c = pose.head ?? {}, chin = spine(CHIN_S / TOP_S).p, headAxis = spine(1).tan.clone().multiplyScalar(0.8).add(new THREE.Vector3(0, 0.2, 0)).normalize().applyAxisAngle(toCam, c.tilt ?? 0);
  const head = chin.clone().addScaledVector(headAxis, (RY0 + headLift(H)) * b.head - 0.01 + (b.neck ?? 0)).add(new THREE.Vector3(c.dx ?? 0, c.dy ?? 0, 0));
  const es = spine(SH_S / TOP_S), r0 = 0.132 * (b.limb ?? 1), hx = Math.max(0.115, side(b, 0.12) * 0.46), eh = spine(0.07 / TOP_S), hipR = eh.p.clone().addScaledVector(right, hx), hipL = eh.p.clone().addScaledVector(right, -hx);
  const sR = right.clone().addScaledVector(es.tan, -right.dot(es.tan)).normalize(), off = side(b, SH_S) - r0 * 0.5, shoulderR = es.p.clone().addScaledVector(sR, off), shoulderL = es.p.clone().addScaledVector(sR, -off);
  const pole = (sg: number) => right.clone().multiplyScalar(0.8 * sg).addScaledVector(front, -0.35).add(new THREE.Vector3(0, -0.45, 0)), kp = (sg: number) => front.clone().addScaledVector(right, 0.3 * sg);
  const aR = ik2(shoulderR, v(pose.handR), UP * b.arm, FORE * b.arm, pose.elbowPoleR ? v(pose.elbowPoleR) : pole(1)), aL = ik2(shoulderL, v(pose.handL), UP * b.arm, FORE * b.arm, pose.elbowPoleL ? v(pose.elbowPoleL) : pole(-1));
  const lR = ik2(hipR, v(pose.footR.p), LEG * b.leg, LEG * b.leg, pose.kneePoleR ? v(pose.kneePoleR) : kp(1)), lL = ik2(hipL, v(pose.footL.p), LEG * b.leg, LEG * b.leg, pose.kneePoleL ? v(pose.kneePoleL) : kp(-1));
  const toe = (t: THREE.Vector3, f: Pose3["footR"]) => { const k = f.toe ?? 0; return t.clone().add(new THREE.Vector3(Math.sin(f.heading) * Math.cos(k), -Math.sin(k), Math.cos(f.heading) * Math.cos(k)).multiplyScalar(0.22)); };
  return { k: b.torso, spine, front, right, chin, head, headAxis, shoulderR, shoulderL, elbowR: aR.joint, elbowL: aL.joint, handR: aR.tip, handL: aL.tip, hipR, hipL, kneeR: lR.joint, kneeL: lL.joint, ankleR: lR.tip, ankleL: lL.tip, toeR: toe(lR.tip, pose.footR), toeL: toe(lL.tip, pose.footL) }; }
