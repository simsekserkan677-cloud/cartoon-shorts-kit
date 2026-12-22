// SCENES 6, 13 · THE AIRFIELD. 6 (1921): grass field, a line of Martin bombers, pilots run to them, Mitchell takes off in the nose cockpit.
// 13 (1941): the concrete apron with the new B-25, "MITCHELL" on its nose, smiling pilots; the old admirals on the reviewing stand, ashamed.
import * as THREE from "three";
import { hdr, model, pbr, place } from "../../goddard/lib/assets";
import { mesh, rand, rbox, std } from "../../goddard/lib/set";
import { signMesh } from "../../goddard/lib/paper";
import { D_SCALE, keyLight, setEnv, type Actor, type Keep, type Place } from "../lib/stage";
import { ADMIRALS, CHIEF, F, MITCHELL, MITCHELL_FLYER, PILOTS, aged } from "../lib/chars";
import { fit, shotCam, shotIndex, type Shot } from "../lib/shot";
import { balls, mixV, person, runner, sm, type Who } from "../lib/acting";
import { b25, B25_Y, martin, MARTIN_WELL } from "../lib/bomber";
import { usFlagTex } from "../lib/art";
import { gulls } from "../lib/sea";
import { Bag } from "../lib/bag";
import { hills, treeLine } from "../lib/land";
import { azOf, blob, flyIn, heading, standAt } from "../lib/frameplanes";
import type { V3 } from "../../../kit/character/skeleton";
import { SCENES, wf } from "../timing";

const PI = Math.PI, MY = 2.6;                        // height of a parked Martin's centre line
const K = { a: SCENES.s06[0], a13: SCENES.s13[0], b13: wf(143) + 6, c13: wf(147) - 2, d13: wf(149) - 6, e13: wf(150) - 1, f13: wf(152) - 3 };

export const buildAirfield = async (scene: THREE.Scene, gl: THREE.WebGLRenderer): Promise<Place> => {
  const root = new THREE.Group(); scene.add(root); const land = new THREE.Group(), apron = new THREE.Group(); root.add(land, apron);
  const [grass, conc, iron, brick, env] = await Promise.all([pbr("sparse_grass", { rep: 3, w: 900, h: 620, tint: "#D6FF9A" }), pbr("concrete_pavement", { rep: 5, w: 320, h: 220, tint: "#F4EFE4" }), pbr("corrugated_iron", { rep: 2.4, w: 26, h: 8, tint: "#D8E2E4" }), pbr("weathered_planks", { rep: 2, w: 8, h: 4, tint: "#F0D8B0" }), hdr("kloofendal_48d_partly_cloudy_puresky_4k")]);
  setEnv(scene, gl, env, { intensity: 0.95, background: true, bgIntensity: 1.0, rotY: 0.6 }); gl.toneMappingExposure = 1.08; scene.fog = new THREE.Fog("#CFE2EC", 120, 900);
  const KL = keyLight(scene, { dir: [0.55, 0.75, 0.62], color: "#FFF0D2", intensity: 3.1, size: 8, mapSize: 8192 }); scene.add(new THREE.HemisphereLight("#E4F1FF", "#7D8A56", 0.95));
  const flat = (w: number, d: number, m: THREE.Material, at: V3, p: THREE.Object3D, n: string) => { const g = new THREE.PlaneGeometry(w, d); g.rotateX(-PI / 2); const o = mesh(g, m, at, p); o.name = n; o.castShadow = false; return o; };
  flat(900, 620, grass, [0, 0, 0], land, "grass"); flat(1800, 1400, std("#7FA653", 0.95), [0, -0.05, 0], land, "far grass");
  const white = std("#F4F1E8", 0.7), dark = std("#33373D", 0.6, 0.2), wood = std("#8A5F3A", 0.75), red = std("#C8372C", 0.65), blue = std("#2B4A8C", 0.65);
  const back = new THREE.Group(); land.add(back);   // hangars, trees and hills: they stand farther back when whole aeroplanes fill the field
  // hangars with curved roofs, wide open doors and lit inside
  const hangar = (p: THREE.Object3D, x: number, z: number, w: number, title: string, bg: string) => { const g = new THREE.Group(); g.position.set(x, 0, z); p.add(g); const d = 22, h = 7; for (const s of [-1, 1]) { mesh(new THREE.BoxGeometry(0.3, h, d), iron, [s * w / 2, h / 2, -d / 2], g); mesh(new THREE.BoxGeometry(w * 0.16, h - 0.1, 0.25), iron, [s * w * 0.41, h / 2, 0.2], g); }
    const sh = new THREE.Shape(); sh.moveTo(-w / 2 - 0.3, h); sh.quadraticCurveTo(0, h + w * 0.34, w / 2 + 0.3, h); sh.lineTo(-w / 2 - 0.3, h); const rf = new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: false, curveSegments: 24 }); mesh(rf, std("#9AA7A6", 0.7, 0.15), [0, 0, -d], g); const sh2 = new THREE.Shape(); sh2.moveTo(-w / 2 - 0.5, h - 0.15); sh2.quadraticCurveTo(0, h + w * 0.36, w / 2 + 0.5, h - 0.15); sh2.lineTo(w / 2 + 0.3, h - 0.3); sh2.quadraticCurveTo(0, h + w * 0.31, -w / 2 - 0.3, h - 0.3); mesh(new THREE.ExtrudeGeometry(sh2, { depth: 0.5, bevelEnabled: false, curveSegments: 24 }), white, [0, 0.12, 0.05], g);
    mesh(new THREE.BoxGeometry(w, h, 0.2), std("#5A6468", 0.9), [0, h / 2, -d + 0.4], g); const s = signMesh(title, w * 0.62, w * 0.075, { bg, fg: "#FFFFFF", border: "#FFFFFF" }); s.position.set(0, h + 0.55, 0.75); g.add(s); return g; };
  hangar(back, -14, -30, 20, "BOMBER SQUADRON", "#2B4A8C"); hangar(back, 12, -30, 20, "FLYING FIELD", "#C8372C"); hangar(back, 38, -30, 20, "HANGAR 3", "#2B4A8C"); hangar(back, -40, -30, 20, "HANGAR 1", "#C8372C"); hangar(back, 64, -30, 20, "HANGAR 4", "#C8372C");
  // tree line and hills
  { const agr = await pbr("aerial_grass_rock", { rep: 1, w: 1, h: 1 }), tex = (agr as THREE.MeshStandardMaterial).map ?? undefined; for (const [w, h, z, sd, k] of [[150, 11, -62, 1, 0], [170, 13, -74, 2, 20]] as const) for (let i = -2; i <= 2; i++) { const t = treeLine(w, h, "broad", sd); t.position.set(i * w * 0.985 + k, -0.4, z + 0.4 * (i & 1)); back.add(t); }
    for (const [h, z, sd, hz] of [[30, -240, 4, 0.25], [58, -430, 7, 0.52]] as const) { const m = hills({ w: 1500, h, d: 170, seed: sd, haze: hz, scale: 0.55 / h, tex, air: "#BFD6E4", low: "#4C7A3A", high: "#8DAA5E" }); m.position.set(0, -4, z); back.add(m); } }
  // grass tufts and daisies near the runners
  const tufts = new THREE.Group(); land.add(tufts); { const g = new THREE.ConeGeometry(0.009, 0.09, 4), gm = std("#55803A", 0.95), im = new THREE.InstancedMesh(g, gm, 5200), dm = new THREE.InstancedMesh(new THREE.SphereGeometry(0.014, 8, 6), white, 420), o = new THREE.Object3D(); for (let i = 0; i < 5200; i++) { const c = Math.floor(i / 9); o.position.set(-12 + 26 * rand(c) + 0.09 * (rand(i) - 0.5), 0.05, -3 + 11 * rand(c * 1.7) + 0.09 * (rand(i * 3) - 0.5)); o.rotation.set(0.7 * (rand(i * 5) - 0.5), 0, 0.7 * (rand(i * 7) - 0.5)); o.scale.setScalar(0.7 + 0.8 * rand(i * 9)); o.updateMatrix(); im.setMatrixAt(i, o.matrix); if (i < 420) { o.position.set(-12 + 26 * rand(i * 2.3), 0.08, -3 + 11 * rand(i * 4.1)); o.updateMatrix(); dm.setMatrixAt(i, o.matrix); } } for (const m of [im, dm]) { m.receiveShadow = true; m.userData.noClear = true; m.raycast = () => {}; m.frustumCulled = false; tufts.add(m); } }
  // windsock, crates, drums, fences
  const sock = new THREE.Group(); { const b = new Bag(); b.cyl(0.07, 0.09, 8, white, [8, 4, -16], [0, 0, 0], 14); back.add(b.build("pole")); for (let i = 0; i < 5; i++) mesh(new THREE.CylinderGeometry(0.42 - i * 0.055, 0.42 - (i + 1) * 0.055, 0.62, 24, 1, true), std(i % 2 ? "#FFFFFF" : "#E2532F", 0.8, 0, { side: THREE.DoubleSide }), [0.35 + i * 0.62, -0.05 * i * i, 0], sock, [0, 0, PI / 2 + 0.05 * i]); sock.position.set(8, 7.9, -16); back.add(sock); }
  const put = async (p: THREE.Object3D, id: string, at: V3, r = 0, s = 1) => place(p, await model(id), at, r, s);
  const old = new THREE.Group(); land.add(old); const parked = [-22, 2, 26].map((x, i) => { const p = martin(String(i + 2)); p.g.position.set(x, MY, -9); p.g.rotation.y = -PI / 2 + 0.35; old.add(p.g); const sh = blob(23, 14); sh.position.y = -MY + 0.03; p.g.add(sh); return p; });
  for (const [x, z] of [[-6, -2.6], [7, -2.2], [15.5, -3], [-14, -2.4]]) { await put(old, "Barrel_01", [x, 0, z], x); await put(old, "Barrel_01", [x + 0.75, 0, z - 0.4], x + 1); await put(old, "wooden_crate_01", [x + 1.9, 0, z + 0.1], 0.3, 1.1); await put(old, "metal_jerrycan_green", [x + 1.2, 0, z + 0.55], 0.6); }
  const lead = martin("7"); root.add(lead.g); const leadSh = blob(24, 15, 0.38); land.add(leadSh);

  // ---------------- 1941: the apron and the B-25 ----------------
  flat(320, 220, conc, [0, 0.03, -30], apron, "concrete"); { const y = std("#F2C64B", 0.8); for (let i = -6; i < 9; i++) flat(2.4, 0.16, y, [i * 4, 0.036, 9.2], apron, "line"); }
  const plane = b25(); plane.g.position.set(0, B25_Y + 0.03, 0); apron.add(plane.g); const second = b25(); second.g.position.set(20, B25_Y + 0.03, -9); second.g.rotation.y = -PI / 2 - 0.55; apron.add(second.g); const fly = b25(); apron.add(fly.g);
  { const b = new Bag(); for (const [x, z] of [[1.0, 3.5], [1.0, -3.5], [5.7, 0.0]]) for (const s of [-1, 1]) b.box(0.18, 0.18, 0.5, std("#F2C64B", 0.7), [x + s * 0.62, 0.12, z]); const ch = b.build("chocks"); ch.position.y = -B25_Y - 0.03; plane.g.add(ch); }
  const planeSh = blob(21, 17, 0.55); planeSh.position.y = -B25_Y + 0.012; plane.g.add(planeSh); { }
  await put(apron, "tool_cart", [1.7, 0.03, 4.9], 0.5); const box = await put(apron, "metal_toolbox", [5.75, 0.03, 3.3], -0.6, 1.2); await put(apron, "old_tyre", [7.6, 0.03, 0.5], 0.4); await put(apron, "wooden_crate_02", [8.3, 0.03, -0.4], 0.5, 1.2); await put(apron, "Barrel_01", [9.2, 0.03, -1.4], 0.5); const can = await put(apron, "metal_jerrycan_green", [6.5, 0.03, 3.15], 0.9);
  // reviewing stand with bunting and flags, a second bomber behind it
  const stand = new THREE.Group(), ST: V3 = [16, 0, 8]; stand.position.set(...ST); apron.add(stand); mesh(new THREE.BoxGeometry(6, 0.5, 3), brick, [0, 0.28, 0], stand).name = "stand"; { const b = new Bag(); for (let i = -3; i <= 3; i++) b.cyl(0.04, 0.04, 1.0, white, [i * 0.95, 1.03, -1.35], [0, 0, 0], 12); b.bar([-2.9, 1.52, -1.35], [2.9, 1.52, -1.35], 0.045, white, 12); for (let i = -3; i < 3; i++) for (const [r, m, o] of [[0.46, red, 0], [0.33, white, 0.012], [0.2, blue, 0.024]] as const) b.add(new THREE.CircleGeometry(r, 28, PI, PI), m, [i * 0.95 + 0.475, 1.5, -1.3 + o]); stand.add(b.build("bunting")); for (const x of [-2.7, 2.7]) { mesh(new THREE.CylinderGeometry(0.03, 0.03, 3.4, 12), std("#D9A93F", 0.3, 0.8), [x, 2.2, -1.35], stand); } }
  const flags: THREE.Mesh[] = []; for (const x of [-2.7, 2.7]) flags.push(mesh(new THREE.PlaneGeometry(1.3, 0.75, 16, 6), new THREE.MeshStandardMaterial({ map: usFlagTex(), side: THREE.DoubleSide, roughness: 0.85 }), [x + 0.66, 3.5, -1.35], stand)); const base = flags[0].geometry.attributes.position.clone();
  const ss = signMesh("OPEN DAY: THE NEW B-25 BOMBER", 3.2, 0.26, { bg: "#2B4A8C", fg: "#FFFFFF", border: "#F2C64B" }); ss.position.set(0, 2.85, -1.3); stand.add(ss); await put(stand, "potted_plant_01", [-1.75, 0.53, -0.8], 0.4, 1).catch(() => null); 
  const birds = gulls(5, [6, 9, -8], 9, 1.1); root.add(birds.g);

  const chars = new THREE.Group(); chars.scale.setScalar(D_SCALE); root.add(chars);
  // the cast
  const RT = 0.62, R1: Who = { m: MITCHELL, x: 0.42, z: 0.75, turn: RT, face: F.confident, seed: 1, over: { mouth: "smile" } }, R2: Who = { m: PILOTS[0], x: 1.02, z: 0.26, turn: RT, face: F.confident, seed: 2, over: { mouth: "smile" } };
  const G = 0.03, P1: Who = { m: PILOTS[0], x: 5.55, z: 2.0, y: G, turn: 0.5, face: F.confident, arms: "hips", seed: 1, over: { mouth: "smile" } }, P2: Who = { m: PILOTS[2], x: 6.08, z: 1.6, y: G, turn: 0.5, face: F.confident, arms: "hips", seed: 2, over: { mouth: "smile" } };
  const NAME: { p: V3; r: number }[] = [{ p: [3.4, B25_Y + 0.03, 0.75], r: 0.27 }, { p: [5.55, B25_Y + 0.03, 0.7], r: 0.27 }];
  const Q1: Who = { m: PILOTS[1], x: 5.6, z: 4.35, y: G, turn: 0.35, face: F.confident, seed: 3 }, W1: Who = { m: PILOTS[3], x: 11.0, z: 6.0, y: G, turn: 0.3, face: F.up, seed: 5, arms: "up" }, W2: Who = { m: PILOTS[0], x: 11.72, z: 5.8, y: G, turn: 0.3, face: F.up, seed: 6, arms: "wave" };
  const A1: Who = { m: aged(CHIEF), x: ST[0] - 0.36, z: ST[2] + 0.1, y: 0.53, turn: 0.05, face: F.sad, seed: 7 }, A2: Who = { m: aged(ADMIRALS[1]), x: ST[0] + 0.34, z: ST[2] - 0.12, y: 0.53, turn: 0.0, face: F.sad, seed: 8 }, A3: Who = { m: aged(ADMIRALS[0]), x: ST[0] + 0.15, z: ST[2], y: 0.53, turn: 0.1, face: F.sad, seed: 9 };
  const Z1: Who = { m: PILOTS[1], x: 4.75, z: 2.0, y: G, turn: 0.45, face: F.confident, seed: 1 }, Z2: Who = { m: PILOTS[0], x: 5.4, z: 1.72, y: G, turn: 0.45, face: F.confident, seed: 2 };
  const Y1: Who = { ...Z1, x: Z1.x - 0.03 * Math.cos(0.33), z: Z1.z + 0.03 * Math.sin(0.33) }, Y2: Who = { ...Z2, x: Z2.x + 0.028 * Math.cos(0.33), z: Z2.z - 0.028 * Math.sin(0.33) };   // 13f: where they really stand, a little further apart so their inner hands never meet; Z1 and Z2 still place the camera
  const near13 = (w: Who, s: 1 | -1, d: number, u: number, k: number, f: number): V3 => { const t = w.turn ?? 0; return [w.x + s * Math.cos(t) * d + Math.sin(t) * k, (w.y ?? 0) + 0.605 + u + 0.006 * Math.sin(f / 10 + (w.seed ?? 0) * 1.7), w.z - s * Math.sin(t) * d + Math.cos(t) * k]; };   // their inner hands, 3.5 cm nearer to their own bodies
  const shots: Shot[] = [
    // 6a pilots run along the line of bombers
    { f: K.a, e: SCENES.s06[1], a: fit([...balls(R1), ...balls(R2)], { az: 0.64, el: 0.24, fov: 50, box: [0.1, 0.31, 0.81, 0.515] }), b: fit([...balls(R1), ...balls(R2)], { az: 0.6, el: 0.2, fov: 46, box: [0.09, 0.29, 0.81, 0.512] }), k: 0.4 },
    // 13a the apron, two pilots under the big nose
    { f: K.a13, a: fit([...balls(P1), ...balls(P2)], { az: 0.58, el: 0.24, fov: 48, box: [0.06, 0.31, 0.83, 0.532] }), b: fit([...balls(P1), ...balls(P2)], { az: 0.55, el: 0.22, fov: 45, box: [0.05, 0.3, 0.84, 0.532] }), k: 0.4 },
    // 13b a pilot points up at the name
    { f: K.b13, a: fit([...balls(Q1), ...NAME], { az: 0.42, el: -0.08, fov: 46, box: [0.09, 0.12, 0.84, 0.53] }), b: fit([...balls(Q1), ...NAME], { az: 0.52, el: -0.05, fov: 42, box: [0.08, 0.1, 0.84, 0.53] }), k: 0.4 },
    // 13c the B-25 roars over two cheering pilots
    { f: K.c13, a: fit([...balls(W1), ...balls(W2)], { az: 0.25, el: -0.14, fov: 52, box: [0.17, 0.33, 0.72, 0.54] }), b: fit([...balls(W1), ...balls(W2)], { az: 0.1, el: -0.1, fov: 48, box: [0.17, 0.32, 0.72, 0.54] }), k: 0.3 },
    // 13d the old admirals on the stand
    { f: K.d13, a: fit([...balls(A1), ...balls(A2)], { az: 0.24, el: 0.06, fov: 46, box: [0.07, 0.17, 0.8, 0.54] }), b: fit([...balls(A1), ...balls(A2)], { az: 0.1, el: 0.05, fov: 42, box: [0.08, 0.14, 0.82, 0.55] }), k: 0.3 },
    { f: K.e13, a: fit(balls(A3), { az: -0.16, el: 0.02, fov: 44, box: [0.14, 0.2, 0.78, 0.5] }), b: fit(balls(A3), { az: -0.04, el: 0.03, fov: 40, box: [0.12, 0.17, 0.79, 0.5] }), k: 0.3 },
    // 13f "The Mitchell."
    { f: K.f13, e: SCENES.s13[1], a: fit([...balls(Z1), ...balls(Z2)], { az: 0.32, el: 0.22, fov: 48, box: [0.13, 0.32, 0.78, 0.532] }), b: fit([...balls(Z1), ...balls(Z2)], { az: 0.35, el: 0.2, fov: 45, box: [0.12, 0.3, 0.76, 0.532] }), k: 0.3 },
  ];
  const camAt = shotCam(shots, SCENES.s13[1]), LIGHT: V3 = [0.55, 0.75, 0.62], midF = (i: number) => Math.round((shots[i].f + (shots[i].e ?? shots[i + 1].f)) / 2), mid = (i: number) => camAt(midF(i));
  // whole aeroplanes on the screen: the bomber that takes off beside the runners, the B-25 behind the pilots and over them
  const landA = (q: number): V3 => [6 - q * 0.2 * Math.sin(RT), 0, -q * 0.2 * Math.cos(RT) * 0.3];
  const RUN = standAt(lead.g, mid(0), MY, PI / 2 - 0.2, 0.84, 0.47), PE: V3 = [0.12, heading(azOf(mid(0)), PI / 2 - 0.3), 0.04], AIR = [parked[0], parked[1]].map((p, i) => flyIn(p.g, PE, mid(0), i ? [0.62, 0.03, 0.8, 0.08] : [0.06, 0.015, 0.3, 0.075]));
  const B2 = standAt(plane.g, mid(1), B25_Y + 0.03, PI / 2 - 0.22, 0.89, 0.49), B7 = standAt(plane.g, mid(6), B25_Y + 0.03, -PI / 2 + 0.22, 0.89, 0.49);
  const SE: V3 = [0.1, heading(azOf(mid(4)), PI / 2 - 0.4), 0.05], SA = flyIn(second.g, SE, camAt(shots[4].f), [0.04, 0.02, 0.66, 0.145]), SB = flyIn(second.g, SE, camAt(shots[5].f - 1), [0.16, 0.02, 0.84, 0.145]);   // a second B-25 flies past above the stand
  const FE: V3 = [0.1, heading(azOf(mid(3)), -PI / 2 + 0.45), -0.06], FA = flyIn(fly.g, FE, camAt(shots[3].f), [0.02, 0.03, 0.8, 0.27]), FB = flyIn(fly.g, FE, camAt(shots[4].f - 1), [0.05, 0.035, 0.97, 0.3]);
  const hi = (w: Who, f: number): V3 => { const t = w.turn ?? 0, d = 0.41 + 0.04 * Math.sin(f / 3); return [w.x + Math.cos(t) * d, (w.y ?? 0) + 1.27, w.z - Math.sin(t) * d + 0.12]; };   // the outer hand waves, clear of the other face
  return { camAt, cuts: shots.map((s) => s.f), last: SCENES.s13[1] - 1,
    frame: (f) => { const si = shotIndex(shots, f), k = si ? si + 1 : 0, r = f - shots[si].f, cam = camAt(f), cast: Actor[] = [], keep: Keep[] = [], early = k === 0; apron.visible = !early; tufts.visible = early; old.visible = k === 0; lead.g.visible = k === 0; parked[2].g.visible = false; birds.update(f); sock.rotation.y = 0.2 * Math.sin(f / 14); sock.rotation.z = 0.04 * Math.sin(f / 5);
      const p = flags[0].geometry.attributes.position; for (const fl of flags) { const q = fl.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const x = base.getX(i) + 0.65; q.setZ(i, 0.07 * x * Math.sin(x * 6 - f / 4)); q.setY(i, base.getY(i) - 0.05 * x * x); } q.needsUpdate = true; fl.geometry.computeVertexNormals(); }
      land.position.set(0, 0, 0); back.position.set(0, 0, k === 0 ? -75 : k === 2 || k === 7 || k === 4 || k === 5 ? -75 : 0); { const B = k === 2 ? B2 : k === 7 ? B7 : { at: [0, B25_Y + 0.03, 0] as V3, yaw: 0 }; plane.g.position.set(...B.at); plane.g.rotation.y = B.yaw; planeSh.visible = k === 2 || k === 7; } plane.g.visible = k !== 4; leadSh.visible = k === 0; second.g.visible = k === 5 || k === 6; ss.scale.setScalar(k === 5 ? 0.58 : 1); ss.position.y = k === 5 ? 2.72 : 2.85; if (k === 5) { second.g.position.set(...mixV(SA, SB, r / (shots[5].f - shots[4].f))); second.g.rotation.set(SE[0], SE[1], SE[2], "YXZ"); } else { second.g.rotation.set(0, 0, 0); second.g.position.set(20, B25_Y + 0.03, -9); second.g.rotation.y = -PI / 2 - 0.55; }
      const planes = [...parked.map((p, i) => ({ g: p.g, name: `parked ${i}` })), { g: lead.g, name: "lead" }, { g: plane.g, name: "B-25", close: k === 3 }, { g: second.g, name: "second", close: k === 6 }, { g: fly.g, name: "fly" }];
      fly.g.visible = k === 4; can.visible = k !== 2; if (k !== 7) box.visible = true; else box.visible = false;   /* k 2: cut by the frame edge */ plane.spin(0.5, 0); second.spin(0.2, 0); KL.aim(k === 0 ? [0, 0.8, 0] : k === 4 ? [W1.x, 1, W1.z] : k === 2 ? [P1.x, 1, P1.z] : k === 5 || k === 6 ? [ST[0], 1.2, ST[2]] : [4.6, 1.5, 1]);
      if (k === 0) { land.position.set(...landA(r)); const up = sm((r - 13) / 18), u = r / 31; lead.g.position.set(RUN.at[0] + 0.5 * (u - 0.5), MY + 0.4 * up, RUN.at[2]); lead.g.rotation.set(0, RUN.yaw, 0.05 * up, "YXZ"); lead.spin(f * 2.1); leadSh.position.set(lead.g.position.x - land.position.x, 0.05, lead.g.position.z - land.position.z); leadSh.rotation.y = RUN.yaw;
        AIR.forEach((q, i) => { const p = parked[i]; p.g.position.set(q[0] - land.position.x + 2 * (u - 0.5), q[1] + 0.8 * (u - 0.5), q[2] - land.position.z); p.g.rotation.set(PE[0], PE[1], PE[2], "YXZ"); p.g.children.forEach((c) => { if (c.userData.noHull) c.visible = false; }); p.spin(f * 1.9 + i); }); cast.push(runner(R1, f), runner(R2, f)); }
      else if (k === 2) cast.push(person(P1, f), person({ ...P2, arms: "fold" }, f));
      else if (k === 3) { cast.push(person({ ...Q1, handL: [Q1.x + 0.42, 1.3 + 0.02 * Math.sin(f / 5), Q1.z - 0.05], arms: "hips", over: { mouth: "smile" } }, f)); keep.push({ p: [3.35, B25_Y + 0.05, 0.75], name: "MITCHELL L", must: true }, { p: [5.55, B25_Y + 0.05, 0.7], name: "MITCHELL R", must: true }); }
      else if (k === 4) { const u = r / (shots[4].f - shots[3].f); fly.g.position.set(...mixV(FA, FB, u)); fly.g.rotation.set(FE[0], FE[1], FE[2] + 0.02 * Math.sin(f / 7), "YXZ"); fly.spin(f * 2.3); const a = 0.5; cast.push(person({ ...W1, over: { mouth: "smile", eyes: "happy" }, amp: a }, f), person({ ...W2, arms: "hips", handL: hi(W2, f), over: { grin: 0.8, eyes: "happy" }, amp: a }, f)); }
      else if (k === 5) cast.push(person({ ...A1, arms: "neck", over: { mouth: "wavy", blush: 1, sweat: 1, eyes: "down" } }, f), person({ ...A2, arms: "belly", over: { eyes: "wide", mouth: "wavy", blush: 1 } }, f));
      else if (k === 6) { // both hands go to the cap (0-4), lift it off (4-9), bring it down in front of the face (9-13); worried eyes look over it
        const up = sm((r - 4) / 5), dn = sm((r - 9) / 4), off: [number, number, number] = [0, -0.34 * up * (1 - dn) + 0.9 * dn, 0.1 * up * (1 - dn) - 0.05 * dn + 0.02 * Math.sin(r / 3) * dn], c = balls(A3)[0].p, y = c[1] + 0.5 * (0.36 - off[1]), z = c[2] + 0.36 + 0.22 * dn, g = sm(r / 4), rest = (s: number): V3 => [c[0] + s * 0.33, c[1] - 0.45, c[2] + 0.2];
        cast.push(person({ ...A3, handR: mixV(rest(-1), [c[0] - 0.25, y, z], g), handL: mixV(rest(1), [c[0] + 0.21, y, z], g), tilt: 0, over: { mouth: "wavy", eyes: "wide", blush: 1, capHeld: r > 3 ? off : undefined } }, f)); }
      else { cast.push(person({ ...Y1, arms: r < 9 ? "hips" : "salute", handL: r < 9 ? near13(Y1, 1, 0.295, 0.08, 0.05, f) : near13(Y1, 1, 0.265, 0.06, 0.07, f), over: { mouth: "smile" } }, f), person({ ...Y2, arms: "hips", handR: near13(Y2, -1, 0.295, 0.08, 0.05, f), ...(r < 6 ? {} : { handL: hi(Y2, f) }), over: { mouth: "smile" } }, f)); }
      return { cam, cast, keep, planes, light: LIGHT, chars, shadow: "#2C3828", shadowStrength: 0.32, site: { color: "#FFF8EC", ambient: "#F8FCFF" }, minFace: 0.045 }; } };
};
