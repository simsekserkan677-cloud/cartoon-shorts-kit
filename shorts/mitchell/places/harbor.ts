// SCENE 12 · PEARL HARBOR, SUNDAY MORNING, DECEMBER 7, 1941. The quay and the signal tower, battleships at their moorings, far planes, then smoke.
// NO violence, NO wounded (user brief): only distant smoke, water spouts and astonished faces.
import * as THREE from "three";
import { hdr, model, pbr, place } from "../../goddard/lib/assets";
import { mesh, mug, rand, rbox, std } from "../../goddard/lib/set";
import { canvasTex, newspaper, signMesh } from "../../goddard/lib/paper";
import { D_SCALE, keyLight, setEnv, type Actor, type Keep, type Place } from "../lib/stage";
import { F, SAILORS, type Extras } from "../lib/chars";
import { fit, shotCam, shotIndex, type Ball, type Shot } from "../lib/shot";
import { balls, person, runner, sm, type Who } from "../lib/acting";
import { battleship } from "../lib/ship";
import { zero } from "../lib/bomber";
import { usFlagTex } from "../lib/art";
import { gulls, ocean, smokeColumn, spout } from "../lib/sea";
import { Bag } from "../lib/bag";
import type { V3 } from "../../../kit/character/skeleton";
import { SCENES, wf } from "../timing";
const PI = Math.PI, Q = 1.6, TW = 22;             // quay and tower deck heights
const K = { a: SCENES.s12[0], b: wf(115) + 2, c: wf(118) - 4, d: wf(121) - 3, e: wf(124) - 2, f: wf(129) - 2, g: wf(133) - 3, h: wf(136) - 3, i: wf(137) - 3 };

export const buildHarbor = async (scene: THREE.Scene, gl: THREE.WebGLRenderer): Promise<Place> => {
  const root = new THREE.Group(); scene.add(root);
  const [conc, planks, env] = await Promise.all([pbr("concrete_pavement", { rep: 3, w: 60, h: 14, tint: "#F6EEDF" }), pbr("weathered_planks", { rep: 2, w: 4, h: 3, tint: "#FFF0D0" }), hdr("kloofendal_48d_partly_cloudy_puresky_4k")]);
  setEnv(scene, gl, env, { intensity: 0.95, background: true, bgIntensity: 1.0, rotY: 3.6 }); gl.toneMappingExposure = 1.08; scene.fog = new THREE.Fog("#D3E4EC", 350, 2200);
  const KL = keyLight(scene, { dir: [-0.55, 0.72, 0.6], color: "#FFF0D2", intensity: 3.0, size: 7, mapSize: 4096 }); scene.add(new THREE.HemisphereLight("#E2F0FF", "#5F8A94", 0.95));
  const sea = ocean({ k: 0.55, deep: "#14688A", light: "#3FC0C4", foam: 0.5 }); root.add(sea.mesh);
  const white = std("#F4F1E8", 0.6), dark = std("#33373D", 0.6, 0.3), yellow = std("#F2C64B", 0.6), red = std("#C8372C", 0.65), rope = std("#CDB27C", 0.9), steel = std("#9AA5AE", 0.45, 0.4), wood = std("#8A5F3A", 0.75), g1 = std("#5E9A54", 1), g2 = std("#7FB08A", 1), g3 = std("#A3C4B4", 1);
  // green hills of the island, far shore with palms, tanks and sheds
  for (let i = 0; i < 9; i++) { const m = mesh(new THREE.SphereGeometry(1, 40, 20), i % 2 ? g2 : g3, [-1000 + i * 250, -30, -1500 - 120 * (i % 3)], root); m.scale.set(300, 190 + 70 * (i % 3), 160); m.castShadow = false; } { const m = mesh(new THREE.BoxGeometry(2600, 5, 60), g1, [0, 0, -720], root); m.castShadow = false; const b = new Bag(); for (let i = 0; i < 60; i++) { const x = -560 + i * 19, z = -690; if (i % 5 === 0) b.cyl(13, 13, 14, white, [x, 9, z], [0, 0, 0], 28); else if (i % 5 === 2) b.box(30, 11, 16, i % 2 ? steel : std("#D9C7A0", 0.8), [x, 8, z]); else { b.cyl(0.6, 1, 16, wood, [x, 10, z + 8], [0, 0, 0], 8); b.add(new THREE.IcosahedronGeometry(7, 1), g1, [x, 20, z + 8], [0, 0, 0], [1, 0.5, 1]); } } root.add(b.build("shore")); }
  // battleship row
  const SP: [number, number, number][] = [[-34, -120, 0.42], [24, -178, 0.3], [-46, -262, 0.36], [62, -300, 0.24]], tripod = (b: Bag, x: number) => { for (let k = 0; k < 3; k++) { const a = (k / 3) * PI * 2; b.bar([x + Math.cos(a) * 3.4, 10, Math.sin(a) * 3.4], [x + Math.cos(a) * 0.8, 34, Math.sin(a) * 0.8], 0.38, steel, 10); } b.box(6, 3, 6, steel, [x, 35, 0], [0, 0, 0], 0.4); b.box(6.2, 0.8, 6.2, dark, [x, 35.4, 0], [0, 0, 0], 0.2); b.box(5, 2.2, 5, steel, [x, 38, 0], [0, 0, 0], 0.4); };
  const fleet = SP.map(([x, z, a]) => { const g = new THREE.Group(), h = battleship({ hull: "#7C8894", upper: "#97A3AE", boot: "#7E2D2A" }); g.add(h); const b = new Bag(); tripod(b, 26); tripod(b, -24); g.add(b.build("masts")); g.position.set(x, 0, z); g.rotation.y = -PI / 2 + a; g.traverse((m) => { m.userData.noClear = true; m.userData.zTol = 0.0001; }); root.add(g); return g; });
  const smokes = SP.map(([x, z], i) => { const s = smokeColumn(95 + 20 * (i % 2), i % 2 ? "#4A474F" : "#3A383F", i * 3 + 1, 32, [0.35, 0.1]); s.g.position.set(x, 14, z); root.add(s.g); return s; }), spouts = [0, 1, 2, 3].map((i) => { const s = spout(36 + 8 * i, i + 2); s.g.position.set([-6, -70, 50, 4][i], 0, [-140, -170, -190, -250][i]); root.add(s.g); return s; });
  const planes = Array.from({ length: 9 }, () => { const p = zero(); p.g.scale.setScalar(1.7); root.add(p.g); return p; }), birds = gulls(6, [2, 9, -10], 12, 1.2); root.add(birds.g);

  // ---------------- the quay ----------------
  const quay = new THREE.Group(); root.add(quay); { const t = mesh(new THREE.BoxGeometry(60, 1.9, 14), conc, [0, Q - 0.95, 5], quay); t.name = "quay"; const b = new Bag(); b.box(60, 0.18, 0.3, yellow, [0, Q + 0.09, -1.8]); for (const x of [-4.6, -1.35, 2.1, 5.2]) { b.cyl(0.17, 0.21, 0.42, dark, [x, Q + 0.21, -1.1], [0, 0, 0], 24); b.cyl(0.27, 0.23, 0.12, dark, [x, Q + 0.46, -1.1], [0, 0, 0], 24); for (let k = 0; k < 3; k++) b.add(new THREE.TorusGeometry(0.22, 0.035, 10, 30), rope, [x, Q + 0.12 + k * 0.068, -1.1], [PI / 2, 0, 0]); }
    for (let k = 0; k < 5; k++) b.add(new THREE.TorusGeometry(0.36, 0.036, 10, 34), rope, [0.95, Q + 0.04 + k * 0.068, 2.1], [PI / 2, 0, 0]);
    // the harbour office hut
    b.box(2.9, 2.7, 2, std("#EAD9B4", 0.8), [-3.55, Q + 1.35, 1.2]); b.box(3.3, 0.12, 2.6, red, [-3.55, Q + 2.78, 1.3], [0.06, 0, 0]); b.box(0.86, 1.9, 0.06, std("#2F6B8A", 0.6), [-2.75, Q + 0.96, 2.22], [0, 0, 0], 0.02); b.box(1.0, 2.0, 0.05, white, [-2.75, Q + 1.0, 2.2], [0, 0, 0], 0.01); for (let i = 0; i < 9; i++) b.box(2.93, 0.02, 2.03, std("#C9B48A", 0.85), [-3.55, Q + 0.28 + i * 0.29, 1.2]); quay.add(b.build("quay parts"));
    const put = async (id: string, x: number, z: number, r = 0, s = 1, y = 0) => place(quay, await model(id), [x, Q + y, z], r, s); await put("wooden_crate_01", 1.75, 0.35, 0.3, 1.0); await put("wooden_crate_02", 2.6, -0.1, -0.3, 1.1); await put("Barrel_01", 3.3, 0.4, 0.3); await put("Barrel_01", -1.75, -0.6, 1.3); await put("wooden_crate_02", -0.35, 2.3, 0.5, 0.7); await put("Lantern_01", 1.75, 0.35, 0.4, 0.9, 0.82); await put("lifebuoy", -4.35, 2.32, 0, 1, 1.0); place(quay, await model("wall_clock"), [-3.75, Q + 1.95, 2.24], 0, 1.35); await put("painted_wooden_bench", 1.5, -0.75, 0, 1); await put("street_lamp_01", 4.4, -0.7, 0, 1); }
  const board = new THREE.Group(); { const s = signMesh("PEARL HARBOR", 1.7, 0.34, { bg: "#23407C", fg: "#FFFFFF", border: "#FFFFFF" }), s2 = signMesh("SUNDAY, DECEMBER 7, 1941", 1.7, 0.22, { bg: "#F6F2E4", fg: "#23304E", border: "#23304E" }), g = board; g.position.set(0.95, Q, -1.0); quay.add(g); for (const x of [-0.75, 0.75]) mesh(rbox(0.08, 2.45, 0.08, 0.02), wood, [x, 1.22, 0], g); mesh(rbox(1.8, 0.68, 0.05, 0.02), wood, [0, 2.1, 0.02], g); s.position.set(0, 2.23, 0.075); s2.position.set(0, 1.92, 0.075); g.add(s, s2); }
  { const c = signMesh("HARBOR OFFICE", 1.5, 0.2, { bg: "#F6F2E4", fg: "#23304E", border: "#23304E" }); c.position.set(-3.55, Q + 2.5, 2.24); quay.add(c); }
  // ---------------- the signal tower ----------------
  const tower = new THREE.Group(), TX = 26; tower.position.set(TX, TW, 3); root.add(tower); { const b = new Bag(); b.box(4.4, 0.18, 3.6, planks, [0, -0.09, 0.4]); for (const s of [-1, 1]) for (const z of [-1.2, 2]) b.bar([s * 2, -0.15, z], [s * 3, -TW, z * 1.4], 0.12, steel, 10); for (let i = -2; i <= 2; i++) b.cyl(0.035, 0.035, 1.05, white, [i * 1.05, 0.52, -1.3], [0, 0, 0], 12); for (const s of [-1, 1]) for (const z of [-0.3, 0.8, 1.9]) b.cyl(0.035, 0.035, 1.05, white, [s * 2.1, 0.52, z], [0, 0, 0], 12); for (const y of [0.4, 0.75, 1.07]) { b.bar([-2.1, y, -1.3], [2.1, y, -1.3], y > 1 ? 0.045 : 0.02, y > 1 ? yellow : white, 10); for (const s of [-1, 1]) b.bar([s * 2.1, y, -1.3], [s * 2.1, y, 2], y > 1 ? 0.045 : 0.02, y > 1 ? yellow : white, 10); } b.cyl(0.05, 0.06, 5, white, [-1.75, 2.5, -1.05], [0, 0, 0], 14); b.cyl(0.05, 0.08, 1.1, dark, [1.15, 0.55, -0.85], [0, 0, 0], 16); b.cyl(0.26, 0.26, 0.34, steel, [1.15, 1.3, -0.85], [PI / 2, 0, 0.4], 28); b.cyl(0.23, 0.23, 0.02, std("#FFF6C8", 0.2, 0, { emissive: "#FFE9A0", emissiveIntensity: 0.6 }), [1.08, 1.3, -0.66], [PI / 2, 0, 0.4], 28); tower.add(b.build("tower")); const s = signMesh("SIGNAL TOWER", 1.3, 0.2, { bg: "#23407C", fg: "#FFFFFF", border: "#FFFFFF" }); s.position.set(-0.1, 0.58, -1.24); tower.add(s); }
  const flag = mesh(new THREE.PlaneGeometry(1.5, 0.85, 18, 6), new THREE.MeshStandardMaterial({ map: usFlagTex(), side: THREE.DoubleSide, roughness: 0.85 }), [-0.98, 4.4, -1.05], tower), fb = flag.geometry.attributes.position.clone();
  // props in hands: a mug, a mop, the old newspaper
  const cup = mug("#F4F1E8"); root.add(cup); const mop = new THREE.Group(); { const b = new Bag(); b.bar([0, 0.1, 0], [0, 1.45, 0], 0.018, wood, 12); b.box(0.24, 0.05, 0.08, steel, [0, 0.12, 0], [0, 0, 0], 0.01); for (let i = 0; i < 14; i++) b.bar([-0.1 + i * 0.0155, 0.11, 0], [-0.15 + i * 0.023, 0.01, 0.07 * Math.sin(i * 2.1)], 0.012, white, 6); mop.add(b.build("mop")); } root.add(mop); for (const o of [cup, mop]) o.traverse((m) => { m.userData.noClear = true; });
  const pt = canvasTex(newspaper({ masthead: "The Times", date: "SAN ANTONIO, SEPTEMBER 1925", headline: ["MITCHELL", "WARNS AMERICA"], sub: "“The attack will come from the air,” says the flying officer", seed: 9, photo: "none", tint: "#EADFC2" })), e0 = std("#EFE9D8", 0.9), news = mesh(new THREE.BoxGeometry(0.6, 0.84, 0.004), [e0, e0, e0, e0, new THREE.MeshStandardMaterial({ map: pt, roughness: 0.9, emissive: "#ffffff", emissiveMap: pt, emissiveIntensity: 0.14 }), std("#3A3440", 0.9)] as unknown as THREE.Material, [0, 0, 0], root); news.userData.paper = true; news.userData.noClear = true; news.name = "newspaper";

  const chars = new THREE.Group(); chars.scale.setScalar(D_SCALE); root.add(chars); const [SA, SB, SC, SD] = SAILORS;
  const P = (m: Who["m"], x: number, z: number, o: Partial<Who> = {}): Who => ({ m, x, z, y: Q, turn: 0, face: F.confident, ...o });
  const A1 = P(SA, 0.0, 0.5, { seed: 1, turn: 0.3 }), B1 = P(SB, -0.42, 0.1, { seed: 2, turn: 0.15 }), C1 = P(SC, 0.1, 0.4, { seed: 3, turn: 0.1 }), D1: Who = { m: SD, x: TX - 0.15, z: 3.1, y: TW, turn: 0.1, face: F.up, seed: 4 }, E1 = P(SA, -3.1, 4.7, { seed: 5, turn: 0.35 }), E2 = P(SC, -2.05, 3.7, { seed: 6, turn: 0.35 }), F1 = P(SB, 0.2, 0.3, { seed: 7 }), G1 = P(SD, -0.4, 0.55, { seed: 8 }), G2 = P(SA, 0.62, -0.1, { seed: 9 }), H1 = P(SC, 0.1, 0.4, { seed: 10 }), I1 = P(SB, -0.4, 0.4, { seed: 11, turn: 0.1 });
  const SIGN: Ball[] = [{ p: [0.35, Q + 2.1, -1], r: 0.36 }, { p: [1.55, Q + 2.1, -1], r: 0.36 }], NP: V3 = [0.3, Q + 1.24, 0.74], NB: Ball[] = [{ p: [NP[0] + 0.18, NP[1] + 0.3, NP[2]], r: 0.14 }, { p: [NP[0] + 0.18, NP[1] - 0.12, NP[2]], r: 0.14 }], CLOCK: Ball = { p: [-3.75, Q + 2.0, 2.24], r: 0.3 };
  const shots: Shot[] = [
    // 12a a quiet morning: a sailor mops the quay
    { f: K.a, a: fit(balls(A1), { az: 0.3, el: 0.06, fov: 50, box: [0.14, 0.2, 0.6, 0.46] }), b: fit(balls(A1), { az: 0.14, el: 0.05, fov: 46, box: [0.13, 0.17, 0.62, 0.48] }), k: 0.4 },
    // 12b coffee by the harbour sign: SUNDAY, DECEMBER 7, 1941
    { f: K.b, a: fit([...balls(B1), ...SIGN], { az: -0.22, el: 0.0, fov: 48, box: [0.08, 0.11, 0.84, 0.54] }), b: fit([...balls(B1), ...SIGN], { az: -0.06, el: 0.0, fov: 44, box: [0.07, 0.1, 0.84, 0.54] }), k: 0.4 },
    // 12c planes in the sky
    { f: K.c, a: fit(balls(C1), { az: 0.12, el: -0.22, fov: 56, box: [0.12, 0.28, 0.62, 0.515] }), b: fit(balls(C1), { az: -0.02, el: -0.16, fov: 52, box: [0.12, 0.27, 0.64, 0.51] }), k: 0.4 },
    // 12d from the signal tower over the whole harbour
    { f: K.d, a: fit(balls(D1), { az: -0.3, el: 0.36, fov: 56, box: [0.12, 0.26, 0.56, 0.52] }), b: fit(balls(D1), { az: -0.12, el: 0.3, fov: 52, box: [0.12, 0.25, 0.58, 0.53] }), k: 0.4 },
    // 12e two sailors run past the office clock
    { f: K.e, a: fit([...balls(E1), ...balls(E2), CLOCK], { az: 0.42, el: 0.02, fov: 52, box: [0.09, 0.11, 0.8, 0.52] }), b: fit([...balls(E1), ...balls(E2), CLOCK], { az: 0.3, el: 0.04, fov: 48, box: [0.09, 0.1, 0.8, 0.52] }), k: 0.4 },
    // 12f battleship after battleship: smoke along the row
    { f: K.f, a: fit(balls(F1), { az: 0.34, el: 0.1, fov: 52, box: [0.34, 0.24, 0.79, 0.51] }), b: fit(balls(F1), { az: -0.1, el: 0.08, fov: 48, box: [0.33, 0.22, 0.79, 0.51] }), k: 0.5 },
    // 12g two gaping sailors
    { f: K.g, a: fit([...balls(G1), ...balls(G2)], { az: -0.2, el: 0.04, fov: 48, box: [0.09, 0.14, 0.8, 0.5] }), b: fit([...balls(G1), ...balls(G2)], { az: -0.04, el: 0.03, fov: 44, box: [0.09, 0.12, 0.8, 0.51] }), k: 0.3 },
    // 12h "the air": low, a face against the sky
    { f: K.h, a: fit(balls(H1), { az: 0.28, el: -0.16, fov: 48, box: [0.12, 0.2, 0.72, 0.52] }), b: fit(balls(H1), { az: 0.14, el: -0.12, fov: 44, box: [0.12, 0.18, 0.74, 0.52] }), k: 0.4 },
    // 12i the old newspaper: Mitchell had warned them
    { f: K.i, e: SCENES.s12[1], a: fit([...balls(I1), ...NB], { az: 0.06, el: 0.05, fov: 46, box: [0.08, 0.11, 0.82, 0.53] }), b: fit([...balls(I1), ...NB], { az: 0.0, el: 0.04, fov: 41, box: [0.08, 0.1, 0.82, 0.53] }), k: 0.3 },
  ];
  const camAt = shotCam(shots, SCENES.s12[1]), wide: Extras = { eyes: "wide", mouth: "gape" };
  return { camAt, cuts: shots.map((s) => s.f), last: SCENES.s12[1] - 1,
    frame: (f) => { const k = shotIndex(shots, f), r = f - shots[k].f, cam = camAt(f), cast: Actor[] = [], keep: Keep[] = [], war = k >= 4; sea.update(f); birds.update(f); birds.g.visible = k < 2; fleet.forEach((g, i) => { g.position.y = 0.15 * Math.sin(f / 25 + i); });
      for (let i = 0; i < fb.count; i++) { const x = fb.getX(i) + 0.75; flag.geometry.attributes.position.setZ(i, 0.09 * x * Math.sin(x * 5 - f / 4)); } flag.geometry.attributes.position.needsUpdate = true; flag.geometry.computeVertexNormals();
      quay.visible = k !== 3; tower.visible = k === 3; KL.aim(k === 3 ? [TX, TW + 0.8, 3] : k === 4 ? [-2.8, Q + 0.8, 3.6] : [0, Q + 0.8, 0]); cup.visible = k === 1; mop.visible = k === 0; board.visible = k === 1; news.visible = k === 8;
      smokes.forEach((s, i) => s.update(f + i * 50, !war ? 0 : k === 4 ? (i < 2 ? 0.8 : 0) : i < 3 || k > 5 ? 1 : sm((f - K.f) / 30))); spouts.forEach((s, i) => s.update(k === 4 || k === 5 ? ((r + 12 + i * 17) % 80) / 30 : -1));
      // the aeroplanes: far V formations
      planes.forEach((p, i) => { p.g.visible = false; p.spin(f * 2 + i); const row = Math.ceil(i / 2), sd = i % 2 ? 1 : -1; if (k === 2 || k === 7 || k === 5) { p.g.visible = k !== 5 || i < 3; const u = r / 60, dz = k === 2 ? -118 + 46 * u : -95 + 40 * u, x0 = k === 5 ? -10 : k === 7 ? -14 : 6; p.g.position.set(x0 + sd * row * 13 - 8 * u, (k === 5 ? 52 : k === 2 ? 58 : 52) + row * 2.2 + Math.sin(f / 9 + i), dz - row * 9 - (k === 5 ? 60 : 0)); p.g.rotation.set(0.05 * Math.sin(f / 10 + i), -PI / 2 + 0.12, -0.05, "YXZ"); }
        else if (k === 3 && i < 5) { p.g.visible = true; p.g.position.set(TX + 34 - 0.55 * r + sd * row * 11, TW - 2 + row * 2, -62 - row * 8 + 0.1 * r); p.g.rotation.set(0.12, PI + 0.18, 0.02, "YXZ"); } });
      if (k === 0) { const sw = 0.13 * Math.sin(r / 4.5), hx = A1.x + 0.3; mop.position.set(hx + 0.12 + sw, Q, A1.z + 0.62); mop.rotation.set(-0.16, 0, 0.12 + sw * 0.6); mop.updateMatrixWorld(); const a = mop.localToWorld(new THREE.Vector3(0, 1.0, 0)), b = mop.localToWorld(new THREE.Vector3(0, 0.72, 0)); cast.push(person({ ...A1, handR: [b.x, b.y, b.z + 0.02], handL: [a.x, a.y, a.z + 0.02], lean: 0.08, over: { mouth: "smile", eyes: "happy" } }, f)); }
      else if (k === 1) { const lift = 0.05 * Math.sin(r / 9); cup.position.set(B1.x - 0.3, Q + 0.86 + lift, B1.z + 0.36); cast.push(person({ ...B1, handR: [B1.x - 0.24, Q + 0.88 + lift, B1.z + 0.34], arms: "rest", over: { mouth: "smile" }, tilt: 0.05 * Math.sin(r / 9) }, f)); keep.push({ p: [0.12, Q + 2.23, -0.92], name: "PEARL L", must: true }, { p: [1.78, Q + 2.23, -0.92], name: "PEARL R", must: true }); }
      else if (k === 2) { const up = sm((r - 4) / 6); cast.push(person({ ...C1, face: F.up, arms: "rest", ...(up > 0.05 ? { handL: [C1.x + 0.42, Q + 0.7 + 0.62 * up, C1.z + 0.12] as V3, pointL: [C1.x + 3, Q + 9, C1.z - 12] as V3 } : {}), over: r < 8 ? { mouth: "line", eyes: "dot" } : { eyes: "wide", mouth: "gape", finger: 1.4 } }, f)); }
      else if (k === 3) cast.push(person({ ...D1, arms: "cheeks", over: { ...wide, sweat: 1 } }, f));
      else if (k === 4) { cast.push(runner({ ...E1, over: { eyes: "wide", mouth: "wavy", sweat: 1 }, face: F.up }, f), runner({ ...E2, over: wide, face: F.up }, f)); }
      else if (k === 5) cast.push(person({ ...F1, turn: 0.2, arms: "cheeks", face: F.up, over: wide }, f));
      else if (k === 6) cast.push(person({ ...G1, arms: "belly", face: F.up, over: { eyes: "wide", mouth: "wavy", sweat: 1 } }, f), person({ ...G2, arms: "cheeks", face: F.up, over: wide }, f));
      else if (k === 7) cast.push(person({ ...H1, arms: "chin", face: F.up, over: { eyes: "wide", mouth: "gape", sweat: 1 }, tilt: 0.05 }, f));
      else { const j = 0.006 * Math.sin(f / 4); news.position.set(NP[0], NP[1] + j, NP[2]); news.rotation.set(-0.02, -0.02, 0.03 * Math.sin(f / 11)); cast.push(person({ ...I1, handL: [NP[0] - 0.29, NP[1] - 0.2 + j, NP[2] + 0.03], arms: "chin", handR: [I1.x - 0.3, Q + 0.75, I1.z + 0.24], face: F.up, over: { eyes: "wide", mouth: "wavy" } }, f)); keep.push({ p: [NP[0] - 0.27, NP[1] + 0.16, NP[2]], name: "headline L", must: true }, { p: [NP[0] + 0.27, NP[1] + 0.16, NP[2]], name: "headline R", must: true }); }
      return { cam, cast, keep, light: [-0.55, 0.72, 0.6], chars, shadow: "#2A3A48", shadowStrength: 0.32, site: { color: "#FFF8EC", ambient: "#F8FCFF" }, minFace: 0.045 }; } };
};
