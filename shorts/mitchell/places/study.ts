// SCENE 11 · MITCHELL'S STUDY, 1936: late sun, a tall window on a sunset sky with planes passing, books, photographs, the framed old front
// page, a calendar. He is grey, in a brown suit; eyes open, calm, a little sad, never beaten.
import * as THREE from "three";
import { hdr, model, pbr, place, sizeOf } from "../../goddard/lib/assets";
import { mesh, motes, lightShaft, rand, room, std } from "../../goddard/lib/set";
import { canvasTex, newspaper } from "../../goddard/lib/paper";
import { D_SCALE, keyLight, setEnv, type Actor, type Keep, type Place } from "../lib/stage";
import { F, MITCHELL_OLD } from "../lib/chars";
import { fit, shotCam, shotIndex, type Ball, type Shot } from "../lib/shot";
import { balls, person, type Who } from "../lib/acting";
import { framed, poleFlag, rugTex, seaPainting, usFlagTex } from "../lib/art";
import { toyBiplane } from "../lib/planes";
import { martin } from "../lib/bomber";
import { Bag } from "../lib/bag";
import type { V3 } from "../../../kit/character/skeleton";
import { SCENES, wf } from "../timing";
const PI = Math.PI, K = { a: SCENES.s11[0], b: wf(101) - 2, c: wf(106) - 3, d: wf(109) - 3 };
const cal = () => { const c = document.createElement("canvas"); c.width = 600; c.height = 760; const x = c.getContext("2d")!; x.fillStyle = "#FBF7EA"; x.fillRect(0, 0, 600, 760); x.fillStyle = "#B8322A"; x.fillRect(0, 0, 600, 250); x.fillStyle = "#FFFFFF"; x.textAlign = "center"; x.font = "210px Oswald"; x.fillText("1936", 300, 210); x.fillStyle = "#2A2424"; x.font = "70px Oswald"; x.fillText("FEBRUARY", 300, 335); x.font = "44px Oswald"; for (let i = 0; i < 29; i++) { const d = i + 6; x.fillText(String(i + 1), 62 + (d % 7) * 79, 410 + Math.floor(d / 7) * 72); } return canvasTex(c); };
const sunset = () => { const c = document.createElement("canvas"); c.width = 1024; c.height = 1024; const x = c.getContext("2d")!, g = x.createLinearGradient(0, 0, 0, 1024); g.addColorStop(0, "#6FA9DC"); g.addColorStop(0.4, "#F7D9A4"); g.addColorStop(0.62, "#FFB56B"); g.addColorStop(0.75, "#F58A5A"); x.fillStyle = g; x.fillRect(0, 0, 1024, 1024); for (let i = 0; i < 70; i++) { const px = rand(i) * 1024, py = 150 + 480 * rand(i * 3), w = 60 + 150 * rand(i * 7); x.fillStyle = `rgba(255,${205 + 40 * rand(i)},${180 + 50 * rand(i * 2)},0.22)`; for (let k = 0; k < 5; k++) { x.beginPath(); x.ellipse(px + (k - 2) * w * 0.3, py + 9 * Math.sin(k * 2 + i), w * 0.34, 13 + 9 * rand(i + k), 0, 0, 7); x.fill(); } }
  for (const [y, col, a] of [[740, "#8C8FAE", 40], [800, "#6F8C74", 30], [860, "#557A4C", 18]] as const) { x.fillStyle = col; x.beginPath(); x.moveTo(0, 1024); for (let i = 0; i <= 64; i++) x.lineTo(i * 16, y + a * Math.sin(i * 0.33 + y) + a * 0.4 * Math.sin(i * 1.1)); x.lineTo(1024, 1024); x.fill(); } return canvasTex(c); };

export const buildStudy = async (scene: THREE.Scene, gl: THREE.WebGLRenderer): Promise<Place> => {
  const root = new THREE.Group(); scene.add(root); scene.background = new THREE.Color("#2b2622"); const W = 6.4, Dp = 6, H = 3.1, WX = 0.95, WY = 1.72, WW = 1.7, WH = 1.75;
  const [floor, wall, panel, ceil, env] = await Promise.all([pbr("herringbone_parquet", { rep: 1.6, w: W, h: Dp, rough: 0.7 }), pbr("painted_plaster_wall", { rep: 2.5, w: 6.4, h: 3.1, tint: "#CFE0C8" }), pbr("american_walnut_veneer", { rep: 1.4, w: 6.4, h: 0.8, tint: "#E0B088", rough: 0.6 }), pbr("plastered_wall_04", { rep: 3, w: W, h: Dp, tint: "#F6F0E2" }), hdr("brown_photostudio_01_1k")]);
  setEnv(scene, gl, env, { intensity: 0.7 }); gl.toneMappingExposure = 1.2; root.add(room({ w: W, d: Dp, h: H, floor, wall, wainscot: panel, wainH: 0.78, ceil, skip: ["back"] }));
  const wal = std("#7A4A2B", 0.45), walD = std("#54301B", 0.5), cream = std("#F3EBD8", 0.7), brass = std("#D9A93F", 0.28, 0.85), z0 = -Dp / 2;
  // the back wall with a real opening
  for (const [w, h, x, y] of [[WX - WW / 2 + W / 2, H, (-W / 2 + WX - WW / 2) / 2, H / 2], [W / 2 - WX - WW / 2, H, (W / 2 + WX + WW / 2) / 2, H / 2], [WW, WY - WH / 2, WX, (WY - WH / 2) / 2], [WW, H - WY - WH / 2, WX, (H + WY + WH / 2) / 2]] as const) mesh(new THREE.BoxGeometry(w, h, 0.2), wall, [x, y, z0 - 0.1], root);
  const b = new Bag(); b.box(W - 0.24, 0.74, 0.04, panel, [0, 0.37, z0 + 0.02]); b.box(W - 0.24, 0.06, 0.09, walD, [0, 0.77, z0 + 0.045]);
  for (const [w, h, x, y] of [[0.12, WH + 0.2, WX - WW / 2 - 0.02, WY], [0.12, WH + 0.2, WX + WW / 2 + 0.02, WY], [WW + 0.3, 0.14, WX, WY + WH / 2 + 0.05]] as const) b.box(w, h, 0.12, cream, [x, y, z0 + 0.03 + (w > 1 ? 0.004 : 0)], [0, 0, 0], 0.01); b.box(WW + 0.36, 0.07, 0.26, cream, [WX, WY - WH / 2 - 0.02, z0 + 0.09], [0, 0, 0], 0.01); for (const x of [-WW / 6, WW / 6]) b.box(0.045, WH, 0.05, cream, [WX + x, WY, z0 - 0.09]); for (const y of [-0.28, 0.3]) b.box(WW, 0.045, 0.046, cream, [WX, WY + y, z0 - 0.09]);
  for (const s of [-1, 1]) { b.box(0.12, 0.12, Dp - 0.3, cream, [s * (W / 2 - 0.06), H - 0.07, 0]); } b.box(W - 0.3, 0.12, 0.12, cream, [0, H - 0.072, z0 + 0.06]); b.bar([WX - 1.25, 2.78, z0 + 0.14], [WX + 1.25, 2.78, z0 + 0.14], 0.022, brass, 12); root.add(b.build("study"));
  for (const sg of [-1, 1]) { const g = new THREE.PlaneGeometry(0.5, 2.3, 40, 20), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i) / 0.5, v = p.getY(i) / 2.3, tie = 1 - 0.42 * Math.exp(-((v + 0.1) ** 2) / 0.02); p.setX(i, (u * tie + sg * (1 - tie) * 0.45) * 0.5); p.setZ(i, 0.04 * Math.sin(u * 30)); } g.computeVertexNormals(); mesh(g, std("#A8472F", 0.85, 0, { side: THREE.DoubleSide }), [WX + sg * 1.02, 1.62, z0 + 0.15], root); }
  const sky = mesh(new THREE.PlaneGeometry(26, 26), new THREE.MeshBasicMaterial({ map: sunset(), toneMapped: false }), [2, 4.5, -19], root); sky.castShadow = false; sky.receiveShadow = false;
  const fleet = [0, 1, 2].map((i) => { const p = martin(String(i + 1)); p.g.scale.setScalar(0.12); root.add(p.g); return p; });
  const KL = keyLight(scene, { dir: [0.45, 0.62, 0.66], color: "#FFDDB0", intensity: 2.6, size: 4, mapSize: 4096 }); KL.aim([0, 1, -1]); scene.add(new THREE.HemisphereLight("#FFF0DC", "#8E6A4E", 1.2)); const glow = new THREE.PointLight("#FFB56B", 6, 5, 1.4); glow.position.set(WX, 1.9, z0 + 0.7); root.add(glow); const sh = lightShaft(1.4, 1.5, 2.4, "#FFC98A", 0.09); sh.position.set(WX, 1.9, z0 + 0.35); sh.rotation.set(0.9, PI / 2, 0, "YXZ"); root.add(sh);
  const rug = mesh(new THREE.BoxGeometry(4.0, 0.014, 2.8), new THREE.MeshStandardMaterial({ map: rugTex(), roughness: 0.95, color: "#FFC8A8" }), [0, 0.007, 0.1], root); rug.castShadow = false;
  const put = async (id: string, at: V3, r = 0, s = 1) => place(root, await model(id), at, r, s), sit = async (id: string, h: number, at: V3, r = 0) => { const m = await model(id), z = sizeOf(m); return place(root, m, at, r, h / z.y); };
  // left wall: books, calendar, armchair; right wall: cabinet, flag, photographs; back wall: the framed front page
  await sit("wooden_bookshelf_worn", 2.05, [-W / 2 + 0.3, 0, -1.75], PI / 2); await put("ArmChair_01", [-1.7, 0, 0.1], 0.85, 1.0); await put("side_table_01", [-1.05, 0, -0.55], 0.4, 1); await put("desk_lamp_arm_01", [-1.12, 0.555, -0.6], 0.8, 0.8); await put("potted_plant_02", [-2.6, 0, 1.6], 0.5, 1); await put("drawer_cabinet", [W / 2 - 0.32, 0, 0.55], -PI / 2, 0.8); await put("vintage_grandfather_clock_01", [W / 2 - 0.4, 0, -1.3], -PI / 2, 1).catch(() => null);
  const calM = cal(), cm = mesh(new THREE.BoxGeometry(0.02, 0.62, 0.49), [std("#EEE", 0.9), std("#EEE", 0.9), std("#EEE", 0.9), std("#EEE", 0.9), std("#EEE", 0.9), std("#EEE", 0.9)] as unknown as THREE.Material, [-W / 2 + 0.02, 1.75, -0.35], root); (cm.material as unknown as THREE.Material[])[0] = new THREE.MeshStandardMaterial({ map: calM, roughness: 0.9 });
  const page = canvasTex(newspaper({ masthead: "The Times", date: "WASHINGTON, DECEMBER 18, 1925", headline: ["MITCHELL", "FOUND GUILTY"], sub: "Court suspends the flying officer for five years", seed: 5, photo: "none" })), fr = framed(page, 0.5, 0.7, 0.05, 0.2); fr.position.set(-1.32, 1.78, z0 + 0.03); root.add(fr);
  for (const [i, x, y, w, h] of [[3, -2.35, 1.95, 0.6, 0.4], [5, -2.35, 1.4, 0.6, 0.4]] as const) { const p = framed(seaPainting(i), w, h, 0.05, 0.2); p.position.set(x, y, z0 + 0.03); root.add(p); } for (const [i, z, y] of [[7, 1.7, 1.75], [9, -0.35, 1.85]] as const) { const p = framed(seaPainting(i), 0.74, 0.5, 0.06, 0.2); p.position.set(W / 2 - 0.03, y, z); p.rotation.y = -PI / 2; root.add(p); }
  const flag = poleFlag(usFlagTex(), 2.3); flag.position.set(W / 2 - 0.42, 0, -0.45); root.add(flag);
  await put("side_table_01", [1.52, 0, 0.62], -0.6, 1.1); const toy = toyBiplane(), ts = new THREE.Box3().setFromObject(toy.g ?? (toy as unknown as THREE.Object3D)).getSize(new THREE.Vector3()), tg = (toy.g ?? toy) as THREE.Object3D; const kT = 0.5 / Math.max(ts.x, ts.z); tg.scale.multiplyScalar(kT); tg.position.set(1.5, 0.8, 0.62); tg.traverse((m) => { m.userData.noClear = true; m.userData.zTol = 0.0001; }); root.add(tg);
  const hang = [[-0.6, 2.6, -1.0], [0.6, 2.72, 0.5]].map(([x, y, z], i) => { const t = toyBiplane(), o = (t.g ?? t) as THREE.Object3D; o.scale.multiplyScalar(kT * 0.9); o.position.set(x, y, z); o.traverse((m) => { m.userData.noClear = true; m.userData.zTol = 0.0001; }); root.add(o); mesh(new THREE.CylinderGeometry(0.002, 0.002, H - y, 6), walD, [x, (H + y) / 2, z], root); void i; return o; });
  const dust = motes(90, [5, 2.4, 5], [0, 1.5, 0], 7); root.add(dust.pts); void wal;
  const chars = new THREE.Group(); chars.scale.setScalar(D_SCALE); root.add(chars);
  const M = MITCHELL_OLD, A: Who = { m: M, x: 1.95, z: 0.2, turn: -0.75, face: F.level, seed: 1, over: { mouth: "line" } }, B1: Who = { m: M, x: -1.6, z: 0.16, sit: 0.43, turn: 0.85, face: F.level, seed: 2, over: { mouth: "line" } }, C: Who = { m: M, x: -0.5, z: -2.25, turn: 0.1, face: F.level, seed: 3 }, D: Who = { m: M, x: 0.15, z: -2.1, turn: 0.35, face: F.confident, seed: 4 };
  const CAL: Ball = { p: [-W / 2 + 0.03, 1.75, -0.35], r: 0.3 }, PG: Ball = { p: [-1.32, 1.8, z0 + 0.05], r: 0.33 }, WIN: Ball = { p: [WX + 0.35, WY + 0.25, z0], r: 0.35 };
  const shots: Shot[] = [
    { f: K.a, a: fit(balls(A), { az: -0.95, el: 0.1, fov: 50, box: [0.2, 0.13, 0.76, 0.47] }), b: fit(balls(A), { az: -0.75, el: 0.08, fov: 46, box: [0.16, 0.1, 0.78, 0.49] }), k: 0.4 },
    { f: K.b, a: fit([...balls(B1), CAL], { az: 0.95, el: 0.06, fov: 48, box: [0.06, 0.1, 0.83, 0.52] }), b: fit([...balls(B1), CAL], { az: 0.88, el: 0.04, fov: 43, box: [0.05, 0.08, 0.83, 0.53] }), k: 0.3 },
    { f: K.c, a: fit([...balls(C), PG], { az: -0.22, el: 0.02, fov: 46, box: [0.04, 0.1, 0.77, 0.52] }), b: fit([...balls(C), PG], { az: -0.08, el: 0.02, fov: 42, box: [0.04, 0.09, 0.77, 0.52] }), k: 0.3 },
    { f: K.d, e: SCENES.s11[1], a: fit([...balls(D), WIN], { az: -0.3, el: -0.02, fov: 46, box: [0.05, 0.1, 0.84, 0.53] }), b: fit([...balls(D), WIN], { az: -0.14, el: 0.0, fov: 40, box: [0.05, 0.08, 0.84, 0.53] }), k: 0.3 },
  ];
  const camAt = shotCam(shots, SCENES.s11[1]);
  return { camAt, cuts: shots.map((s) => s.f), last: SCENES.s11[1] - 1,
    frame: (f) => { const k = shotIndex(shots, f), r = f - shots[k].f, cam = camAt(f), cast: Actor[] = [], keep: Keep[] = []; dust.update(f); fleet.forEach((p, i) => { const u = ((f - K.d) * 0.022 + i * 1.1); p.g.position.set(-0.6 + u * 1.0 - i * 0.2, 3.6 + i * 0.75 + 0.05 * Math.sin(f / 9 + i), -14 - i * 0.5); p.g.rotation.set(0.12, 0.25, 0.05); p.spin(f * 2 + i); }); hang.forEach((o, i) => { o.rotation.y = 0.5 + i * 2 + 0.3 * Math.sin(f / 25 + i); });
      tg.position.y = 0.9 + 0.012 * Math.sin(f / 7); tg.rotation.set(0.06 * Math.sin(f / 9), 2.6 + 0.25 * Math.sin(f / 16), 0.08);
      if (k === 0) cast.push(person({ ...A, handR: [1.4, 0.74, 0.5], handL: [1.64, 0.74, 0.66] }, f));
      else if (k === 1) { cast.push(person({ ...B1, arms: "belly", tilt: 0.03 * Math.sin(f / 16) }, f)); keep.push({ p: [-W / 2 + 0.03, 1.95, -0.12], name: "1936 a", must: true }, { p: [-W / 2 + 0.03, 1.95, -0.58], name: "1936 b", must: true }); }
      else if (k === 2) cast.push(person({ ...C, arms: r < 12 ? "rest" : "chin", over: { mouth: "line" } }, f));
      else cast.push(person({ ...D, arms: "hips", over: { mouth: "smile" }, tilt: 0.03 }, f));
      return { cam, cast, keep, light: [0.45, 0.62, 0.66], chars, shadow: "#4A2E26", shadowStrength: 0.34, site: { color: "#FFF2DE", ambient: "#FFF8EE" }, minFace: 0.045 }; } };
};
