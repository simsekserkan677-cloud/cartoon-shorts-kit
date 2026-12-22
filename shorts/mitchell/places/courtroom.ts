// SCENE 10 · THE COURT-MARTIAL, 1925: panelled courtroom, a high bench with three stern judges, flags, the railing; Mitchell stands, head high.
import * as THREE from "three";
import { hdr, model, pbr, place } from "../../goddard/lib/assets";
import { daylightWindow, lightShaft, mesh, motes, rbox, room, std } from "../../goddard/lib/set";
import { signMesh } from "../../goddard/lib/paper";
import { D_SCALE, keyLight, setEnv, type Actor, type Place } from "../lib/stage";
import { F, JUDGES, MITCHELL } from "../lib/chars";
import { fit, shotCam, shotIndex, type Shot } from "../lib/shot";
import { balls, person, sm, type Who } from "../lib/acting";
import { docTex, usFlagTex } from "../lib/art";
import { Bag } from "../lib/bag";
import type { V3 } from "../../../kit/character/skeleton";
import { SCENES, wf } from "../timing";
const PI = Math.PI, K = { a: SCENES.s10[0], b: wf(95) - 2, c: wf(97) - 3, d: wf(97) + 13 };
const BY = 0.55, BT = BY + 0.72, BZ = -2.6;      // dais height, bench top, bench centre z

export const buildCourt = async (scene: THREE.Scene, gl: THREE.WebGLRenderer): Promise<Place> => {
  const root = new THREE.Group(); scene.add(root); scene.background = new THREE.Color("#2b2622"); const W = 9, Dp = 9, H = 4.6;
  const [floor, wall, panel, ceil, top, env] = await Promise.all([pbr("plank_flooring_02", { rep: 1.8, w: W, h: Dp, tint: "#E9C49A" }), pbr("painted_plaster_wall", { rep: 2.5, w: 9, h: 4.6, tint: "#F3E6C4" }), pbr("american_walnut_veneer", { rep: 1.4, w: 9, h: 1.6, tint: "#E0A878", rough: 0.6 }), pbr("plastered_wall_04", { rep: 3, w: W, h: Dp, tint: "#F6F0E2" }), pbr("american_walnut_veneer", { rep: 1, w: 1, h: 1, tint: "#E8A878", rough: 0.5 }), hdr("brown_photostudio_01_1k")]);
  setEnv(scene, gl, env, { intensity: 0.75 }); gl.toneMappingExposure = 1.2; root.add(room({ w: W, d: Dp, h: H, floor, wall, wainscot: panel, wainH: 1.6, ceil }));
  const wal = std("#7A4A2B", 0.45), walD = std("#54301B", 0.5), brass = std("#D9A93F", 0.28, 0.85), cream = std("#F3EBD8", 0.7), green = std("#2F6B4A", 0.9);
  const KL = keyLight(scene, { dir: [-0.6, 0.66, 0.42], color: "#FFE9C4", intensity: 3.0, size: 5, mapSize: 8192 }); KL.aim([0, 1, -0.6]); scene.add(new THREE.HemisphereLight("#EAF2FF", "#A57C58", 1.25)); const fl = new THREE.PointLight("#FFE2BC", 5, 9, 1.5); fl.position.set(1.8, 2.8, 1); root.add(fl);
  for (const z of [-2.2, 1.0, 3.4]) { const w = daylightWindow(1.3, 2.5, { panes: [2, 4], glow: 1.5, frame: "#F3EBD8", sky: "#CFE8FF" }); w.position.set(-W / 2 + 0.03, 2.95, z); w.rotation.y = PI / 2; root.add(w); const s = lightShaft(1.3, 2.4, 3.6, "#FFE4B0", 0.07); s.position.set(-W / 2 + 0.35, 3.3, z); s.rotation.z = -0.85; root.add(s); }
  const b = new Bag();
  for (const [y, h, d, m] of [[H - 0.12, 0.22, 0.16, cream], [H - 0.3, 0.06, 0.09, brass], [1.63, 0.07, 0.1, walD]] as const) { b.box(W - 0.4, h, d, m, [0, y, -Dp / 2 + d / 2 + 0.02]); b.box(W - 0.4, h, d, m, [0, y, Dp / 2 - d / 2 - 0.02]); b.box(d, h, Dp - 0.8, m, [W / 2 - d / 2 - 0.02, y, 0]); }
  for (let i = 0; i < 8; i++) { const x = -3.9 + i * 1.115; b.box(0.86, 1.06, 0.03, wal, [x, 0.86, -Dp / 2 + 0.075], [0, 0, 0], 0.012); b.box(0.86, 1.06, 0.03, wal, [x, 0.86, Dp / 2 - 0.075], [0, 0, 0], 0.012); b.box(0.03, 1.06, 0.86, wal, [W / 2 - 0.075, 0.86, x * 0.98], [0, 0, 0], 0.012); }
  for (const x of [-1.95, 1.95]) { b.box(0.34, 3.0, 0.18, cream, [x, 3.1, -Dp / 2 + 0.11], [0, 0, 0], 0.02); b.box(0.46, 0.14, 0.26, brass, [x, 4.15, -Dp / 2 + 0.15], [0, 0, 0], 0.02); }
  // dais, the bench with raised panels, chairs
  b.box(5.6, BY, 2.5, wal, [0, BY / 2, -3.2]); b.box(4.5, BT - 0.06, 0.1, wal, [0, (BT - 0.06) / 2, BZ + 0.42], [0, 0, 0], 0.01); b.box(4.7, 0.14, 0.14, walD, [0, 0.09, BZ + 0.44]); for (let i = 0; i < 5; i++) { b.box(0.7, 0.8, 0.03, walD, [-1.72 + i * 0.86, 0.68, BZ + 0.48], [0, 0, 0], 0.01); b.box(0.54, 0.64, 0.03, wal, [-1.72 + i * 0.86, 0.68, BZ + 0.492], [0, 0, 0], 0.01); } for (const s of [-1, 1]) b.box(0.1, BT - 0.07, 0.86, wal, [s * 2.2, (BT - 0.07) / 2, BZ], [0, 0, 0], 0.01); b.box(4.6, 0.02, 0.02, brass, [0, BT - 0.075, BZ + 0.485]);
  // gallery railing and pews behind Mitchell, his table
  b.box(8.6, 0.08, 0.14, wal, [0, 0.98, 2.35], [0, 0, 0], 0.02); b.box(8.6, 0.08, 0.1, walD, [0, 0.12, 2.35]); for (let i = 0; i < 40; i++) b.cyl(0.028, 0.034, 0.82, i % 8 === 0 ? walD : cream, [-4.2 + i * 0.215, 0.55, 2.35], [0, 0, 0], 12); for (const z of [3.05, 3.8]) { b.box(6.4, 0.07, 0.42, wal, [0, 0.45, z], [0, 0, 0], 0.02); b.box(6.4, 0.62, 0.06, wal, [0, 0.78, z + 0.22], [-0.1, 0, 0], 0.02); for (const x of [-3.15, 0, 3.15]) b.box(0.06, 0.45, 0.4, walD, [x, 0.225, z]); }
  root.add(b.build("court")); const bt = mesh(rbox(4.75, 0.06, 0.74, 0.02), top, [0, BT - 0.03, BZ + 0.14], root); bt.name = "bench top";
  const tb = new THREE.Group(); root.add(tb); mesh(rbox(1.7, 0.05, 0.6, 0.02), top, [0, 0.665, 0.55], tb); mesh(rbox(1.56, 0.1, 0.48, 0.02), walD, [0, 0.59, 0.55], tb); for (const x of [-0.72, 0.72]) for (const z of [0.36, 0.74]) mesh(new THREE.CylinderGeometry(0.035, 0.026, 0.55, 14), wal, [x, 0.275, z], tb);
  const paper = (t: THREE.Texture, at: V3, ry: number, p: THREE.Object3D = root) => { const e = std("#EFE9D8", 0.9), m = mesh(new THREE.BoxGeometry(0.2, 0.003, 0.28), [e, e, new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 }), e, e, e] as unknown as THREE.Material, at, p, [0, ry, 0]); m.name = "paper"; m.castShadow = false; };
  const d1 = docTex("COURT-MARTIAL", "THE CASE OF COLONEL MITCHELL", 3), d2 = docTex("COURT-MARTIAL", "VERDICT", 6, "GUILTY"); paper(d1, [-0.4, 0.695, 0.55], PI + 0.1, tb); paper(d2, [0.42, 0.695, 0.5], PI - 0.2, tb); for (const [x, r, t] of [[-0.95, 0.1, d1], [0.75, -0.12, d2], [1.55, 0.2, d1], [-1.7, -0.1, d2]] as const) paper(t, [x, BT + 0.006, BZ + 0.18], r);
  const put = async (id: string, at: V3, r = 0, s = 1) => place(root, await model(id), at, r, s);
  await put("marble_bust_01", [-2.02, BT + 0.035, BZ - 0.05], 0.4, 0.8); await put("desk_lamp_arm_01", [1.95, BT + 0.002, BZ - 0.1], -0.6, 0.8); await put("wall_clock", [0, 3.55, -Dp / 2 + 0.06], 0, 1.3); await put("potted_plant_02", [3.6, 0, -3.6], 0.4, 1.4).catch(() => null);
  const s1 = signMesh("GENERAL COURT-MARTIAL", 2.5, 0.3, { bg: "#54301B", fg: "#F2CF74", border: "#D9A93F" }); s1.position.set(0, 2.95, -Dp / 2 + 0.09); root.add(s1); const s2 = signMesh("WASHINGTON, 1925", 1.35, 0.17, { bg: "#F3EBD8", fg: "#54301B", border: "#D9A93F" }); s2.position.set(0, 2.68, -Dp / 2 + 0.085); root.add(s2);
  for (const x of [-2.75, 2.75]) { mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.7, 14), brass, [x, BY + 1.35, -4.0], root); mesh(new THREE.SphereGeometry(0.06, 18, 12), brass, [x, BY + 2.74, -4.0], root); mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.1, 24), brass, [x, BY + 0.05, -4.0], root); const g = new THREE.PlaneGeometry(0.62, 1.5, 30, 10), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, 0.06 * Math.sin(p.getX(i) * 26)); g.computeVertexNormals(); const t = usFlagTex(); t.center.set(0.5, 0.5); t.rotation = PI / 2; mesh(g, new THREE.MeshStandardMaterial({ map: t, side: THREE.DoubleSide, roughness: 0.85 }), [x + 0.33, BY + 1.85, -3.98], root); }
  // the gavel and its block
  const gav = new THREE.Group(); mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.19, 28), wal, [0, 0, 0], gav, [0, 0, 0]); for (const y of [-0.07, 0.07]) mesh(new THREE.CylinderGeometry(0.079, 0.079, 0.02, 28), brass, [0, y, 0], gav); mesh(new THREE.CylinderGeometry(0.017, 0.022, 0.36, 16), walD, [0.23, 0, 0], gav, [0, 0, PI / 2]); root.add(gav); mesh(new THREE.CylinderGeometry(0.13, 0.15, 0.05, 32), walD, [-0.36, BT + 0.027, BZ + 0.26], root); mesh(new THREE.CylinderGeometry(0.134, 0.134, 0.012, 32), brass, [-0.36, BT + 0.03, BZ + 0.26], root);
  gav.traverse((m) => { m.userData.noClear = true; }); const dust = motes(90, [6, 3, 6], [0, 2, 0], 5); root.add(dust.pts); void green;
  const chars = new THREE.Group(); chars.scale.setScalar(D_SCALE); root.add(chars);
  const seatJ = BY + 0.42, J = (i: number, x: number, z: number, o: Partial<Who> = {}): Who => ({ m: JUDGES[i], x, z, y: BY, sit: seatJ, turn: 0, face: F.stern, seed: i + 1, handR: [x - 0.2, BT + 0.07, BZ + 0.12], handL: [x + 0.2, BT + 0.07, BZ + 0.12], ...o });
  const M: Who = { m: MITCHELL, x: 0, z: 1.25, turn: PI, face: F.confident, seed: 1 }, JC = J(1, 0, -3.02), JL = J(0, -0.98, -3.12), JR = J(2, 0.62, -3.18), Mb: Who = { ...M, x: -0.1 };
  const GB = { p: [-0.42, BT + 0.3, BZ + 0.26] as V3, r: 0.16 }; let plate: THREE.Object3D; { const n = plate = signMesh("MILITARY COURT", 0.92, 0.17, { bg: "#54301B", fg: "#F2CF74", border: "#D9A93F" }); n.position.set(0.12, 0.86, BZ + 0.53); root.add(n); }
  const shots: Shot[] = [
    // 10a from the bench: Mitchell stands behind his table, head high
    { f: K.a, a: fit(balls(Mb), { az: PI + 0.42, el: 0.12, fov: 50, box: [0.22, 0.11, 0.76, 0.44] }), b: fit(balls(Mb), { az: PI + 0.24, el: 0.08, fov: 46, box: [0.19, 0.08, 0.77, 0.46] }), k: 0.4 },
    // 10b two judges stare down
    { f: K.b, a: fit([...balls(JC), ...balls(JR)], { az: -0.16, el: 0.36, fov: 48, box: [0.07, 0.16, 0.82, 0.54] }), b: fit([...balls(JC), ...balls(JR)], { az: -0.02, el: 0.31, fov: 42, box: [0.03, 0.14, 0.845, 0.555] }), k: 0.3 },
    // 10c "Guilty." the gavel falls
    { f: K.c, a: fit([...balls(JC), GB], { az: 0.16, el: 0.36, fov: 48, box: [0.05, 0.12, 0.82, 0.56] }), b: fit([...balls(JC), GB], { az: 0.06, el: 0.31, fov: 42, box: [0.04, 0.1, 0.84, 0.565] }), k: 0.3 },
    // 10d Mitchell does not bow
    { f: K.d, e: SCENES.s10[1], a: fit(balls(M), { az: PI - 0.3, el: -0.06, fov: 42, box: [0.14, 0.11, 0.72, 0.49] }), b: fit(balls(M), { az: PI - 0.12, el: -0.04, fov: 38, box: [0.12, 0.08, 0.72, 0.5] }), k: 0.3 },
  ];
  const camAt = shotCam(shots, SCENES.s10[1]), jd = JL; void jd;
  return { camAt, cuts: shots.map((s) => s.f), last: SCENES.s10[1] - 1,
    frame: (f) => { const k = shotIndex(shots, f), cam = camAt(f), cast: Actor[] = [], hit = K.c + 9, up = f < hit ? sm((f - K.c + 6) / 8) * (1 - Math.pow(Math.max(0, (f - hit + 5) / 5), 2)) : 0.12 * Math.max(0, Math.sin((f - hit) / 3.2)) * Math.exp(-(f - hit) / 6); dust.update(f); plate!.position.x = k === 2 ? -0.13 : 0.3; s2.visible = k === 0;
      const gx = -0.36, gy = BT + 0.15 + 0.42 * up, gz = BZ + 0.26, a = -0.75 * up; gav.position.set(gx, gy, gz); gav.rotation.set(0, 0.55, a); const h = new THREE.Vector3(0.36, 0, 0).applyEuler(gav.rotation).add(gav.position);
      if (k === 0) cast.push(person({ ...Mb, handR: [-0.1 + 0.22, 0.76, 0.72], handL: [-0.1 - 0.16, 0.76, 0.76], face: F.level, over: { mouth: "line" } }, f));
      else if (k === 1) cast.push(person({ ...JC, handR: [h.x, h.y, h.z] }, f), person({ ...JR, handR: [0.48, BT + 0.08, BZ + 0.14], handL: [0.78, BT + 0.08, BZ + 0.12] }, f));
      else if (k === 2) cast.push(person({ ...JC, handR: [h.x, h.y, h.z], lean: f > hit - 5 ? 0.12 : 0.02, face: F.angry }, f));
      else cast.push(person({ ...M, arms: "rest", face: { ...F.level, brows: { ang: 0.2, height: 0.026 } }, over: { mouth: "frown" }, tilt: 0.02 * Math.sin(f / 12) }, f));
      return { cam, cast, keep: [], light: [-0.6, 0.66, 0.42], chars, shadow: "#3A2A24", shadowStrength: 0.34, site: { color: "#FFF6E6", ambient: "#FFFAF2" }, minFace: 0.045 }; } };
};
