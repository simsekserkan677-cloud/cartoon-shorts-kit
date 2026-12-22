// SCENES 5, 7, 8 · THE SEA. 5: the Navy's pier with the captured battleship looming behind it; 7: Martin bombers high over the ship, water
// spouts around it; 8: the deck of the observation ship while the giant goes under. No crew on the target (it was empty), nobody is hurt.
import * as THREE from "three";
import { hdr, model, pbr, place } from "../../goddard/lib/assets";
import { mesh, rand, rbox, std } from "../../goddard/lib/set";
import { signMesh, canvasTex } from "../../goddard/lib/paper";
import { D_SCALE, keyLight, setEnv, type Actor, type Cam, type Keep, type Place } from "../lib/stage";
import { ADMIRALS, CHIEF, F, MITCHELL_FLYER, PILOTS, type Extras } from "../lib/chars";
import { fit, shotCam, shotIndex, type Shot } from "../lib/shot";
import { balls, mixV, person, sm, type Who } from "../lib/acting";
import { battleship } from "../lib/ship";
import { martin, MARTIN_WELL } from "../lib/bomber";
import { foamPatch, gulls, ocean, smokeColumn, spout } from "../lib/sea";
import { Bag } from "../lib/bag";
import type { V3 } from "../../../kit/character/skeleton";
import { SCENES, wf } from "../timing";

const PI = Math.PI, [HANDLEBAR, MUTTON, CHEVRON, WALRUS] = ADMIRALS, NEAR = 0.25;
const K = { a5: SCENES.s05[0], b5: wf(58) - 2, c5: wf(61) - 2, a7: SCENES.s07[0], b7: wf(69) - 5, c7: wf(70) + 1, a8: SCENES.s08[0], b8: wf(74) - 2, c8: wf(75) - 2, d8: wf(77) + 4 };
/** the viewers' platform (pier or deck): r = to the right on screen, b = towards the camera; the battleship lies the other way */
const O: V3 = [141, 0, 24], AZ = 1.36, B: V3 = [Math.sin(AZ), 0, Math.cos(AZ)], R: V3 = [B[2], 0, -B[0]];
const at = (r: number, b: number, y = 0): V3 => [O[0] + R[0] * r + B[0] * b, y, O[2] + R[2] * r + B[2] * b];
const PIER = 2.0, DECK = 7.0, ALT = 190;
/** where the view ray through a screen point meets the sea */
const seaAt = (c: Cam, sx: number, sy: number): V3 => { const cam = new THREE.PerspectiveCamera(c.fov, 9 / 16, 0.1, 10); cam.position.set(...c.pos); cam.lookAt(...c.target); cam.updateMatrixWorld(); const d = new THREE.Vector3(sx * 2 - 1, 1 - sy * 2, 0.5).unproject(cam).sub(cam.position).normalize(), t = -c.pos[1] / d.y; return [c.pos[0] + d.x * t, 0, c.pos[2] + d.z * t]; };

export const buildSea = async (scene: THREE.Scene, gl: THREE.WebGLRenderer): Promise<Place> => {
  const root = new THREE.Group(); scene.add(root);
  const [planks, deckW, env] = await Promise.all([pbr("weathered_planks", { rep: 2.4, w: 40, h: 12, tint: "#E8CFA8" }), pbr("weathered_planks", { rep: 1.6, w: 30, h: 8, tint: "#FFE6B8" }), hdr("kloofendal_48d_partly_cloudy_puresky_4k")]);
  setEnv(scene, gl, env, { intensity: 0.95, background: true, bgIntensity: 1.0, rotY: 2.2 }); gl.toneMappingExposure = 1.05; scene.fog = new THREE.Fog("#C4DCEA", 500, 3600);
  const KL = keyLight(scene, { dir: [0.75, 0.75, 0.5], color: "#FFF0D2", intensity: 3.0, size: 9, mapSize: 4096 }); scene.add(new THREE.HemisphereLight("#DDEFFF", "#4B7C92", 0.9));
  const sea = ocean({ k: 1.5 }); root.add(sea.mesh);
  const ship = new THREE.Group(), hull = battleship({ hull: "#8A96A1", upper: "#A9B4BE", rails: true }); ship.add(hull); hull.traverse((m) => { m.userData.zTol = 0.0001; m.userData.noClear = true; }); root.add(ship);
  const wake = foamPatch(196, 48, 0.62); root.add(wake); const sm1 = smokeColumn(70, "#5B5A62", 1, 26, [0.5, 0.2]), sm2 = smokeColumn(110, "#3E3C44", 5, 34, [0.35, 0.25]); root.add(sm1.g, sm2.g);
  const birds = gulls(7, [O[0] - 14, 9, O[2] - 5], 13, 1.3); root.add(birds.g);
  const steel = std("#8C97A1", 0.45, 0.4), white = std("#F1F3F4", 0.5), dark = std("#33373D", 0.6, 0.3), rope = std("#CDB27C", 0.9), wood = std("#7A5636", 0.75), brass = std("#D9A93F", 0.28, 0.85);
  const local = () => { const g = new THREE.Group(); g.position.set(...O); g.rotation.y = AZ; root.add(g); return g; };   // +z = towards the camera, +x = screen right

  // ---------------- 5 · the pier ----------------
  const nb = new THREE.Group(), pier = local(); { const d = mesh(new THREE.BoxGeometry(40, 0.24, 9), planks, [0, PIER - 0.12, 2.6], pier); d.name = "pier"; const b = new Bag();
    for (let i = -9; i <= 9; i++) { b.cyl(0.19, 0.22, 4.4, wood, [i * 2.1, 0.55, -1.75], [0, 0, 0], 16); b.cyl(0.2, 0.2, 0.05, dark, [i * 2.1, 2.77, -1.75], [0, 0, 0], 16); } b.box(40, 0.26, 0.22, wood, [0, PIER + 0.02, -1.5]);
    for (const x of [-2.55, 1.9]) { b.cyl(0.16, 0.2, 0.42, dark, [x, PIER + 0.21, -1.1], [0, 0, 0], 24); b.cyl(0.26, 0.22, 0.12, dark, [x, PIER + 0.45, -1.1], [0, 0, 0], 24); for (let k = 0; k < 4; k++) b.add(new THREE.TorusGeometry(0.21, 0.035, 10, 30), rope, [x, PIER + 0.12 + k * 0.068, -1.1], [PI / 2, 0, 0]); }
    for (let i = -9; i < 9; i++) { let p: V3 | null = null; for (let k = 0; k <= 8; k++) { const u = k / 8, q: V3 = [i * 2.1 + u * 2.1, 2.55 - 0.32 * Math.sin(u * PI), -1.75]; if (p) b.bar(p, q, 0.028, rope, 8); p = q; } }
    b.cyl(0.05, 0.05, 5.2, white, [3.1, PIER + 2.6, -1.25], [0, 0, 0], 14); for (let k = 0; k < 5; k++) b.add(new THREE.TorusGeometry(0.34 - k * 0.0, 0.04, 10, 34), rope, [-0.05 + 0, PIER + 0.045 + k * 0.075, 5.1], [PI / 2, 0, 0]); pier.add(b.build("pier parts"));
    const put = async (id: string, x: number, z: number, r = 0, s = 1, y = 0) => place(pier, await model(id), [x, PIER + y, z], r, s); await put("wooden_crate_01", -2.3, 0.55, 0.3, 1.1); await put("wooden_crate_02", -2.95, -0.2, -0.2, 1.1); await put("Barrel_01", 2.75, 0.2, 0.4, 1); await put("Barrel_01", 3.35, 0.75, 1.4, 1); await put("Lantern_01", -2.3, 0.55, 0.6, 1.0, 0.9); await put("wooden_crate_02", 1.15, 1.55, 0.5, 0.75); await put("wooden_crate_01", 0.35, 2.1, -0.3, 0.6); await put("Lantern_01", 1.15, 1.55, 0.6, 0.8, 0.62); { const l = await model("lifebuoy"); place(pier, l, [-1.95, PIER + 0.95, -1.62], 0, 1); }
    // the notice board of the target ship
    nb.position.set(0, PIER + 0.72, -0.9); nb.rotation.y = 0; pier.add(nb); for (const x of [-0.72, 0.72]) mesh(rbox(0.09, 3.07, 0.09, 0.02), wood, [x, 0.81, 0], nb); const s1 = signMesh("TARGET SHIP", 1.62, 0.36, { bg: "#C23A2C", fg: "#FFFFFF", border: "#FFFFFF" }); s1.position.set(0, 2.12, 0.08); nb.add(s1); const s2 = signMesh("CAPTURED GERMAN BATTLESHIP", 1.62, 0.26, { bg: "#F6F2E4", fg: "#23304E", border: "#23304E" }); s2.position.set(0, 1.79, 0.08); nb.add(s2); mesh(rbox(1.72, 0.74, 0.05, 0.02), wood, [0, 1.96, 0.02], nb); }
  // signal flags from the pole to the pier's end
  const flags = (g: THREE.Group, a: V3, b: V3, n: number) => { const cols = ["#D23B30", "#F2C64B", "#2B4C8E", "#FFFFFF", "#2F8F5B"], out: THREE.Mesh[] = []; const bg = new Bag(); bg.bar(a, b, 0.012, dark, 6); g.add(bg.build("halyard")); for (let i = 0; i < n; i++) { const p = mixV(a, b, (i + 0.6) / n), c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d")!; x.fillStyle = cols[i % 5]; x.fillRect(0, 0, 64, 64); x.fillStyle = cols[(i + 3) % 5]; if (i % 3 === 0) x.fillRect(0, 21, 64, 22); else if (i % 3 === 1) { x.beginPath(); x.arc(32, 32, 16, 0, 7); x.fill(); } else x.fillRect(32, 0, 32, 64); const m = mesh(new THREE.PlaneGeometry(0.4, 0.34, 8, 1), new THREE.MeshStandardMaterial({ map: canvasTex(c), side: THREE.DoubleSide, roughness: 0.8 }), [p[0], p[1] - 0.2, p[2]], g); out.push(m); } return (f: number) => out.forEach((m, i) => { m.rotation.y = 0.25 * Math.sin(f / 5 + i); m.rotation.z = 0.1 * Math.sin(f / 7 + i * 1.3); }); };
  const fl5 = flags(pier, [3.1, PIER + 5.1, -1.25], [-7.5, PIER + 3.4, -1.6], 14);

  // ---------------- 8 · the deck of the observation ship ----------------
  const deck = local(); { mesh(new THREE.BoxGeometry(30, 0.2, 8), deckW, [0, DECK - 0.1, 2.4], deck).name = "deck"; mesh(new THREE.BoxGeometry(30, 3.2, 0.12), white, [0, DECK - 1.72, -1.66], deck); mesh(rbox(30, 0.14, 0.3, 0.03), wood, [0, DECK + 0.07, -1.5], deck); const b = new Bag();
    for (let i = -9; i <= 9; i++) { b.cyl(0.03, 0.03, 1.08, white, [i * 1.45, DECK + 0.6, -1.5], [0, 0, 0], 12); b.add(new THREE.SphereGeometry(0.05, 14, 10), brass, [i * 1.45, DECK + 1.16, -1.5]); } b.bar([-14, DECK + 1.12, -1.5], [14, DECK + 1.12, -1.5], 0.035, wood, 12); for (const y of [0.42, 0.77]) b.bar([-14, DECK + y, -1.5], [14, DECK + y, -1.5], 0.016, white, 8);
    for (const [x, s] of [[-3.1, 1], [3.0, -1]] as const) { b.cyl(0.2, 0.22, 1.25, white, [x, DECK + 0.62, -0.4], [0, 0, 0], 24); b.add(new THREE.SphereGeometry(0.36, 26, 18, 0, PI * 2, 0, PI * 0.62), white, [x, DECK + 1.38, -0.3], [PI / 2 - 0.2, 0, s * 0.3]); b.cyl(0.3, 0.3, 0.02, std("#C23A2C", 0.6), [x + s * 0.02, DECK + 1.36, -0.2], [PI / 2 - 0.2, 0, 0], 26); }
    b.cyl(0.07, 0.09, 7, white, [-4.4, DECK + 3.5, -0.9], [0, 0, 0], 18);  for (let k = 0; k < 5; k++) b.add(new THREE.TorusGeometry(0.36, 0.035, 10, 34), rope, [-0.75, DECK + 0.04 + k * 0.066, 2.0], [PI / 2, 0, 0]); deck.add(b.build("deck parts"));
    const l = await model("lifebuoy"); place(deck, l, [0.02, DECK + 0.62, -1.42], 0, 0.95);
    const vb = await model("vintage_binocular"); { const cr = await model("wooden_crate_02"); place(deck, cr, [0.85, DECK, 1.75], -0.3, 0.75); const top = new THREE.Box3().setFromObject(cr); deck.updateMatrixWorld(true); place(deck, vb, [0.85, top.max.y + 0.07, 1.75], 0.5, 1.4); }; place(deck, await model("life_jacket"), [-2.9, DECK + 0.02, 1.4], 0.4, 1); }
  const fl8 = flags(deck, [-4.4, DECK + 6.8, -0.9], [9, DECK + 3.0, -1.4], 16);

  // ---------------- 7 · the bombers ----------------
  const air = new THREE.Group(); air.position.set(0, ALT, 0); root.add(air); const lead = martin("7"), wingA = martin("2"), wingB = martin("3"), wingC = martin("4"); air.add(lead.g, wingA.g, wingB.g, wingC.g);
  const bombM = std("#2E3136", 0.5, 0.4), bombs = Array.from({ length: 5 }, (_, i) => { const g = new THREE.Group(); mesh(new THREE.CapsuleGeometry(0.28, 1.1, 6, 16), bombM, [0, 0, 0], g); for (const a of [0, PI / 2]) mesh(new THREE.BoxGeometry(0.7, 0.5, 0.04), std("#C23A2C", 0.6), [0, 0.95, 0], g, [0, a, 0]); g.traverse((m) => { m.userData.noClear = true; }); root.add(g); void i; return g; });
  const spouts = Array.from({ length: 7 }, (_, i) => { const s = spout(62 + 26 * rand(i * 3 + 1), i + 1); ship.add(s.g); return s; }), SP: [number, number][] = [[40, 32], [-30, -38], [88, -30], [-62, 34], [12, 40], [60, -42], [-95, 8]];
  // wisps of cloud below and around the planes
  const cl = [[-60, -40, 70], [-120, -70, -90], [40, -60, 110], [-30, -25, -60]].map(([x, y, z], i) => { const c = smokeColumn(26, "#FFFFFF", i * 3, 9, [1.6, 0.3]); c.g.position.set(x, y, z); c.g.scale.set(1.8, 0.35, 1.8); air.add(c.g); return c; });

  const chars = new THREE.Group(); chars.scale.setScalar(D_SCALE); root.add(chars);
  // who stands where
  const P5 = (w: Omit<Who, "x" | "z">, r: number, b: number): Who => { const p = at(r, b); return { y: PIER, turn: AZ, ...w, x: p[0], z: p[2] }; }, P8 = (w: Omit<Who, "x" | "z">, r: number, b: number): Who => ({ ...P5(w, r, b), y: DECK });
  const A1 = P5({ m: CHIEF, face: F.level, arms: "fold", seed: 1, over: { eyes: "dot", mouth: "smile" } }, -0.5, 0.35), A2 = P5({ m: HANDLEBAR, face: F.up, arms: "fold", seed: 2, over: { eyes: "dot", mouth: "smirk" } }, 0.52, -0.5);
  const B1 = P5({ m: MUTTON, face: F.level, arms: "fold", seed: 4, over: { eyes: "dot", mouth: "smirk" } }, 0.0, 0.55), C1 = P5({ m: CHIEF, face: F.up, arms: "fold", seed: 1, over: { eyes: "happy", mouth: "smile" } }, -1.7, 0.3);
  const NOSE: Who = { m: MITCHELL_FLYER, x: MARTIN_WELL[0].x, z: 0, y: ALT - 0.24, turn: PI / 2, face: F.confident, over: { goggles: 1 } }, PIL: Who = { m: PILOTS[0], x: MARTIN_WELL[1].x, z: 0.0, y: ALT - 0.02, turn: PI / 2, face: F.up, over: { goggles: 1, mouth: "smile" }, seed: 3 };
  const S1 = P8({ m: WALRUS, face: F.up, arms: "belly", seed: 5 }, -0.62, 0.0), S2 = P8({ m: MUTTON, face: F.up, arms: "belly", seed: 6 }, 0.6, -0.25), T1 = P8({ m: CHEVRON, face: F.up, arms: "cheeks", seed: 7 }, -0.1, 0.2), U1 = P8({ m: CHIEF, face: F.up, seed: 8, arms: "belly" }, 0, 0.3), V1 = P8({ m: HANDLEBAR, face: F.up, seed: 9 }, -0.52, 0.45), V2 = P8({ m: WALRUS, face: F.up, seed: 10 }, 0.52, -0.55);
  const BOARD = [-0.72, 0.72].flatMap((r) => [2.2, 1.78].map((y) => ({ p: at(r, -0.82, PIER + 0.72 + y), r: 0.09 })));
  const shots: Shot[] = [
    // 5a the admirals, arms folded, the giant behind them
    { f: K.a5, a: fit([...balls(A1), ...balls(A2)], { az: AZ - 0.16, el: -0.1, fov: 50, box: [0.09, 0.22, 0.81, 0.52] }), b: fit([...balls(A1), ...balls(A2)], { az: AZ + 0.02, el: -0.06, fov: 46, box: [0.08, 0.21, 0.81, 0.53] }), k: 0.4 },
    // 5b beside the notice board: "captured German"
    { f: K.b5, a: fit([...balls(B1), ...BOARD], { az: AZ + 0.16, el: 0.02, fov: 50, box: [0.07, 0.05, 0.82, 0.52] }), b: fit([...balls(B1), ...BOARD], { az: AZ - 0.02, el: 0.0, fov: 44, box: [0.05, 0.04, 0.84, 0.53] }), k: 0.3 },
    // 5c low and close on the smug chief, masts and guns above him
    { f: K.c5, e: SCENES.s05[1], a: fit(balls(C1), { az: AZ - 0.02, el: -0.2, fov: 56, box: [0.26, 0.2, 0.74, 0.5] }), b: fit(balls(C1), { az: AZ + 0.12, el: -0.12, fov: 50, box: [0.18, 0.13, 0.78, 0.52] }), k: 0.4 },
    // 7a head-on with Mitchell in the nose, the ship far below
    { f: K.a7, a: fit([...balls(NOSE), ...balls(PIL)], { az: PI / 2 + 0.36, el: 0.3, fov: 52, box: [0.24, 0.05, 0.7, 0.36] }), b: fit([...balls(NOSE), ...balls(PIL)], { az: PI / 2 + 0.26, el: 0.36, fov: 48, box: [0.22, 0.05, 0.7, 0.38] }), k: 0.3 },
    // 7b from the side: Mitchell and the pilot, spouts around the ship
    { f: K.b7, a: fit([...balls(NOSE), ...balls(PIL)], { az: PI / 2 - 1.0, el: 0.42, fov: 52, box: [0.1, 0.05, 0.7, 0.36] }), b: fit([...balls(NOSE), ...balls(PIL)], { az: PI / 2 - 0.82, el: 0.5, fov: 48, box: [0.08, 0.05, 0.71, 0.38] }), k: 0.3 },
    // 7c steep past Mitchell's shoulder: the ship ringed by white columns
    { f: K.c7, e: SCENES.s07[1], a: fit([...balls(NOSE), ...balls(PIL)], { az: PI / 2 + 0.95, el: 0.62, fov: 54, box: [0.16, 0.05, 0.8, 0.36] }), b: fit([...balls(NOSE), ...balls(PIL)], { az: PI / 2 + 0.8, el: 0.72, fov: 50, box: [0.15, 0.05, 0.82, 0.38] }), k: 0.3 },
    // 8a "the giant was": the bow rears up between two admirals
    { f: K.a8, a: fit([...balls(S1), ...balls(S2)], { az: AZ - 0.1, el: 0.0, fov: 50, box: [0.09, 0.26, 0.81, 0.52] }), b: fit([...balls(S1), ...balls(S2)], { az: AZ + 0.04, el: 0.02, fov: 46, box: [0.08, 0.26, 0.81, 0.53] }), k: 0.3 },
    // 8b "gone."
    { f: K.b8, a: fit(balls(T1), { az: AZ + 0.34, el: 0.06, fov: 50, box: [0.13, 0.12, 0.62, 0.48] }), b: fit(balls(T1), { az: AZ + 0.18, el: 0.05, fov: 46, box: [0.13, 0.1, 0.63, 0.5] }), k: 0.4 },
    // 8c the chief's smile freezes
    { f: K.c8, a: fit(balls(U1, true), { az: AZ - 0.34, el: 0.0, fov: 46, box: [0.1, 0.09, 0.8, 0.49] }), b: fit(balls(U1, true), { az: AZ - 0.16, el: 0.02, fov: 40, box: [0.05, 0.05, 0.83, 0.52] }), k: 0.3 },
    // 8d two mouths wide open
    { f: K.d8, e: SCENES.s08[1], a: fit([...balls(V1), ...balls(V2)], { az: AZ + 0.12, el: 0.04, fov: 48, box: [0.09, 0.08, 0.81, 0.51] }), b: fit([...balls(V1), ...balls(V2)], { az: AZ + 0.0, el: 0.03, fov: 45, box: [0.08, 0.07, 0.81, 0.53] }), k: 0.3 },
  ];
  for (const s of shots) s.a.near = s.b.near = NEAR; const camAt = shotCam(shots, SCENES.s08[1]);
  const mid = (i: number) => { const s = shots[i]; return camAt(Math.round((s.f + (s.e ?? shots[i + 1].f)) / 2)); }, G7 = [seaAt(mid(3), 0.5, 0.76), seaAt(mid(4), 0.42, 0.76), seaAt(mid(5), 0.55, 0.76)];
  /** a place on the water behind the people of shot i: d metres from the lens, at screen x = sx */
  const behind = (i: number, d: number, sx: number): { p: V3; az: number } => { const c = mid(i), h = Math.atan2(c.target[0] - c.pos[0], c.target[2] - c.pos[2]), a = h - Math.atan((sx * 2 - 1) * Math.tan((c.fov * PI) / 360) * (9 / 16)); return { p: [c.pos[0] + Math.sin(a) * d, 0, c.pos[2] + Math.cos(a) * d], az: h }; };
  const S5 = [behind(0, 128, 0.46), behind(1, 130, 0.5), behind(2, 118, 0.52)], S8 = [behind(6, 165, 0.8), behind(7, 190, 0.8), behind(8, 200, 0.2), behind(9, 200, 0.5)];
  const LIGHT: V3 = [0.75, 0.75, 0.5];
  return { camAt, cuts: shots.map((s) => s.f), last: SCENES.s08[1] - 1,
    frame: (f) => { const k = shotIndex(shots, f), r = f - shots[k].f, cam = camAt(f), cast: Actor[] = [], keep: Keep[] = [], flying = k >= 3 && k <= 5, drift = flying ? (f - K.a7) * 0.9 : 0; sea.update(f, drift, 0); birds.update(f); birds.g.visible = !flying; birds.g.position.y = k > 5 ? 4 : 0;
      pier.visible = k < 3; deck.visible = k > 5; air.visible = flying; bombs.forEach((b) => { b.visible = false; }); spouts.forEach((s) => s.update(-1)); fl5(f); fl8(f); KL.aim(flying ? [NOSE.x, ALT + 0.5, 0] : [O[0], k > 5 ? DECK + 1 : PIER + 1, O[2]]);
      ship.visible = true; ship.rotation.set(0, 0, 0); ship.position.set(0, 0.25 * Math.sin(f / 22), 0); wake.visible = true; wake.position.set(0, 0.15, 0); wake.rotation.z = 0; wake.scale.setScalar(1); sm2.g.visible = false; sm1.g.position.set(2, 24, 0); sm1.update(f, k < 3 ? 0.5 : 0);
      if (k < 3) { const s = S5[k], ya = s.az - PI / 2 + PI - 0.62 + r * 0.0006; ship.position.set(s.p[0], 0.25 * Math.sin(f / 22), s.p[2]); ship.rotation.y = ya; wake.position.set(s.p[0], 0.15, s.p[2]); wake.rotation.z = ya; sm1.g.position.set(s.p[0], 24, s.p[2]); }
      nb.visible = k === 1;
      if (k === 0) cast.push(person(A1, f), person(A2, f));
      else if (k === 1) { cast.push(person(B1, f)); keep.push({ p: at(-0.75, -0.8, PIER + 2.8), name: "board L", must: true }, { p: at(0.75, -0.8, PIER + 2.8), name: "board R", must: true }); }
      else if (k === 2) cast.push(person({ ...C1, tilt: 0.05 * Math.sin(r / 8) }, f));
      else if (flying) { const bob = 0.05 * Math.sin(f / 6), bank = 0.012 * Math.sin(f / 9); lead.g.position.set(0, bob, 0); lead.g.rotation.set(bank, 0, 0); lead.spin(f * 2.1); for (const [p, x, y, z] of [[wingA, -26, 4, 24], [wingB, -30, 6, -26], [wingC, -56, 10, 2]] as const) { p.g.position.set(x, y + 0.4 * Math.sin(f / 8 + z), z); p.g.rotation.x = 0.04 * Math.sin(f / 10 + z); p.spin(f * 2.3 + z); } cl.forEach((c, i) => { c.update(f + i * 40, 0.55); c.g.position.x = [-60, -120, 40, -30][i] - (f - K.a7) * 1.4; });
        const g = G7[k - 3], ryaw = [1.25, 0.5, 0.95][k - 3]; ship.position.set(g[0] - 0.4 * r, 0, g[2]); ship.rotation.y = ryaw; wake.position.set(ship.position.x, 0.15, g[2]); wake.rotation.z = ryaw;
        SP.forEach(([x, z], i) => { spouts[i].g.position.set(x, 0, z); spouts[i].update(k === 3 ? (r - 6 - i * 5) / 30 : (r + 34 - i * 8) / 30); }); sm1.g.position.set(ship.position.x, 14, ship.position.z); sm1.update(f, k === 3 ? 0 : 0.85);
        bombs.forEach((b, i) => { const u = ((r + i * 5) % 26) / 26; b.visible = true; const from: V3 = [cam.pos[0] * 0.3 + 2 + i * 0.8, ALT - 3, i - 2], to: V3 = [ship.position.x + SP[i][0] * 0.6, 0, ship.position.z + SP[i][1] * 0.6]; const p = mixV(from, to, 0.05 + 0.75 * u * u); b.position.set(...p); b.rotation.set(0.25, i, 0.15); b.scale.setScalar(1 + 1.6 * u); });
        const lean = k === 5 ? 0.02 : 0.05; cast.push(person({ ...NOSE, y: NOSE.y! + bob, lean, handR: [5.52, ALT + 0.79 + bob, 0.2], handL: [5.52, ALT + 0.79 + bob, -0.2], face: F.confident, over: { goggles: 1, mouth: k === 5 ? "smile" : "smirk" }, seed: 1 }, f), person({ ...PIL, y: PIL.y! + bob, handR: [3.12, ALT + 1.03 + bob, 0.2], handL: [3.12, ALT + 1.03 + bob, -0.2] }, f)); }
      else { // the ship goes down stern first, 150 m away
        const q = sm((f - K.a8 + 14) / (K.b8 + 22 - K.a8 + 14)), away = S8[k - 6].p; ship.position.set(away[0], 2 - 104 * q * q, away[2]); ship.rotation.set(0.1, S8[k - 6].az - PI / 2 + PI - 0.95, 0.24 + 0.72 * Math.min(1, q * 1.5), "YXZ"); ship.visible = q < 0.995; wake.position.set(away[0], 0.2, away[2]); wake.scale.set(0.8, 2.6, 1); wake.rotation.z = f / 60;
        sm2.g.visible = true; sm2.g.position.set(away[0], 0, away[2]); sm2.update(f, 0.9); spouts.slice(0, 2).forEach((s, i) => { ship.remove(s.g); root.add(s.g); s.g.position.set(away[0] + R[0] * (i ? 62 : -62), 0, away[2] + R[2] * (i ? 62 : -62)); s.update(((f - K.a8 + 20 + i * 17) % 68) / 30 * (q < 0.98 ? 1 : 0.0) - (q < 0.98 ? 0 : 1)); });
        const gape: Extras = { eyes: "wide", mouth: "gape" };
        if (k === 6) cast.push(person({ ...S1, over: gape }, f), person({ ...S2, over: { eyes: "wide", mouth: "wavy" } }, f));
        else if (k === 7) cast.push(person({ ...T1, over: { ...gape, sweat: 1 } }, f));
        else if (k === 8) { const fz = r > 7; cast.push(person({ ...U1, amp: fz ? undefined : 0.8, face: fz ? F.up : F.laugh, over: fz ? (r > 14 ? { ...gape, sweat: 1 } : { eyes: "wide", grin: 0.8 }) : { grin: 1 } }, f)); }
        else cast.push(person({ ...V1, arms: "cheeks", over: gape }, f), person({ ...V2, arms: "belly", over: { ...gape, sweat: 1 } }, f)); }
      return { cam, cast, keep, light: LIGHT, chars, shadow: "#24324A", shadowStrength: 0.32, site: { color: "#FFF8EC", ambient: "#F8FCFF" }, minFace: flying ? 0.036 : 0.045 }; } };
};
