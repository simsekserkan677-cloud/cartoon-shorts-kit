// SCENES 6, 13 · THE AIRFIELD. 6 (1921): grass field, a line of Martin bombers, pilots run to them, Mitchell takes off in the nose cockpit.
// 13 (1941): the concrete apron with the new B-25, "MITCHELL" on its nose, smiling pilots; the old admirals on the reviewing stand, ashamed.
import * as THREE from "three";
import { hdr, model, pbr, place } from "../../goddard/lib/assets";
import { mesh, rand, rbox, std } from "../../goddard/lib/set";
import { signMesh } from "../../goddard/lib/paper";
import { D_SCALE, keyLight, setEnv, type Actor, type Keep, type Place } from "../lib/stage";
import { ADMIRALS, CHIEF, F, MITCHELL, PILOTS, aged } from "../lib/chars";
import { fit, shotCam, shotIndex, type Shot } from "../lib/shot";
import { balls, mixV, person, runner, sm, type Who } from "../lib/acting";
import { b25, B25_Y, martin, MARTIN_WELL } from "../lib/bomber";
import { usFlagTex } from "../lib/art";
import { gulls } from "../lib/sea";
import { Bag } from "../lib/bag";
import type { V3 } from "../../../kit/character/skeleton";
import { SCENES, wf } from "../timing";

const PI = Math.PI, MY = 2.6;                        // height of a parked Martin's centre line
const K = { a: SCENES.s06[0], b: wf(65) - 1, a13: SCENES.s13[0], b13: wf(143) + 6, c13: wf(147) - 2, d13: wf(149) - 6, e13: wf(150) - 1, f13: wf(152) - 3 };

export const buildAirfield = async (scene: THREE.Scene, gl: THREE.WebGLRenderer): Promise<Place> => {
  const root = new THREE.Group(); scene.add(root); const land = new THREE.Group(), apron = new THREE.Group(); root.add(land, apron);
  const [grass, conc, iron, brick, env] = await Promise.all([pbr("sparse_grass", { rep: 3, w: 500, h: 260, tint: "#D6FF9A" }), pbr("concrete_pavement", { rep: 5, w: 160, h: 90, tint: "#F4EFE4" }), pbr("corrugated_iron", { rep: 2.4, w: 26, h: 8, tint: "#D8E2E4" }), pbr("weathered_planks", { rep: 2, w: 8, h: 4, tint: "#F0D8B0" }), hdr("kloofendal_48d_partly_cloudy_puresky_4k")]);
  setEnv(scene, gl, env, { intensity: 0.95, background: true, bgIntensity: 1.0, rotY: 0.6 }); gl.toneMappingExposure = 1.08; scene.fog = new THREE.Fog("#CFE2EC", 120, 900);
  const KL = keyLight(scene, { dir: [0.55, 0.75, 0.62], color: "#FFF0D2", intensity: 3.1, size: 8, mapSize: 4096 }); scene.add(new THREE.HemisphereLight("#E4F1FF", "#7D8A56", 0.95));
  const flat = (w: number, d: number, m: THREE.Material, at: V3, p: THREE.Object3D, n: string) => { const g = new THREE.PlaneGeometry(w, d); g.rotateX(-PI / 2); const o = mesh(g, m, at, p); o.name = n; o.castShadow = false; return o; };
  flat(500, 260, grass, [0, 0, 0], land, "grass"); flat(700, 500, std("#7FA653", 0.95), [0, -0.05, 0], land, "far grass");
  const white = std("#F4F1E8", 0.7), dark = std("#33373D", 0.6, 0.2), wood = std("#8A5F3A", 0.75), red = std("#C8372C", 0.65), blue = std("#2B4A8C", 0.65);
  // hangars with curved roofs, wide open doors and lit inside
  const hangar = (p: THREE.Object3D, x: number, z: number, w: number, title: string, bg: string) => { const g = new THREE.Group(); g.position.set(x, 0, z); p.add(g); const d = 22, h = 7; for (const s of [-1, 1]) { mesh(new THREE.BoxGeometry(0.3, h, d), iron, [s * w / 2, h / 2, -d / 2], g); mesh(new THREE.BoxGeometry(w * 0.16, h - 0.1, 0.25), iron, [s * w * 0.41, h / 2, 0.2], g); }
    const sh = new THREE.Shape(); sh.moveTo(-w / 2 - 0.3, h); sh.quadraticCurveTo(0, h + w * 0.34, w / 2 + 0.3, h); sh.lineTo(-w / 2 - 0.3, h); const rf = new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: false, curveSegments: 24 }); mesh(rf, std("#9AA7A6", 0.7, 0.15), [0, 0, -d], g); const sh2 = new THREE.Shape(); sh2.moveTo(-w / 2 - 0.5, h - 0.15); sh2.quadraticCurveTo(0, h + w * 0.36, w / 2 + 0.5, h - 0.15); sh2.lineTo(w / 2 + 0.3, h - 0.3); sh2.quadraticCurveTo(0, h + w * 0.31, -w / 2 - 0.3, h - 0.3); mesh(new THREE.ExtrudeGeometry(sh2, { depth: 0.5, bevelEnabled: false, curveSegments: 24 }), white, [0, 0.12, 0.05], g);
    mesh(new THREE.BoxGeometry(w, h, 0.2), std("#5A6468", 0.9), [0, h / 2, -d + 0.4], g); const s = signMesh(title, w * 0.62, w * 0.075, { bg, fg: "#FFFFFF", border: "#FFFFFF" }); s.position.set(0, h + 0.55, 0.75); g.add(s); return g; };
  hangar(land, -14, -30, 20, "BOMBER SQUADRON", "#2B4A8C"); hangar(land, 12, -30, 20, "FLYING FIELD", "#C8372C"); hangar(land, 38, -30, 20, "HANGAR 3", "#2B4A8C"); hangar(land, -40, -30, 20, "HANGAR 1", "#C8372C"); hangar(land, 64, -30, 20, "HANGAR 4", "#C8372C");
  // tree line and hills
  { const b = new Bag(), t1 = std("#5C8A3E", 0.95), t2 = std("#48773A", 0.95), tr = std("#6B4A2E", 0.9); for (let i = 0; i < 90; i++) { const x = -190 + i * 4.3 + 2 * rand(i), z = -66 - 10 * rand(i * 3), s = 2.6 + 2.4 * rand(i * 7); b.cyl(0.25, 0.35, s, tr, [x, s / 2, z], [0, 0, 0], 8); for (let k = 0; k < 3; k++) b.add(new THREE.IcosahedronGeometry(s * (0.75 - k * 0.12), 1), k % 2 ? t1 : t2, [x + (rand(i + k) - 0.5) * s * 0.7, s * (1.1 + k * 0.42), z + (rand(i * 2 + k) - 0.5) * s * 0.6]); } land.add(b.build("trees")); const h1 = std("#7FA98A", 1), h2 = std("#93B8A6", 1); for (let i = 0; i < 7; i++) { const m = mesh(new THREE.SphereGeometry(1, 32, 16), i % 2 ? h1 : h2, [-260 + i * 85, -6, -200 - 20 * (i % 3)], land); m.scale.set(80, 26 + 8 * (i % 3), 30); } }
  // grass tufts and daisies near the runners
  const tufts = new THREE.Group(); land.add(tufts); { const g = new THREE.ConeGeometry(0.009, 0.09, 4), gm = std("#55803A", 0.95), im = new THREE.InstancedMesh(g, gm, 5200), dm = new THREE.InstancedMesh(new THREE.SphereGeometry(0.014, 8, 6), white, 420), o = new THREE.Object3D(); for (let i = 0; i < 5200; i++) { const c = Math.floor(i / 9); o.position.set(-12 + 26 * rand(c) + 0.09 * (rand(i) - 0.5), 0.05, -3 + 11 * rand(c * 1.7) + 0.09 * (rand(i * 3) - 0.5)); o.rotation.set(0.7 * (rand(i * 5) - 0.5), 0, 0.7 * (rand(i * 7) - 0.5)); o.scale.setScalar(0.7 + 0.8 * rand(i * 9)); o.updateMatrix(); im.setMatrixAt(i, o.matrix); if (i < 420) { o.position.set(-12 + 26 * rand(i * 2.3), 0.08, -3 + 11 * rand(i * 4.1)); o.updateMatrix(); dm.setMatrixAt(i, o.matrix); } } for (const m of [im, dm]) { m.receiveShadow = true; m.userData.noClear = true; m.raycast = () => {}; m.frustumCulled = false; tufts.add(m); } }
  // windsock, crates, drums, fences
  const sock = new THREE.Group(); { const b = new Bag(); b.cyl(0.07, 0.09, 8, white, [8, 4, -16], [0, 0, 0], 14); land.add(b.build("pole")); for (let i = 0; i < 5; i++) mesh(new THREE.CylinderGeometry(0.42 - i * 0.055, 0.42 - (i + 1) * 0.055, 0.62, 24, 1, true), std(i % 2 ? "#FFFFFF" : "#E2532F", 0.8, 0, { side: THREE.DoubleSide }), [0.35 + i * 0.62, -0.05 * i * i, 0], sock, [0, 0, PI / 2 + 0.05 * i]); sock.position.set(8, 7.9, -16); land.add(sock); }
  const put = async (p: THREE.Object3D, id: string, at: V3, r = 0, s = 1) => place(p, await model(id), at, r, s);
  const old = new THREE.Group(); land.add(old); const parked = [-22, 2, 26].map((x, i) => { const p = martin(String(i + 2)); p.g.position.set(x, MY, -9); p.g.rotation.y = -PI / 2 + 0.35; old.add(p.g); return p; });
  for (const [x, z] of [[-6, -2.6], [7, -2.2], [15.5, -3], [-14, -2.4]]) { await put(old, "Barrel_01", [x, 0, z], x); await put(old, "Barrel_01", [x + 0.75, 0, z - 0.4], x + 1); await put(old, "wooden_crate_01", [x + 1.9, 0, z + 0.1], 0.3, 1.1); await put(old, "metal_jerrycan_green", [x + 1.2, 0, z + 0.55], 0.6); }
  const lead = martin("7"), wing2 = martin("8"); root.add(lead.g, wing2.g);

  // ---------------- 1941: the apron and the B-25 ----------------
  flat(160, 90, conc, [0, 0.03, 20], apron, "concrete"); { const y = std("#F2C64B", 0.8); for (let i = -6; i < 9; i++) flat(2.4, 0.16, y, [i * 4, 0.036, 9.2], apron, "line"); }
  const plane = b25(); plane.g.position.set(0, B25_Y + 0.03, 0); apron.add(plane.g); const second = b25(); second.g.position.set(20, B25_Y + 0.03, -9); second.g.rotation.y = -PI / 2 - 0.55; apron.add(second.g); const fly = b25(); apron.add(fly.g);
  { const b = new Bag(); for (const [x, z] of [[1.0, 3.5], [1.0, -3.5], [5.7, 0.0]]) for (const s of [-1, 1]) b.box(0.18, 0.18, 0.5, std("#F2C64B", 0.7), [x + s * 0.62, 0.12, z]); apron.add(b.build("chocks")); }
  await put(apron, "tool_cart", [1.7, 0.03, 4.9], 0.5); await put(apron, "metal_toolbox", [5.75, 0.03, 3.3], -0.6, 1.2); await put(apron, "old_tyre", [7.6, 0.03, 0.5], 0.4); await put(apron, "wooden_crate_02", [8.3, 0.03, -0.4], 0.5, 1.2); await put(apron, "Barrel_01", [9.2, 0.03, -1.4], 0.5); await put(apron, "metal_jerrycan_green", [6.5, 0.03, 3.15], 0.9);
  // reviewing stand with bunting and flags, a second bomber behind it
  const stand = new THREE.Group(), ST: V3 = [16, 0, 8]; stand.position.set(...ST); apron.add(stand); mesh(new THREE.BoxGeometry(6, 0.5, 3), brick, [0, 0.28, 0], stand).name = "stand"; { const b = new Bag(); for (let i = -3; i <= 3; i++) b.cyl(0.04, 0.04, 1.0, white, [i * 0.95, 1.03, -1.35], [0, 0, 0], 12); b.bar([-2.9, 1.52, -1.35], [2.9, 1.52, -1.35], 0.045, white, 12); for (let i = -3; i < 3; i++) for (const [r, m, o] of [[0.46, red, 0], [0.33, white, 0.012], [0.2, blue, 0.024]] as const) b.add(new THREE.CircleGeometry(r, 28, PI, PI), m, [i * 0.95 + 0.475, 1.5, -1.3 + o]); stand.add(b.build("bunting")); for (const x of [-2.7, 2.7]) { mesh(new THREE.CylinderGeometry(0.03, 0.03, 3.4, 12), std("#D9A93F", 0.3, 0.8), [x, 2.2, -1.35], stand); } }
  const flags: THREE.Mesh[] = []; for (const x of [-2.7, 2.7]) flags.push(mesh(new THREE.PlaneGeometry(1.3, 0.75, 16, 6), new THREE.MeshStandardMaterial({ map: usFlagTex(), side: THREE.DoubleSide, roughness: 0.85 }), [x + 0.66, 3.5, -1.35], stand)); const base = flags[0].geometry.attributes.position.clone();
  const ss = signMesh("OPEN DAY: THE NEW B-25 BOMBER", 3.2, 0.26, { bg: "#2B4A8C", fg: "#FFFFFF", border: "#F2C64B" }); ss.position.set(0, 2.85, -1.3); stand.add(ss); await put(stand, "potted_plant_01", [-1.75, 0.53, -0.8], 0.4, 1).catch(() => null); 
  const birds = gulls(5, [6, 9, -8], 9, 1.1); root.add(birds.g);

  const chars = new THREE.Group(); chars.scale.setScalar(D_SCALE); root.add(chars);
  // the cast
  const RT = 0.62, R1: Who = { m: MITCHELL, x: 0.42, z: 0.75, turn: RT, face: F.confident, seed: 1, over: { mouth: "smile" } }, R2: Who = { m: PILOTS[0], x: 0.86, z: -0.5, turn: RT, face: F.confident, seed: 2, over: { mouth: "smile" } };
  const NOSE: Who = { m: MITCHELL, x: MARTIN_WELL[0].x, z: 0, y: MY - 0.24, turn: PI / 2, face: F.confident }, PIL: Who = { m: PILOTS[0], x: MARTIN_WELL[1].x, z: 0, y: MY - 0.02, turn: PI / 2, face: F.up, over: { goggles: 1, mouth: "smile" }, seed: 3 };
  const G = 0.03, P1: Who = { m: PILOTS[0], x: 5.55, z: 2.0, y: G, turn: 0.5, face: F.confident, arms: "hips", seed: 1, over: { mouth: "smile" } }, P2: Who = { m: PILOTS[2], x: 6.65, z: 1.55, y: G, turn: 0.5, face: F.confident, arms: "hips", seed: 2, over: { mouth: "smile" } };
  const NAME: { p: V3; r: number }[] = [{ p: [3.4, B25_Y + 0.03, 0.75], r: 0.27 }, { p: [5.55, B25_Y + 0.03, 0.7], r: 0.27 }];
  const Q1: Who = { m: PILOTS[1], x: 4.75, z: 2.75, y: G, turn: 0.35, face: F.confident, seed: 3 }, W1: Who = { m: PILOTS[3], x: 11.0, z: 6.0, y: G, turn: 0.3, face: F.up, seed: 5, arms: "up" }, W2: Who = { m: PILOTS[0], x: 12.05, z: 5.6, y: G, turn: 0.3, face: F.up, seed: 6, arms: "wave" };
  const A1: Who = { m: aged(CHIEF), x: ST[0] - 0.62, z: ST[2] - 0.1, y: 0.53, turn: 0.05, face: F.sad, seed: 7 }, A2: Who = { m: aged(ADMIRALS[1]), x: ST[0] + 0.52, z: ST[2] - 0.55, y: 0.53, turn: 0.0, face: F.sad, seed: 8 }, A3: Who = { m: aged(ADMIRALS[0]), x: ST[0] + 0.15, z: ST[2], y: 0.53, turn: 0.1, face: F.sad, seed: 9 };
  const Z1: Who = { m: PILOTS[1], x: 4.75, z: 2.0, y: G, turn: 0.45, face: F.confident, seed: 1 }, Z2: Who = { m: PILOTS[0], x: 5.85, z: 1.75, y: G, turn: 0.45, face: F.confident, seed: 2 };
  const shots: Shot[] = [
    // 6a pilots run along the line of bombers
    { f: K.a, a: fit([...balls(R1), ...balls(R2)], { az: 0.72, el: -0.02, fov: 52, box: [0.13, 0.12, 0.78, 0.5] }), b: fit([...balls(R1), ...balls(R2)], { az: 0.55, el: 0.0, fov: 48, box: [0.13, 0.1, 0.78, 0.52] }), k: 0.4 },
    // 6b goggles down, the wheels leave the grass
    { f: K.b, e: SCENES.s06[1], a: fit([...balls(NOSE), ...balls(PIL)], { az: PI / 2 - 0.92, el: 0.1, fov: 54, box: [0.08, 0.12, 0.7, 0.48] }), b: fit([...balls(NOSE), ...balls(PIL)], { az: PI / 2 - 0.8, el: 0.14, fov: 50, box: [0.06, 0.1, 0.7, 0.5] }), k: 0.4 },
    // 13a the apron, two pilots under the big nose
    { f: K.a13, a: fit([...balls(P1), ...balls(P2)], { az: 0.95, el: -0.1, fov: 52, box: [0.08, 0.26, 0.82, 0.54] }), b: fit([...balls(P1), ...balls(P2)], { az: 0.78, el: -0.06, fov: 48, box: [0.07, 0.24, 0.82, 0.54] }), k: 0.4 },
    // 13b a pilot points up at the name
    { f: K.b13, a: fit([...balls(Q1), ...NAME], { az: 0.42, el: -0.08, fov: 46, box: [0.09, 0.12, 0.84, 0.53] }), b: fit([...balls(Q1), ...NAME], { az: 0.52, el: -0.05, fov: 42, box: [0.08, 0.1, 0.84, 0.53] }), k: 0.4 },
    // 13c the B-25 roars over two cheering pilots
    { f: K.c13, a: fit([...balls(W1), ...balls(W2)], { az: 0.25, el: -0.2, fov: 58, box: [0.12, 0.27, 0.76, 0.54] }), b: fit([...balls(W1), ...balls(W2)], { az: 0.1, el: -0.16, fov: 54, box: [0.11, 0.26, 0.76, 0.54] }), k: 0.3 },
    // 13d the old admirals on the stand
    { f: K.d13, a: fit([...balls(A1), ...balls(A2)], { az: 0.22, el: 0.02, fov: 46, box: [0.07, 0.1, 0.81, 0.51] }), b: fit([...balls(A1), ...balls(A2)], { az: 0.08, el: 0.02, fov: 42, box: [0.06, 0.08, 0.82, 0.52] }), k: 0.3 },
    { f: K.e13, a: fit(balls(A3), { az: -0.16, el: 0.02, fov: 44, box: [0.14, 0.2, 0.78, 0.5] }), b: fit(balls(A3), { az: -0.04, el: 0.03, fov: 40, box: [0.12, 0.17, 0.79, 0.5] }), k: 0.3 },
    // 13f "The Mitchell."
    { f: K.f13, e: SCENES.s13[1], a: fit([...balls(Z1), ...balls(Z2), ...NAME], { az: 0.36, el: -0.02, fov: 46, box: [0.06, 0.12, 0.8, 0.53] }), b: fit([...balls(Z1), ...balls(Z2), ...NAME], { az: 0.46, el: -0.05, fov: 40, box: [0.05, 0.1, 0.8, 0.54] }), k: 0.3 },
  ];
  const camAt = shotCam(shots, SCENES.s13[1]), LIGHT: V3 = [0.55, 0.75, 0.62];
  return { camAt, cuts: shots.map((s) => s.f), last: SCENES.s13[1] - 1,
    frame: (f) => { const k = shotIndex(shots, f), r = f - shots[k].f, cam = camAt(f), cast: Actor[] = [], keep: Keep[] = [], early = k < 2; apron.visible = !early; tufts.visible = early; old.visible = k === 0 || k === 1; lead.g.visible = wing2.g.visible = k === 1; birds.update(f); sock.rotation.y = 0.2 * Math.sin(f / 14); sock.rotation.z = 0.04 * Math.sin(f / 5);
      const p = flags[0].geometry.attributes.position; for (const fl of flags) { const q = fl.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const x = base.getX(i) + 0.65; q.setZ(i, 0.07 * x * Math.sin(x * 6 - f / 4)); q.setY(i, base.getY(i) - 0.05 * x * x); } q.needsUpdate = true; fl.geometry.computeVertexNormals(); }
      land.position.set(0, 0, 0); fly.g.visible = k === 4; plane.spin(0.5, 0); second.spin(0.2, 0); KL.aim(k === 0 ? [0, 0.8, 0] : k === 1 ? [4, MY, 0] : k === 4 ? [W1.x, 1, W1.z] : k === 5 || k === 6 ? [ST[0], 1.2, ST[2]] : [4.6, 1.5, 1]);
      if (k === 0) { land.position.x = 6 - r * 0.2 * Math.sin(RT); land.position.z = -r * 0.2 * Math.cos(RT) * 0.3; parked.forEach((q, i) => q.spin(f * 1.9 + i)); cast.push(runner(R1, f), runner(R2, f)); }
      else if (k === 1) { const up = 1.9 * sm((r - 2) / 14), pitch = 0.09 * sm(r / 10); land.position.set(-r * 1.1 - 4, -up, -5); parked.forEach((q, i) => q.spin(f * 1.9 + i)); lead.g.position.set(0, MY, 0); lead.g.rotation.z = 0; lead.spin(f * 2.1); wing2.g.position.set(-17, MY - up * 0.6, 14); wing2.spin(f * 2.2); void pitch;
        const g = sm((r - 1) / 7), h: V3 = mixV([5.55, MY + 1.72, 0.3], [5.66, MY + 0.74, 0.36], sm((r - 8) / 5)); cast.push(person({ ...NOSE, handR: h, handL: [5.68, MY + 0.72, -0.36], over: { goggles: g, mouth: "smile" }, seed: 1 }, f), person({ ...PIL, handR: [3.42, MY + 0.95, 0.3], handL: [3.42, MY + 0.95, -0.3] }, f)); }
      else if (k === 2) cast.push(person(P1, f), person({ ...P2, arms: "fold" }, f));
      else if (k === 3) { cast.push(person({ ...Q1, handL: [Q1.x + 0.36, 1.62 + 0.02 * Math.sin(f / 5), Q1.z - 0.05], pointL: [5.0, B25_Y, 0.7], arms: "hips", over: { mouth: "smile", finger: 1 } }, f)); keep.push({ p: [3.35, B25_Y + 0.05, 0.75], name: "MITCHELL L", must: true }, { p: [5.55, B25_Y + 0.05, 0.7], name: "MITCHELL R", must: true }); }
      else if (k === 4) { const u = r / (shots[5].f - shots[4].f); fly.g.position.set(14.5 - 3.5 * u, 17.5 - 5 * u, -26 + 11 * u); fly.g.rotation.set(0, -PI / 2 - 0.68, 0.0, "YXZ"); fly.g.rotation.set(0.12 * Math.sin(u * 3), -PI / 2 - 0.3, -0.08, "YXZ"); fly.spin(f * 2.3); const a = 0.5; cast.push(person({ ...W1, over: { mouth: "smile", eyes: "happy" }, amp: a }, f), person({ ...W2, over: { grin: 0.8, eyes: "happy" }, amp: a }, f)); }
      else if (k === 5) cast.push(person({ ...A1, arms: "neck", over: { mouth: "wavy", blush: 1, sweat: 1, eyes: "down" } }, f), person({ ...A2, arms: "belly", over: { eyes: "wide", mouth: "wavy", blush: 1 } }, f));
      else if (k === 6) { // both hands go to the cap (0-4), lift it off (4-9), bring it down in front of the face (9-13); worried eyes look over it
        const up = sm((r - 4) / 5), dn = sm((r - 9) / 4), off: [number, number, number] = [0, -0.34 * up * (1 - dn) + 0.9 * dn, 0.1 * up * (1 - dn) - 0.05 * dn + 0.02 * Math.sin(r / 3) * dn], c = balls(A3)[0].p, y = c[1] + 0.5 * (0.36 - off[1]), z = c[2] + 0.36 + 0.22 * dn, g = sm(r / 4), rest = (s: number): V3 => [c[0] + s * 0.33, c[1] - 0.45, c[2] + 0.2];
        cast.push(person({ ...A3, handR: mixV(rest(-1), [c[0] - 0.25, y, z], g), handL: mixV(rest(1), [c[0] + 0.21, y, z], g), tilt: 0, over: { mouth: "wavy", eyes: "wide", blush: 1, capHeld: r > 3 ? off : undefined } }, f)); }
      else { cast.push(person({ ...Z1, arms: r < 9 ? "hips" : "salute", over: { mouth: "smile" } }, f), person({ ...Z2, arms: r < 6 ? "hips" : "wave", over: { mouth: "smile" } }, f)); keep.push({ p: [3.35, B25_Y + 0.05, 0.75], name: "MITCHELL L", must: true }, { p: [5.55, B25_Y + 0.05, 0.7], name: "MITCHELL R", must: true }); }
      return { cam, cast, keep, light: LIGHT, chars, shadow: "#2C3828", shadowStrength: 0.32, site: { color: "#FFF8EC", ambient: "#F8FCFF" }, minFace: 0.045 }; } };
};
