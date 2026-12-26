// Mitchell short · AEROPLANES IN FRAME: places aeroplanes so that they are WHOLE on the screen, and measures it (QC PLANE_CUT, PLANE_TOUCH).
import * as THREE from "three";
import type { Cam } from "../../ornek/lib/stage";
type Ball = { p: V3; r: number };
import type { V3 } from "../../../kit/character/skeleton";

/** points of an aeroplane's skin in its own frame (without its scale); cached */
export const hullPts = (g: THREE.Object3D): THREE.Vector3[] => {
  if (g.userData.hullPts) return g.userData.hullPts as THREE.Vector3[];
  g.updateMatrixWorld(true); const inv = g.matrixWorld.clone().invert(), all: THREE.Vector3[] = [], out: THREE.Vector3[] = [];
  g.traverse((o) => { const m = o as THREE.Mesh; if (!m.isMesh || m.userData.noHull) return; const p = m.geometry.attributes.position, M = inv.clone().multiply(m.matrixWorld), st = Math.max(1, Math.floor(p.count / 900)); for (let i = 0; i < p.count; i += st) all.push(new THREE.Vector3().fromBufferAttribute(p, i).applyMatrix4(M)); });
  for (let i = 0; i < 90; i++) { const y = 1 - (2 * (i + 0.5)) / 90, r = Math.sqrt(1 - y * y), a = i * 2.39996, d = new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r); let b = all[0], bv = -1e9; for (const q of all) { const v = q.dot(d); if (v > bv) { bv = v; b = q; } } out.push(b); }   // the extremes
  for (let i = 0; i < all.length; i += Math.max(1, Math.floor(all.length / 260))) out.push(all[i]);   // and an even sample of the rest
  return (g.userData.hullPts = out);
};
/** the aeroplane as tiny spheres for fit(): the camera frames all of it */
export const planeBalls = (g: THREE.Object3D, at: V3): Ball[] => hullPts(g).slice(0, 90).map((q) => ({ p: [q.x * g.scale.x + at[0], q.y * g.scale.y + at[1], q.z * g.scale.z + at[2]] as V3, r: 0.01 }));
const basis = (c: Cam) => { const P = new THREE.Vector3(...c.pos), F = new THREE.Vector3(...c.target).sub(P).normalize(), R = new THREE.Vector3().crossVectors(F, new THREE.Vector3(0, 1, 0)).normalize(), U = new THREE.Vector3().crossVectors(R, F); return { P, F, R, U, t: Math.tan((c.fov * Math.PI) / 360) }; };
export type Box4 = [number, number, number, number];
/** where the aeroplane (attitude `e`, order YXZ) must fly so that its picture is centred in `box` and touches its tighter side */
export const flyIn = (g: THREE.Object3D, e: V3, c: Cam, box: Box4): V3 => {
  const { P, F, R, U, t } = basis(c), q = new THREE.Quaternion().setFromEuler(new THREE.Euler(e[0], e[1], e[2], "YXZ")), pts = hullPts(g).slice(0, 90).map((v) => v.clone().multiplyScalar(g.scale.x).applyQuaternion(q)), pos = P.clone().addScaledVector(F, 60 * g.scale.x), d = new THREE.Vector3();
  for (let k = 0; k < 80; k++) { let x0 = 9, x1 = -9, y0 = 9, y1 = -9; const zc = d.copy(pos).sub(P).dot(F);
    for (const v of pts) { d.copy(v).add(pos).sub(P); const z = Math.max(0.5 * g.scale.x, d.dot(F)), sx = d.dot(R) / (z * t * (9 / 16)) / 2 + 0.5, sy = 0.5 - d.dot(U) / (z * t) / 2; x0 = Math.min(x0, sx); x1 = Math.max(x1, sx); y0 = Math.min(y0, sy); y1 = Math.max(y1, sy); }
    const s = Math.max((x1 - x0) / (box[2] - box[0]), (y1 - y0) / (box[3] - box[1])), ox = (box[0] + box[2] - x0 - x1) / 2, oy = (box[1] + box[3] - y0 - y1) / 2;
    pos.addScaledVector(R, ox * 2 * t * (9 / 16) * zc).addScaledVector(U, -oy * 2 * t * zc); pos.sub(P).multiplyScalar(1 + (s - 1) * 0.7).add(P); }
  return [pos.x, pos.y, pos.z];
};
/** attitude of an aeroplane seen from camera azimuth az: turn = 0 nose to the lens, PI/2 nose to the right of the screen, -PI/2 to the left */
export const heading = (az: number, turn: number) => az - Math.PI / 2 + turn;
export const azOf = (c: Cam) => Math.atan2(c.pos[0] - c.target[0], c.pos[2] - c.target[2]);
/** a point on the ground plane: d metres from the lens, at screen x = sx */
export const groundAt = (c: Cam, sx: number, d: number): [number, number] => { const h = Math.atan2(c.target[0] - c.pos[0], c.target[2] - c.pos[2]), a = h - Math.atan((sx * 2 - 1) * Math.tan((c.fov * Math.PI) / 360) * (9 / 16)); return [c.pos[0] + Math.sin(a) * d, c.pos[2] + Math.cos(a) * d]; };

/** where an aeroplane standing at height y (attitude `turn`, see heading) must stand so that it is `w` wide on the screen and centred at x = cx */
export const standAt = (g: THREE.Object3D, c: Cam, y: number, turn: number, w: number, cx: number): { at: V3; yaw: number } => {
  const { P, F, R, t } = basis(c), yaw = heading(azOf(c), turn), q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, yaw, 0)), pts = hullPts(g).slice(0, 90).map((v) => v.clone().multiplyScalar(g.scale.x).applyQuaternion(q)), v = new THREE.Vector3(); let D = 40, sx = cx, x = 0, z = 0;
  for (let k = 0; k < 90; k++) { [x, z] = groundAt(c, sx, D); let x0 = 9, x1 = -9; for (const p of pts) { v.set(x, y, z).add(p).sub(P); const s = v.dot(R) / (Math.max(0.5, v.dot(F)) * t * (9 / 16)) / 2 + 0.5; x0 = Math.min(x0, s); x1 = Math.max(x1, s); } D *= 1 + 0.5 * ((x1 - x0) / w - 1); sx += 0.6 * (cx - (x0 + x1) / 2); }
  return { at: [x, y, z], yaw };
};

let blobT: THREE.Texture | null = null;
/** soft shadow of a parked or low-flying aeroplane (span × length, nose to +x), laid on the ground */
export const blob = (span: number, len: number, k = 0.5) => { if (!blobT) { const c = document.createElement("canvas"); c.width = c.height = 256; const x = c.getContext("2d")!; x.filter = "blur(7px)"; x.fillStyle = "#000"; x.fillRect(122, 18, 40, 220); x.beginPath(); x.ellipse(128, 128, 100, 15, 0, 0, 7); x.fill(); x.fillRect(26, 88, 22, 80); blobT = new THREE.CanvasTexture(c); }
  const m = new THREE.Mesh(new THREE.PlaneGeometry(len, span).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: blobT, transparent: true, opacity: k, depthWrite: false, color: "#0c1420" })); m.userData.noHull = true; m.userData.noClear = true; m.renderOrder = 1; m.raycast = () => {}; return m; };

/** QC of one frame. `close` = a cockpit or name close-up, where the frame is smaller than the aeroplane on purpose */
export const planeQC = (list: { g: THREE.Object3D; name: string; close?: boolean }[], cam: THREE.PerspectiveCamera, fail: string[]) => {
  const seen = (o: THREE.Object3D | null): boolean => !o || (o.visible && seen(o.parent)), v = new THREE.Vector3(), vis: { n: string; c: THREE.Vector3; r: number; b: Box4 }[] = [];
  for (const { g, name, close } of list) { if (!seen(g)) continue; g.updateMatrixWorld(true); let inn = 0, out = 0; const b: Box4 = [9, 9, -9, -9], w = new THREE.Vector3(), c = new THREE.Vector3().setFromMatrixPosition(g.matrixWorld); let r = 0;
    for (const q of hullPts(g)) { w.copy(q).applyMatrix4(g.matrixWorld); r = Math.max(r, w.distanceTo(c)); v.copy(w).applyMatrix4(cam.matrixWorldInverse); if (v.z > -cam.near) { out++; continue; } v.applyMatrix4(cam.projectionMatrix); const x = (v.x + 1) / 2, y = (1 - v.y) / 2; if (x >= 0 && x <= 1 && y >= 0 && y <= 1) inn++; else out++; b[0] = Math.min(b[0], x); b[1] = Math.min(b[1], y); b[2] = Math.max(b[2], x); b[3] = Math.max(b[3], y); }
    if (inn && out && !close) fail.push(`PLANE_CUT ${name} (${b.map((q) => q.toFixed(2)).join(",")})`); if (inn && !close) vis.push({ n: name, c, r, b }); }
  for (let i = 0; i < vis.length; i++) for (let j = i + 1; j < vis.length; j++) { const p = vis[i], q = vis[j], d = p.c.distanceTo(q.c); if (d < p.r + q.r) fail.push(`PLANE_TOUCH ${p.n}/${q.n} ${d.toFixed(0)} m < ${(p.r + q.r).toFixed(0)}`); else if (p.b[0] < q.b[2] && q.b[0] < p.b[2] && p.b[1] < q.b[3] && q.b[1] < p.b[3]) fail.push(`PLANE_OVERLAP ${p.n}/${q.n}`); }
};
