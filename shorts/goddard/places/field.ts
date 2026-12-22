// SCENES 8–9 · AUNT EFFIE'S CABBAGE FARM, AUBURN, MASSACHUSETTS, 16 MARCH 1926
// 8 "In 1926, in his aunt's cabbage field, he launched the world's first liquid-fuel rocket. It flew for two and a half seconds.
//    About twelve meters high."  ·  9 "People laughed again."
// A snowy farm on a grey winter morning: rows of frozen cabbages poking out of the snow, a white clapboard farmhouse with a smoking
// chimney, a red barn and a silo, rail fences, bare elms and snowy pines, a little instrument shed, an oxygen cylinder on a sled, a
// movie camera on its tripod, trampled snow round the launch frame. The rocket is Goddard's real 1926 rocket (PLAN §11i.3).
// 8a crane over the cabbage rows to Goddard · 8b ignition insert: the blowtorch on a pole lights the motor · 8c Goddard's face in the
// flame light · 8d lift-off, the camera follows it up · 8e the whole arc from afar, "≈ 12 m" marker, it falls into the cabbages ·
// 8f Goddard, proud. 9: neighbours at the fence crying with laughter (three fast angles).
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { model, pbr, hdr, place } from "../lib/assets";
import { D_SCALE, keyLight, setEnv, move, easeInOut, easeOut, type Place, type Cam, type Actor } from "../lib/stage";
import { canvasTex, signMesh } from "../lib/paper";
import { mesh, rbox, std, rand } from "../lib/set";
import { F, TOWN, goddard, laughing, stance, type Member } from "../lib/chars";
import { local, type V3, type Pose3 } from "../../../kit/character/skeleton";
import { blinkAt } from "../../../kit/character/motion";
import { faceShot, headOf, jointOf } from "../lib/shot";
import { flame, launchFrame, rocket1926, smokeCloud } from "../lib/rocket";
import { SCENES, wf } from "../timing";

const toD = (x: number) => x / D_SCALE;
const SNOW = "#F4F6F8";

/** white clapboard texture with a little weathering */
const clapboard = (base: string, line: string) => { const c = document.createElement("canvas"); c.width = 256; c.height = 256; const x = c.getContext("2d")!;
  x.fillStyle = base; x.fillRect(0, 0, 256, 256); for (let i = 0; i < 256; i += 16) { x.fillStyle = line; x.fillRect(0, i + 13, 256, 3); x.fillStyle = "rgba(0,0,0,0.04)"; x.fillRect(0, i, 256, 6); }
  for (let i = 0; i < 40; i++) { x.fillStyle = `rgba(90,80,70,${0.03 + rand(i) * 0.05})`; x.fillRect(rand(i * 3) * 256, rand(i * 5) * 256, 20 + rand(i * 7) * 60, 2); }
  const t = canvasTex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
/** a window: dark glass, warm glow inside, white frame and muntins */
const farmWindow = (w: number, h: number, glow: boolean) => { const g = new THREE.Group();
  mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ color: glow ? "#3A2E22" : "#2A3038", emissive: glow ? "#FFB868" : "#000000", emissiveIntensity: glow ? 0.55 : 0, roughness: 0.15, metalness: 0.3 }), [0, 0, 0], g);
  const fr = std("#F2EFE8", 0.6); for (const sx of [-1, 1]) mesh(new THREE.BoxGeometry(0.07, h + 0.1, 0.06), fr, [sx * (w / 2), 0, 0.03], g); for (const sy of [-1, 1]) mesh(new THREE.BoxGeometry(w + 0.14, 0.07, 0.064), fr, [0, sy * (h / 2), 0.032], g);
  mesh(new THREE.BoxGeometry(0.035, h, 0.04), fr, [0, 0, 0.025], g); mesh(new THREE.BoxGeometry(w, 0.035, 0.044), fr, [0, 0, 0.027], g);
  for (const sx of [-1, 1]) mesh(new THREE.BoxGeometry(w * 0.45, h + 0.1, 0.03), std("#2F4A3A", 0.6), [sx * (w * 0.75), 0, 0.02], g);   // shutters
  return g; };
/** a gable roof (prism) with a snow layer on both slopes */
const gableRoof = (w: number, d: number, rise: number, mat: THREE.Material, over = 0.35) => { const g = new THREE.Group(), half = w / 2 + over, slope = Math.hypot(half, rise), ang = Math.atan2(rise, half);
  for (const s of [-1, 1]) { mesh(new THREE.BoxGeometry(slope, 0.12, d + over * 2), mat, [s * half / 2, rise / 2, 0], g, [0, 0, -s * ang]);
    mesh(new THREE.BoxGeometry(slope * 0.98, 0.1, d + over * 2 - 0.05), std(SNOW, 0.9), [s * (half / 2) - s * Math.sin(ang) * 0.1, rise / 2 + Math.cos(ang) * 0.1, 0], g, [0, 0, -s * ang]); }
  const tri = new THREE.Shape(); tri.moveTo(-w / 2, 0); tri.lineTo(w / 2, 0); tri.lineTo(0, rise); tri.closePath();
  return { g, gable: new THREE.ShapeGeometry(tri) }; };

/** a bare winter tree (elm/maple): a trunk and three levels of branches, merged into one mesh; snow on the upper sides */
const bareTree = (seed: number, h: number) => { const geos: THREE.BufferGeometry[] = [];
  const limb = (a: THREE.Vector3, dir: THREE.Vector3, len: number, r: number, depth: number) => { const b = a.clone().addScaledVector(dir, len), geo = new THREE.CylinderGeometry(r * 0.65, r, len, 6);
    geo.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir)); geo.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2); geos.push(geo);
    if (depth <= 0) return; const n = depth > 1 ? 3 : 4;
    for (let i = 0; i < n; i++) { const k = seed * 13 + depth * 7 + i * 3, d = dir.clone().add(new THREE.Vector3(Math.cos(i * 2.1 + seed) * 0.9, 0.35 + rand(k) * 0.5, Math.sin(i * 2.1 + seed) * 0.9)).normalize();
      limb(b.clone().addScaledVector(dir, -len * rand(k * 2) * 0.3), d, len * (0.55 + rand(k * 3) * 0.2), r * 0.6, depth - 1); } };
  limb(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 1, 0), h * 0.42, h * 0.035, 3);
  const m = new THREE.Mesh(mergeGeometries(geos), std("#3E342E", 0.9)); m.castShadow = true; return m; };
/** a snowy pine: stacked cones with snow rims */
const pine = (h: number) => { const g = new THREE.Group(); mesh(new THREE.CylinderGeometry(h * 0.025, h * 0.035, h * 0.3, 8), std("#4A3A2E", 0.9), [0, h * 0.15, 0], g);
  for (let i = 0; i < 4; i++) { const r = h * (0.3 - i * 0.06), y = h * (0.25 + i * 0.18); mesh(new THREE.ConeGeometry(r, h * 0.34, 12), std("#2E4A38", 0.85), [0, y + h * 0.17, 0], g);
    mesh(new THREE.ConeGeometry(r * 0.82, h * 0.12, 12), std(SNOW, 0.9), [0, y + h * 0.29, 0], g); }
  return g; };

/** the shared set: the farm, the field, the launch site. Returns the root, the key light and the rocket pieces. */
const fieldSet = async (scene: THREE.Scene, gl: THREE.WebGLRenderer) => {
  const root = new THREE.Group(); scene.add(root);
  const [snow, env] = await Promise.all([pbr("snow_02", { rep: 3, w: 220, h: 220, tint: "#F2F5F8", nor: 0.8 }), hdr("kloppenheim_06_puresky_4k")]);
  setEnv(scene, gl, env, { intensity: 1.0, background: true, bgIntensity: 1.0, rotY: 0.6 });
  scene.fog = new THREE.Fog("#DCE2E8", 30, 140);
  const K = keyLight(scene, { dir: [0.45, 0.55, 0.7], color: "#FFF1E0", intensity: 2.4, size: 14 }); K.aim([0, 1, 0]);
  scene.add(new THREE.HemisphereLight("#DDE7F2", "#E9ECEF", 1.05)); gl.toneMappingExposure = 1.0;
  mesh(new THREE.PlaneGeometry(220, 220), snow, [0, 0, 0], root, [-Math.PI / 2, 0, 0]).castShadow = false;

  // ---- the cabbage field: rows of frozen heads in snowy furrows (instanced) ----
  const keepOut = (x: number, z: number) => (x > -5.2 && x < 2.2 && z > -2.2 && z < 5.2) || (x > -9 && x < -2.5 && z > 6 && z < 10.5);
  const spots: [number, number, number][] = [];
  for (let row = 0; row < 70; row++) for (let i = 0; i < 90; i++) { const x = -24 + row * 0.85 + (rand(row * 91 + i) - 0.5) * 0.12, z = -42 + i * 0.6 + (rand(row * 7 + i * 3) - 0.5) * 0.15;
    if (keepOut(x, z) || z > 8 || rand(row * 31 + i * 17) < 0.06) continue; spots.push([x, z, rand(row * 13 + i * 29)]); }
  const n = spots.length, dummy = new THREE.Object3D();
  const head = new THREE.InstancedMesh(new THREE.SphereGeometry(0.14, 16, 12), std("#9DBA74", 0.55), n);
  const leaves = new THREE.InstancedMesh(new THREE.SphereGeometry(0.21, 14, 6, 0, Math.PI * 2, Math.PI * 0.38, Math.PI * 0.34), new THREE.MeshStandardMaterial({ color: "#5F7E48", roughness: 0.7, side: THREE.DoubleSide }), n);
  const cap = new THREE.InstancedMesh(new THREE.SphereGeometry(0.105, 12, 6, 0, Math.PI * 2, 0, Math.PI * 0.32), std(SNOW, 0.85), n);
  const ridge = new THREE.InstancedMesh(new THREE.SphereGeometry(0.5, 10, 6), std("#EEF1F4", 0.95), Math.ceil(n / 3));
  spots.forEach(([x, z, r], i) => { const s = 0.8 + r * 0.45;
    dummy.position.set(x, 0.12 * s, z); dummy.rotation.set(0, r * 6, 0); dummy.scale.set(s, s * 0.88, s); dummy.updateMatrix(); head.setMatrixAt(i, dummy.matrix);
    dummy.position.set(x, 0.07 * s, z); dummy.rotation.set((r - 0.5) * 0.35, r * 9, (rand(i) - 0.5) * 0.35); dummy.scale.set(s, s * 0.75, s); dummy.updateMatrix(); leaves.setMatrixAt(i, dummy.matrix);
    dummy.position.set(x, 0.12 * s + 0.06 * s, z); dummy.rotation.set(0, 0, 0); dummy.scale.set(s * 1.05, s * 0.8, s * 1.05); dummy.updateMatrix(); cap.setMatrixAt(i, dummy.matrix);
    if (i % 3 === 0) { dummy.position.set(x + 0.42, -0.36, z + 0.2); dummy.scale.set(0.35, 0.8, 1.2); dummy.updateMatrix(); ridge.setMatrixAt(i / 3, dummy.matrix); } });
  for (const im of [head, leaves, cap, ridge]) { im.castShadow = im !== ridge; im.receiveShadow = true; im.userData.noClear = true; root.add(im); }
  ridge.renderOrder = 5;   // the snow ridges cut into the ground on purpose (a seam, not two coplanar faces): keep them out of the ZFIGHT probe

  // trampled snow round the launch site and the crew (a soft grey-blue blot, transparent: no z-fight)
  { const c = document.createElement("canvas"); c.width = c.height = 256; const x = c.getContext("2d")!; for (let i = 0; i < 70; i++) { const gr = x.createRadialGradient(0, 0, 0, 0, 0, 30); gr.addColorStop(0, "rgba(120,130,150,0.22)"); gr.addColorStop(1, "rgba(120,130,150,0)");
      x.save(); x.translate(40 + rand(i) * 176, 40 + rand(i * 3) * 176); x.scale(1, 0.6 + rand(i * 5)); x.fillStyle = gr; x.beginPath(); x.arc(0, 0, 30, 0, Math.PI * 2); x.fill(); x.restore(); }
    const m = mesh(new THREE.PlaneGeometry(9, 8), new THREE.MeshBasicMaterial({ map: canvasTex(c), transparent: true, depthWrite: false }), [-1.5, 0.004, 1.8], root, [-Math.PI / 2, 0, 0]); m.userData.noClear = true; m.castShadow = false; }

  // ---- the farmhouse (behind the crew, +z), the barn and silo, a second farm far off ----
  const house = (at: V3, yaw: number, w: number, d: number, h: number, wall: string, roof: string, glow: boolean) => { const g = new THREE.Group(); g.position.set(...at); g.rotation.y = yaw; root.add(g);
    const t = clapboard(wall, "rgba(120,110,100,0.35)"); t.repeat.set(w / 2.5, h / 2.5); const wm = new THREE.MeshStandardMaterial({ map: t, roughness: 0.8 });
    mesh(new THREE.BoxGeometry(w, h, d), wm, [0, h / 2, 0], g); const r = gableRoof(w, d, h * 0.55, std(roof, 0.75)); r.g.position.y = h; g.add(r.g);
    for (const s of [-1, 1]) { const gb = new THREE.Mesh(r.gable, wm); gb.position.set(0, h, s * (d / 2 + 0.001)); if (s < 0) gb.rotation.y = Math.PI; g.add(gb); }
    for (let i = 0; i < Math.floor(w / 1.8); i++) for (const y of [h * 0.3, h * 0.72]) { const win = farmWindow(0.8, 1.15, glow && rand(i + y) > 0.35); win.position.set(-w / 2 + 1.1 + i * 1.8, y, d / 2 + 0.01); g.add(win); }
    return g; };
  const fh = house([-11, 0, 17], Math.PI + 0.25, 8, 6, 5.2, "#F1EEE6", "#4A4E56", true);
  mesh(rbox(0.7, 2.2, 0.7, 0.03), std("#7A3A2E", 0.85), [2, 7.6, 0.8], fh);   // chimney
  { const smk = smokeCloud(30, 1.4, 0.3, "#E4E6EA"); smk.g.position.set(2, 8.8, 0.8); fh.add(smk.g); (fh.userData as { smk?: typeof smk }).smk = smk; }
  mesh(rbox(3.2, 0.15, 1.8, 0.03), std("#E9E6DE", 0.7), [0, 0.08, 3.9], fh); for (const x of [-1.5, 1.5]) mesh(new THREE.CylinderGeometry(0.07, 0.07, 2.6, 10), std("#F2EFE8", 0.6), [x, 1.3, 4.6], fh);
  const porch = gableRoof(3.4, 1.8, 0.6, std("#4A4E56", 0.75), 0.1); porch.g.position.set(0, 2.6, 3.9); fh.add(porch.g);
  mesh(new THREE.BoxGeometry(1.0, 2.1, 0.08), std("#5A2E22", 0.6), [0, 1.05, 3.02], fh);
  const barn = house([10, 0, 21], Math.PI - 0.35, 10, 8, 6.5, "#9C3328", "#3E4248", false);
  for (const x of [-1.3, 1.3]) { mesh(new THREE.BoxGeometry(2.4, 3.6, 0.06), std("#8A2E25", 0.8), [x, 1.8, 4.03], barn); const tr = std("#F2EFE8", 0.7);
    for (const [a, b] of [[-1, -1], [1, -1]]) mesh(new THREE.BoxGeometry(0.12, 4.3, 0.04), tr, [x, 1.8, 4.08], barn, [0, 0, Math.atan2(2.4, 3.6) * a * b]);
    mesh(new THREE.BoxGeometry(2.5, 0.12, 0.05), tr, [x, 3.6, 4.08], barn); }
  const silo = new THREE.Group(); silo.position.set(15.5, 0, 17); root.add(silo); mesh(new THREE.CylinderGeometry(1.6, 1.6, 10, 24), std("#B9B1A4", 0.85), [0, 5, 0], silo);
  mesh(new THREE.SphereGeometry(1.62, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2), std(SNOW, 0.85), [0, 10, 0], silo); for (const y of [2, 4, 6, 8]) mesh(new THREE.TorusGeometry(1.61, 0.03, 6, 32).rotateX(Math.PI / 2), std("#55504A", 0.6, 0.5), [0, y, 0], silo);
  house([-16, 0, -34], 0.3, 7, 5, 4.6, "#EDE8DE", "#50545A", false); house([14, 0, -38], -0.4, 9, 7, 5.8, "#8E3127", "#3E4248", false);
  // rail fences (post and two rails), along the field edges
  const post = new THREE.CylinderGeometry(0.06, 0.07, 1.3, 7), railG = new THREE.BoxGeometry(2.4, 0.08, 0.06), wood = std("#6B5A4A", 0.9), snowTop = std(SNOW, 0.9);
  const fence = (a: [number, number], b: [number, number]) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), k = Math.ceil(L / 2.4), yaw = -Math.atan2(b[1] - a[1], b[0] - a[0]);
    for (let i = 0; i <= k; i++) { const x = a[0] + ((b[0] - a[0]) * i) / k, z = a[1] + ((b[1] - a[1]) * i) / k; mesh(post, wood, [x, 0.6, z], root, [0, 0, (rand(i + x) - 0.5) * 0.08]); mesh(new THREE.SphereGeometry(0.075, 8, 4, 0, Math.PI * 2, 0, Math.PI / 2), snowTop, [x, 1.25, z], root);
      if (i < k) for (const y of [0.55, 1.0]) { const m = mesh(railG, wood, [x + (b[0] - a[0]) / k / 2, y, z + (b[1] - a[1]) / k / 2], root, [0, yaw, 0]); m.scale.x = L / k / 2.4; } } };
  fence([-26, 9.5], [-9.5, 9.5]); fence([-2, 9.5], [24, 9.5]); fence([-26, 9.5], [-26, -40]); fence([25, 9.5], [25, -40]);
  // trees: bare elms along the fences, a pine wind-break behind the barn, a far tree line
  for (let i = 0; i < 22; i++) { const t = bareTree(i, 7 + rand(i) * 5), side = i % 3; t.position.set(side === 0 ? -29 + rand(i) * 2 : side === 1 ? 28 + rand(i) * 2 : -20 + i * 2.2, 0, side === 2 ? 13 + rand(i * 3) * 4 : -38 + i * 2.6); t.rotation.y = rand(i * 5) * 6; root.add(t); }
  for (let i = 0; i < 30; i++) { const p = pine(6 + rand(i * 7) * 5); p.position.set(-40 + i * 2.8 + rand(i) * 1.5, 0, -48 - rand(i * 3) * 6); root.add(p); }
  for (let i = 0; i < 10; i++) { const p = pine(7 + rand(i * 11) * 4); p.position.set(4 + i * 2.2, 0, 27 + rand(i) * 3); root.add(p); }
  // the launch site: instrument shed, oxygen cylinder on a sled, a movie camera on a tripod, crates, a lantern
  const shed = new THREE.Group(); shed.position.set(-4.6, 0, 4.4); shed.rotation.y = 0.5; root.add(shed);
  mesh(new THREE.BoxGeometry(1.8, 1.9, 1.4), std("#7A6250", 0.85), [0, 0.95, 0], shed); const sr = gableRoof(1.8, 1.4, 0.5, std("#4A4E56", 0.75), 0.15); sr.g.position.y = 1.9; shed.add(sr.g);
  mesh(new THREE.BoxGeometry(0.7, 1.5, 0.04), std("#5A4636", 0.8), [0.3, 0.8, 0.72], shed);
  const sled = new THREE.Group(); sled.position.set(-0.9, 0, 1.6); sled.rotation.y = 0.9; root.add(sled);
  for (const s of [-1, 1]) mesh(rbox(1.3, 0.05, 0.06, 0.02), std("#5A4636", 0.8), [0, 0.12, s * 0.25], sled); mesh(rbox(1.1, 0.04, 0.6, 0.02), std("#7A6250", 0.8), [0, 0.18, 0], sled);
  const cyl = await model("propane_tank"); place(sled, cyl, [0, 0.2, 0], 0, 0.9); cyl.rotation.z = Math.PI / 2;
  const tri = new THREE.Group(); tri.position.set(-3.6, 0, 2.2); tri.rotation.y = 2.3; root.add(tri);
  for (let i = 0; i < 3; i++) mesh(new THREE.CylinderGeometry(0.015, 0.02, 1.4, 6), std("#5A4636", 0.7), [Math.sin(i * 2.1) * 0.25, 0.65, Math.cos(i * 2.1) * 0.25], tri, [Math.cos(i * 2.1) * 0.35, 0, -Math.sin(i * 2.1) * 0.35]);
  mesh(rbox(0.22, 0.26, 0.36, 0.02), std("#2A2624", 0.5, 0.3), [0, 1.42, 0], tri); for (const z of [-0.08, 0.1]) mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.04, 20), std("#2A2624", 0.5, 0.3), [0, 1.62, z], tri, [Math.PI / 2, 0, 0]);
  mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.12, 14), std("#3A3A3A", 0.3, 0.6), [0, 1.42, 0.24], tri, [Math.PI / 2, 0, 0]);
  for (const [id, x, z, yaw] of [["wooden_crate_02", -5.2, 2.2, 0.4], ["wooden_crate_01", -2.9, 4.6, 0.1], ["wooden_bucket_01", -1.6, 3.9, 0], ["metal_toolbox", -2.5, 3.6, 0.6], ["vintage_oil_lamp", -4.95, 2.2, 0]] as [string, number, number, number][]) {
    const m = await model(id); place(root, m, [x, id === "vintage_oil_lamp" ? 0.62 : 0, z], yaw); }
  const sign = signMesh("AUBURN, MASS. · MARCH 16, 1926", 2.2, 0.34, { bg: "#3A2E24", fg: "#F1E6C8", font: "Playfair" }, 0.15); sign.position.set(-4.6 + 0.3, 2.15, 4.4 + 0.6); sign.rotation.y = 0.5; root.add(sign);
  // the rocket in its frame at the origin
  const fr = launchFrame(); root.add(fr);
  const rk = rocket1926(); rk.position.set(0, 0.12, 0); root.add(rk);
  const nozzle = (rk.userData.nozzle as THREE.Vector3).clone();
  const fl = flame(0.9, 0.09); fl.g.position.copy(nozzle); rk.add(fl.g);
  const baseSmoke = smokeCloud(60, 0.9, 0.7, "#EDEBE8"); baseSmoke.g.position.set(0, 0.15, 0); root.add(baseSmoke.g);
  return { root, K, rk, fl, nozzle, baseSmoke, farmSmoke: (fh.userData as { smk: ReturnType<typeof smokeCloud> }).smk };
};

// ======================================================================================== scene 8 ====
export const buildField = async (scene: THREE.Scene, gl: THREE.WebGLRenderer): Promise<Place> => {
  const [S0, S1] = SCENES.field;
  const set = await fieldSet(scene, gl), { root, K, rk, fl, baseSmoke } = set;
  const chars = new THREE.Group(); chars.scale.setScalar(D_SCALE); root.add(chars);
  const G = goddard(0), SACHS = TOWN[1], ROOPE = TOWN[3];
  const GP: [number, number] = [-2.2, 2.6], SP: [number, number] = [-1.55, 1.05], RP: [number, number] = [-3.15, 2.0];
  // cuts on the voice
  const C1 = wf(80) - 3, C2 = wf(83) - 3, C3 = wf(86) - 3, C4 = wf(95) - 3, C5 = wf(98) + 6;   // "he launched" · "the world's" · "rocket." · "About" · after "high."
  const IG = wf(81) + 3;                 // ignition on "launched"
  const L0 = wf(86) - 1, L1 = wf(98) - 2; // lift-off on "rocket." … it falls into the cabbages near "high."
  const LAND: V3 = [9, 0.35, -12];
  const path = (f: number) => { const u = Math.min(1, Math.max(0, (f - L0) / (L1 - L0))), y = 0.12 + 12 * (1 - (1 - 2 * u) ** 2) * (u < 0.5 ? 1 : 1) + (LAND[1] - 0.12) * u;
    return { u, p: new THREE.Vector3(LAND[0] * u * u * 0.4 + LAND[0] * 0.6 * u, y, LAND[2] * u * u * 0.4 + LAND[2] * 0.6 * u) }; };
  // the smoke trail behind the flying rocket
  const trail = smokeCloud(1, 1, 1); void trail;
  const tc = document.createElement("canvas"); tc.width = tc.height = 64; { const x = tc.getContext("2d")!, gr = x.createRadialGradient(32, 32, 2, 32, 32, 32); gr.addColorStop(0, "rgba(255,255,255,0.9)"); gr.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); }
  const ttex = canvasTex(tc), puffs: THREE.Sprite[] = [];
  for (let i = 0; i < 70; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: ttex, color: "#ECEAE6", transparent: true, depthWrite: false, opacity: 0 })); s.userData.noClear = true; root.add(s); puffs.push(s); }
  const burst = smokeCloud(40, 1.3, 1.2, "#F6F7F8"); burst.g.position.set(LAND[0], 0.1, LAND[2]); root.add(burst.g);
  // the "≈ 12 m" marker: a dashed line from the ground to the top of the arc and a label
  const apex = path((L0 + L1) / 2).p;
  const dash = new THREE.Group(), dashMat = new THREE.MeshBasicMaterial({ color: "#FFFFFF", transparent: true, depthTest: false, toneMapped: false });
  for (let y = 0.2; y < apex.y; y += 0.9) { const d = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.5, 0.1), dashMat); d.position.set(apex.x + 0.6, y + 0.25, apex.z); d.renderOrder = 9; d.userData.noClear = true; dash.add(d); }
  { const cap = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.1, 0.1), dashMat); cap.position.set(apex.x + 0.6, apex.y, apex.z); cap.renderOrder = 9; dash.add(cap); }
  root.add(dash);
  const lc = document.createElement("canvas"); lc.width = 512; lc.height = 192; { const x = lc.getContext("2d")!; x.font = "900 120px Montserrat"; x.textAlign = "center"; x.lineWidth = 18; x.strokeStyle = "#111"; x.lineJoin = "round"; x.strokeText("12 m", 256, 140); x.fillStyle = "#FFD86A"; x.fillText("12 m", 256, 140); }
  const label = new THREE.Sprite(new THREE.SpriteMaterial({ map: canvasTex(lc), transparent: true, depthTest: false })); label.scale.set(5.6, 2.1, 1); label.renderOrder = 10; label.userData.noClear = true; root.add(label);
  const torch = flame(0.12, 0.03);   // the blowtorch flame at the end of Sachs's pole
  const pole = mesh(new THREE.CylinderGeometry(0.012, 0.014, 1, 8), std("#6A5038", 0.7), [0, 0, 0], root); pole.userData.noClear = true; root.add(torch.g);
  const faceLight = new THREE.PointLight("#FFB060", 0, 6, 1.6); root.add(faceLight);

  return {
    frame: (f: number) => {
      set.farmSmoke.update(f + 200, 1);
      // ---- the rocket ----
      const burn = f < IG ? 0 : Math.min(1, (f - IG) / 6) * (f < L1 ? 1 : 0), flying = f >= L0;
      const pr = path(f), pPrev = path(f - 1.5), vel = pr.p.clone().sub(pPrev.p);
      if (flying && vel.lengthSq() > 1e-6) { rk.position.copy(pr.p); rk.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), vel.normalize()); }
      else { rk.position.set(0, 0.12, 0); rk.quaternion.identity(); }
      if (f >= L1) { rk.position.set(LAND[0], 0.25, LAND[2]); rk.quaternion.setFromEuler(new THREE.Euler(2.1, 0.4, 0.3)); }
      fl.update(f, burn * (flying ? 1.25 : 0.8 + 0.2 * Math.sin(f)));
      baseSmoke.update(Math.max(0, f - IG), f >= IG ? (f < L0 + 30 ? 1 : 0.6) : 0);
      puffs.forEach((s, i) => { const born = L0 + i * ((L1 - L0) / puffs.length), age = f - born, m = s.material as THREE.SpriteMaterial;
        if (age < 0 || f < L0) { m.opacity = 0; return; } const q = path(born).p; s.position.set(q.x + Math.sin(i) * age * 0.01, q.y - 0.6 + age * 0.01, q.z); s.scale.setScalar(0.5 + age * 0.04); m.opacity = 0.75 * Math.max(0, 1 - age / 80); });
      burst.update(Math.max(0, f - L1), f >= L1 ? 1 : 0);
      const mk = Math.min(1, Math.max(0, (f - (wf(96) - 4)) / 6)) * (f < C5 ? 1 : 0); dashMat.opacity = mk; (label.material as THREE.SpriteMaterial).opacity = mk; dash.visible = label.visible = mk > 0.01;
      // ---- the people ----
      const toward = (from: [number, number], to: THREE.Vector3 | V3) => { const t = Array.isArray(to) ? to : [to.x, to.y, to.z]; return Math.atan2(t[0] - from[0], t[2] - from[1]); };
      const look = f < L0 ? new THREE.Vector3(0, 2.2, 0) : pr.p;
      const lookUp = Math.min(0.35, Math.max(0, (look.y - 2) / 20));
      // Goddard: 8a he faces the camera (turned towards the field), then watches the rocket
      const gTurn = f < C1 ? 0.55 : f >= C5 ? toward(GP, LAND) - 0.2 : toward(GP, look);
      const gH: V3 = [toD(GP[0]), 1.21, toD(GP[1])], gL = (r: number, u: number, fw: number) => local(gH, gTurn, r, u, fw);
      const gFace = f < C2 ? F.godDetermined : f < C4 ? F.godEager : f < C5 ? F.godExcited : { ...F.godExcited, mouth: "smile", eyes: "moon", lid: 0.8 } as typeof F.godExcited;
      const gPose = stance({ at: [gH[0], gH[2]], turn: gTurn, weight: 1, open: 0.1, handR: [0, 0, 0], handL: [0, 0, 0],
        handRAt: f >= C5 ? gL(0.3, 0.75, 0.45) : gL(0.33, 0.25, 0.12), handLAt: f >= C5 ? gL(-0.3, 0.75, 0.45) : gL(-0.33, 0.25, 0.12),
        face: { ...gFace, blink: blinkAt(f, [S0 + 20, C1 + 6, C4 + 14]) }, head: { turn: gTurn, tilt: 0, dy: lookUp * 0.1 } });
      // Sachs: the blowtorch on a long pole, reaching to the motor; he pulls back after ignition
      const sTurn = toward(SP, [0, 0, 0]), sH: V3 = [toD(SP[0]), 1.21, toD(SP[1])], sL = (r: number, u: number, fw: number) => local(sH, sTurn, r, u, fw);
      const sPose = stance({ at: [sH[0], sH[2]], turn: sTurn, weight: -1, open: 0.15, handR: [0, 0, 0], handL: [0, 0, 0], handRAt: sL(0.25, 0.75, 0.75), handLAt: sL(-0.1, 0.55, 0.45),
        face: { ...(f < IG ? F.serious : F.shocked), blink: blinkAt(f, [S0 + 30]) }, head: { turn: sTurn, tilt: 0 } });
      const rTurn = toward(RP, look), rH: V3 = [toD(RP[0]), 1.21, toD(RP[1])], rL = (r: number, u: number, fw: number) => local(rH, rTurn, r, u, fw);
      const rPose = stance({ at: [rH[0], rH[2]], turn: rTurn, weight: 1, open: 0.08, handR: [0, 0, 0], handL: [0, 0, 0], handRAt: rL(0.15, 0.78, 0.5), handLAt: rL(-0.12, 0.6, 0.5),
        face: { ...(f < L0 ? F.reading : F.shocked), blink: blinkAt(f, [S0 + 40, C3 + 20]) }, head: { turn: rTurn, tilt: 0, dy: lookUp * 0.1 } });
      const gHead = headOf(gPose);
      // ---- shots ----
      let cam: Cam, hero: { i: number; minH: number } | undefined;
      if (f < C1) { // 8a: low over the cabbage rows, crane up and in to Goddard beside his rocket
        const end = faceShot(gHead, { az: -0.25, el: 0.1, ry: 0.1, fx: 0.4, fy: 0.3, fov: 46 });
        cam = move(f, S0, C1, { pos: [gHead[0] + 4.6, 1.7, gHead[2] + 5.0], target: [gHead[0] + 1.7, 1.2, gHead[2] - 2.5], fov: 52 }, end, (x) => 0.25 * x + 0.75 * easeInOut(x));
        if (f > C1 - 40) hero = { i: 0, minH: 0.34 };
      } else if (f < C2) { // 8b: ignition insert, low on the frame, looking up at the motor; the pole torch comes in
        const n = rk.localToWorld(set.nozzle.clone());
        cam = move(f, C1, C2, { pos: [n.x + 1.0, 1.15, n.z + 1.7], target: [n.x - 0.05, n.y - 0.35, n.z], fov: 50 }, { pos: [n.x + 0.85, 1.25, n.z + 1.45], target: [n.x - 0.05, n.y - 0.45, n.z], fov: 50 }, easeOut);
      } else if (f < C3) { // 8c: Goddard's face in the flame light, a slow push
        cam = move(f, C2, C3, faceShot(gHead, { az: gTurn - 0.35, el: 0.04, ry: 0.13, fx: 0.5, fy: 0.3, fov: 44 }), faceShot(gHead, { az: gTurn - 0.25, el: 0.02, ry: 0.16, fx: 0.5, fy: 0.3, fov: 44 }), (x) => 0.5 * x + 0.5 * easeInOut(x));
        hero = { i: 0, minH: 0.34 };
      } else if (f < C4) { // 8d: lift-off: low by the frame, the camera tilts and rises with the rocket
        const t = pr.p, a = Math.min(1, (f - C3) / (C4 - C3));
        cam = { pos: [3.2 - a * 1.0, 0.9 + a * 2.2, 5.2 + a * 1.5], target: [t.x * 0.9, Math.max(1.6, t.y * 0.92), t.z * 0.9], fov: 52 - a * 6 };
      } else if (f < C5) { // 8e: the whole arc from across the field; the "12 m" marker; it falls into the cabbages
        const t = pr.p;
        cam = move(f, C4, C5, { pos: [16.5, 2.4, 10.5], target: [4.6, 6.2, -8.5], fov: 60 }, { pos: [15.5, 2.0, 9.5], target: [5.6, Math.max(2.6, t.y * 0.5), -10], fov: 60 }, (x) => x); void t;
      } else { // 8f: Goddard, proud, the smoke rising behind him from where it fell
        cam = move(f, C5, S1, faceShot(gHead, { az: gTurn - 0.75, el: 0.06, ry: 0.13, fx: 0.46, fy: 0.3, fov: 44 }), faceShot(gHead, { az: gTurn - 0.6, el: 0.05, ry: 0.15, fx: 0.46, fy: 0.3, fov: 44 }), (x) => 0.5 * x + 0.5 * easeOut(x));
        hero = { i: 0, minH: 0.34 };
      }
      // the pole and its torch, from Sachs's solved right hand to the motor (pulled back after ignition)
      { const h = new THREE.Vector3(...jointOf(sPose, "handR", cam.pos)), n = rk.localToWorld(set.nozzle.clone()), back = Math.min(1, Math.max(0, (f - IG - 4) / 10));
        const tip = f < L0 ? n.clone().add(new THREE.Vector3(-0.1, -0.12, 0.08)).lerp(h.clone().add(new THREE.Vector3(0.6, 0.5, -0.3)), back) : h.clone().add(new THREE.Vector3(0.6, 0.5, -0.3));
        const d = tip.clone().sub(h); pole.position.copy(h.clone().add(tip).multiplyScalar(0.5)); pole.scale.set(1, d.length(), 1); pole.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
        torch.g.position.copy(tip); torch.g.quaternion.copy(pole.quaternion).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI, 0, 0))); torch.update(f, f < L0 ? 1 : 0); }
      faceLight.position.set(gHead[0] + 0.9, gHead[1] + 0.4, gHead[2] - 0.9); faceLight.intensity = f >= IG && f < L0 + 20 ? 2.2 + 0.6 * Math.sin(f * 1.9) : 0;
      { const rgt = new THREE.Vector3().subVectors(new THREE.Vector3(...cam.target), new THREE.Vector3(...cam.pos)).cross(new THREE.Vector3(0, 1, 0)).normalize();
        label.position.set(apex.x + 0.6, apex.y * 0.55, apex.z).addScaledVector(rgt, 2.1); }
      // 8f: the assistants have run off towards the fallen rocket (out of this shot)
      const cast: Actor[] = f >= C5 ? [{ m: G, pose: gPose }] : [{ m: G, pose: gPose }, { m: SACHS, pose: sPose }, { m: ROOPE, pose: rPose }];
      return { hero, cam, cast, light: K.dir, chars, shadow: "#3A4050", shadowStrength: 0.38, site: { color: "#F4F6FA", ambient: "#EEF2F8" } };
    },
  };
};

// ======================================================================================== scene 9 ====
/** "People laughed again.": neighbours at the fence, crying with laughter; the fallen rocket smokes in the field behind them */
export const buildSpectators = async (scene: THREE.Scene, gl: THREE.WebGLRenderer): Promise<Place> => {
  const [S0, S1] = SCENES.spectators;
  const set = await fieldSet(scene, gl), { root, K, rk, fl, baseSmoke } = set;
  rk.position.set(9, 0.25, -12); rk.quaternion.setFromEuler(new THREE.Euler(2.1, 0.4, 0.3)); fl.update(0, 0);
  const wisp = smokeCloud(30, 0.8, 0.4, "#E8E8E6"); wisp.g.position.set(9, 0.2, -12); root.add(wisp.g); void baseSmoke;
  const chars = new THREE.Group(); chars.scale.setScalar(D_SCALE); root.add(chars);
  const LAUGH = { grin: 1, tears: 1 } as const;
  // at the fence (z ≈ 9.5) looking into the field (-z), towards the camera that stands in the field
  const CROWD: { m: Member; at: [number, number]; act: "belly" | "knee" | "point" | "slap"; seed: number }[] = [
    { m: TOWN[0], at: [1.7, 8.65], act: "point", seed: 2 }, { m: TOWN[2], at: [2.45, 8.95], act: "belly", seed: 3 },
    { m: TOWN[4], at: [3.2, 8.6], act: "knee", seed: 5 }, { m: TOWN[1], at: [3.95, 8.95], act: "slap", seed: 7 },
  ];
  const C1 = S0 + 14, C2 = S0 + 28;
  return {
    frame: (f: number) => {
      set.farmSmoke.update(f + 200, 1); wisp.update(f - S0 + 60, 0.7);
      const cast: Actor[] = CROWD.map((c) => { const turn = Math.PI + (c.at[0] - 2.8) * -0.12, hips: V3 = [toD(c.at[0]), 1.21, toD(c.at[1])], L = (r: number, u: number, fw: number) => local(hips, turn, r, u, fw);
        const bob = 0.05 * Math.sin(f / 2.4 + c.seed);
        const hR = c.act === "point" ? L(0.55, 1.15 + bob, 0.9) : c.act === "knee" ? L(0.32, -0.25 + bob, 0.55) : c.act === "slap" ? L(0.32, 0.3 + Math.abs(Math.sin(f / 2.2)) * 0.25, 0.55) : L(0.18, 0.47, 0.44);
        const hL = c.act === "knee" ? L(-0.3, -0.25 - bob, 0.55) : L(-0.18, 0.47, 0.44);
        const p = stance({ at: [hips[0], hips[2]], turn, weight: c.seed % 2 ? 1 : -1, open: 0.12, handR: [0, 0, 0], handL: [0, 0, 0], handRAt: hR, handLAt: hL, face: F.laugh, head: { turn, tilt: 0 } });
        return { m: c.m, pose: laughing(p, f, { phase: c.seed * 3, amp: 1.15, side: c.seed % 2 ? 0.22 : -0.22, fold: c.act === "knee" ? 0.3 : c.act === "belly" ? 0.24 : 0.14 }), over: { ...LAUGH, seed: c.seed } }; });
      const heads = cast.map((a) => headOf(a.pose as Pose3));
      let cam: Cam;
      if (f < C1) { const mid: V3 = [(heads[1][0] + heads[2][0]) / 2, (heads[1][1] + heads[2][1]) / 2, (heads[1][2] + heads[2][2]) / 2];   // 9a: two of them, a push-in
        cam = move(f, S0, C1, faceShot(mid, { az: Math.PI + 0.25, el: 0.08, dist: 4.8, fx: 0.47, fy: 0.3, fov: 44 }), faceShot(mid, { az: Math.PI + 0.15, el: 0.07, dist: 4.3, fx: 0.47, fy: 0.3, fov: 44 }), easeOut);
      } else if (f < C2) { // 9b: the knee-slapper, close, crying with laughter
        cam = move(f, C1, C2, faceShot(heads[2], { az: Math.PI - 0.3, el: 0.1, ry: 0.14, fx: 0.55, fy: 0.3, fov: 44 }), faceShot(heads[2], { az: Math.PI - 0.15, el: 0.06, ry: 0.155, fx: 0.55, fy: 0.3, fov: 44 }), (x) => 0.5 * x + 0.5 * easeInOut(x));
      } else { // 9c: the pointer and the belly-holder, an arc and push
        const mid: V3 = [(heads[0][0] + heads[1][0]) / 2, (heads[0][1] + heads[1][1]) / 2, (heads[0][2] + heads[1][2]) / 2];
        cam = move(f, C2, S1, faceShot(mid, { az: Math.PI - 0.35, el: 0.1, dist: 4.9, fx: 0.47, fy: 0.3, fov: 44 }), faceShot(mid, { az: Math.PI - 0.2, el: 0.08, dist: 4.5, fx: 0.47, fy: 0.3, fov: 44 }), (x) => 0.4 * x + 0.6 * easeOut(x));
      }
      return { cam, cast, light: K.dir, chars, shadow: "#3A4050", shadowStrength: 0.38, site: { color: "#F4F6FA", ambient: "#EEF2F8" } };
    },
  };
};
