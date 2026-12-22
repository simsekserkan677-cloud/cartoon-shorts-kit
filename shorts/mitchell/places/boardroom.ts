// SCENES 1–4 and 9 · THE NAVY'S MEETING ROOM, 1921: walnut panelling, tall daylight windows, a long rosewood table with a battleship model,
// oil paintings of warships, flags, charts, a chandelier, a raised step at the back. Mitchell stands on the near side (+z) facing the
// admirals; the admirals sit at the far side (−z) or stand on the step. Characters never talk. All text in frame is English.
import * as THREE from "three";
import { model, pbr, hdr, place, sizeOf } from "../../goddard/lib/assets";
import { daylightWindow, lightShaft, mesh, motes, paperStack, rbox, room, smoke, std } from "../../goddard/lib/set";
import { canvasTex, signMesh } from "../../goddard/lib/paper";
import { D_SCALE, keyLight, setEnv, type Actor, type Cam, type Place } from "../lib/stage";
import { ADMIRALS, CHIEF, F, MITCHELL, handKit, laughing, seated, stance, type Extras, type Member } from "../lib/chars";
import { fit, headBalls, headOf, shotCam, shotIndex, type Ball, type Shot } from "../lib/shot";
import { battleship, shipDeck } from "../lib/ship";
import { tinyAdmiral, toyBiplane } from "../lib/planes";
import { aimTo, handOf, onScreen, roundHand, roundRim, sideOn, stick } from "../lib/grip";
import { docTex, framed, namePlate, navyFlagTex, poleFlag, rugTex, seaChart, seaPainting, usFlagTex } from "../lib/art";
import { local, type Face, type Pose3, type V3 } from "../../../kit/character/skeleton";
import { SCENES, wf } from "../timing";

const [HANDLEBAR, MUTTON, CHEVRON, WALRUS] = ADMIRALS;
const TH = 0.68, SEAT = 0.42, STEP = 0.26, PI = Math.PI, SK = 1.32 / 167;   // table, seat, step heights (m); ship model scale
const toD = (x: number) => x / D_SCALE, D3 = (p: V3): V3 => [toD(p[0]), toD(p[1]), toD(p[2])];
const sm = (x: number) => { const t = Math.max(0, Math.min(1, x)); return t * t * (3 - 2 * t); };
const mixV = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
/** first frame of every shot (each cut 2–3 f before its word) */
const K = { a1: 0, b1: wf(2) - 2, b2: wf(5) - 2, c1: wf(7) - 3, a2: SCENES.s02[0], b2x: wf(15) - 2, c2: wf(19) - 2, a3: SCENES.s03[0], b3: wf(26) - 2, c3: wf(29) - 2, d3: wf(33) - 2, e3: wf(38) - 2, f3: wf(43) - 2,
  a4: SCENES.s04[0], b4: wf(49) + 3, c4: wf(50) - 2, d4: wf(51) - 2, a9: SCENES.s09[0], b9: wf(81) - 2, c9: wf(82) - 2, d9: wf(87) - 2, e9: wf(90) - 4 };

export const buildBoardroom = async (scene: THREE.Scene, gl: THREE.WebGLRenderer): Promise<Place> => {
  const END = SCENES.s09[1], root = new THREE.Group(); scene.add(root); scene.background = new THREE.Color("#2b2622");
  const W = 11, Dp = 10, H = 4.4;
  const [floor, wall, panel, ceil, table, leather, env] = await Promise.all([pbr("herringbone_parquet", { rep: 1.6, w: W, h: Dp, rough: 0.7 }), pbr("painted_plaster_wall", { rep: 2.5, w: 10, h: 4.4, tint: "#DCEFEE" }), pbr("american_walnut_veneer", { rep: 1.4, w: 10, h: 1.2, tint: "#E0B088", rough: 0.6 }),
    pbr("plastered_wall_04", { rep: 3, w: W, h: Dp, tint: "#F6F0E2" }), pbr("american_walnut_veneer", { rep: 1.0, w: 1, h: 1, rough: 0.5, tint: "#E8A878" }), pbr("velour_velvet", { rep: 0.5, w: 0.5, h: 0.5, tint: "#3C5C9C" }), hdr("brown_photostudio_01_1k")]); void leather;
  setEnv(scene, gl, env, { intensity: 0.75 }); gl.toneMappingExposure = 1.2;
  root.add(room({ w: W, d: Dp, h: H, floor, wall, wainscot: panel, wainH: 1.25, ceil }));
  const wal = std("#7A4A2B", 0.45), walD = std("#54301B", 0.5), brass = std("#D9A93F", 0.28, 0.85), cream = std("#F3EBD8", 0.7);
  // raised panels on the wainscot, pilasters, crown moulding, coffered ceiling
  const wallAt = (side: "back" | "front" | "left" | "right", u: number, y: number, off: number): [V3, number] => side === "back" ? [[u, y, -Dp / 2 + off], 0] : side === "front" ? [[-u, y, Dp / 2 - off], PI] : side === "left" ? [[-W / 2 + off, y, -u], PI / 2] : [[W / 2 - off, y, u], -PI / 2];
  for (const side of ["back", "front", "left", "right"] as const) { const len = side === "back" || side === "front" ? W : Dp, n = Math.floor(len / 1.1);
    for (let i = 0; i < n; i++) { const u = -len / 2 + (len * (i + 0.5)) / n, [p, r] = wallAt(side, u, 0.68, 0.055); mesh(rbox(len / n - 0.22, 0.78, 0.03, 0.012), wal, p, root, [0, r, 0]); const [p2] = wallAt(side, u, 0.68, 0.066); mesh(rbox(len / n - 0.4, 0.58, 0.03, 0.012), panel, p2, root, [0, r, 0]); }
    const [c, r] = wallAt(side, 0, H - 0.1, 0.07); mesh(new THREE.BoxGeometry(len - 0.3, 0.2, 0.14), cream, c, root, [0, r, 0]); const [c2] = wallAt(side, 0, H - 0.26, 0.04); mesh(new THREE.BoxGeometry(len - 0.3, 0.06, 0.08), brass, c2, root, [0, r, 0]); }
  for (let i = -2; i <= 2; i++) { mesh(new THREE.BoxGeometry(0.2, 0.16, Dp - 0.4), cream, [i * 2.2, H - 0.08, 0], root); mesh(new THREE.BoxGeometry(W - 0.4, 0.14, 0.2), cream, [0, H - 0.072, i * 2], root); }

  // ---------------- light: sun through the tall left windows, chandelier, cool sky fill ----------------
  const KL = keyLight(scene, { dir: [-0.62, 0.66, 0.36], color: "#FFE9C4", intensity: 3.1, size: 5.5, mapSize: 8192 }); KL.aim([0, 0.8, -0.2]);
  scene.add(new THREE.HemisphereLight("#EAF2FF", "#A57C58", 1.25));
  for (const z of [-2.9, 0, 2.9]) { const w = daylightWindow(1.35, 2.55, { panes: [2, 4], glow: 1.5, frame: "#F3EBD8", sky: "#CFE8FF" }); w.position.set(-W / 2 + 0.03, 2.7, z); w.rotation.y = PI / 2; root.add(w);
    const s = lightShaft(1.35, 2.5, 3.6, "#FFE4B0", 0.075); s.position.set(-W / 2 + 0.35, 3.2, z); s.rotation.z = -0.85; root.add(s);
    // velvet drapes gathered at the sides with gold ties, a pelmet above
    for (const sg of [-1, 1]) { const g = new THREE.PlaneGeometry(0.46, 2.95, 40, 24), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i) / 0.46, v = p.getY(i) / 2.95, tie = 1 - 0.45 * Math.exp(-((v + 0.12) ** 2) / 0.02); p.setX(i, (u * tie + sg * (1 - tie) * 0.45) * 0.46); p.setZ(i, 0.05 * Math.sin(u * 32) * (0.6 + 0.4 * tie)); } g.computeVertexNormals();
      mesh(g, std("#8E2B34", 0.85, 0, { side: THREE.DoubleSide }), [-W / 2 + 0.2, 2.62, z + sg * 0.83], root, [0, PI / 2, 0]); const t = mesh(new THREE.TorusGeometry(0.1, 0.018, 8, 20), brass, [-W / 2 + 0.2, 2.27, z + sg * 0.93], root, [PI / 2, 0, 0]); t.scale.set(1, 1, 1); }
    mesh(rbox(0.2, 0.26, 2.2, 0.03), walD, [-W / 2 + 0.17, 4.05, z], root); mesh(rbox(0.21, 0.04, 2.24, 0.01), brass, [-W / 2 + 0.172, 3.92, z], root); }
  const ch = await model("Chandelier_01"), chs = sizeOf(ch), chw = new THREE.Group(); ch.position.set(0, 0, 0); chw.add(ch); chw.scale.setScalar(1.15 / Math.max(chs.x, chs.z)); { const bb = new THREE.Box3().setFromObject(chw), c = bb.getCenter(new THREE.Vector3()); chw.position.set(-c.x, H - 0.12 - bb.max.y, -c.z - 0.3); } root.add(chw); chw.traverse((o) => { o.castShadow = false; });
  const CL = new THREE.PointLight("#FFD39A", 7, 9, 1.5); CL.position.set(0, 3.0, -0.3); root.add(CL);
  const fill = new THREE.PointLight("#FFE2BC", 4, 9, 1.5); fill.position.set(2.8, 2.6, 1.4); root.add(fill);

  // ---------------- the rug, the step, the table and its things ----------------
  const rug = mesh(new THREE.BoxGeometry(6.6, 0.014, 4.4), new THREE.MeshStandardMaterial({ map: rugTex(), roughness: 0.95 }), [0, 0.007, 0.35], root); rug.castShadow = false;
  mesh(new THREE.BoxGeometry(W - 0.12, STEP, Dp / 2 - 1.62), wal, [0, STEP / 2, -(Dp / 2 + 1.62) / 2 + 0.03], root); { const run = mesh(new THREE.BoxGeometry(W - 0.4, 0.012, Dp / 2 - 1.9), std("#2B4474", 0.95), [0, STEP + 0.006, -(Dp / 2 + 1.7) / 2], root); run.castShadow = false; mesh(new THREE.BoxGeometry(W - 0.14, 0.035, 0.03), brass, [0, STEP - 0.0145, -1.592], root); }
  const tableG = new THREE.Group(); root.add(tableG);   // deeper towards the lens in the shots of the admirals, so no bare floor shows in front of them
  { const L = 4.2, B = 1.24, s = new THREE.Shape(), r = 0.32; s.moveTo(-L / 2 + r, -B / 2); s.lineTo(L / 2 - r, -B / 2); s.quadraticCurveTo(L / 2, -B / 2, L / 2, -B / 2 + r); s.lineTo(L / 2, B / 2 - r); s.quadraticCurveTo(L / 2, B / 2, L / 2 - r, B / 2); s.lineTo(-L / 2 + r, B / 2); s.quadraticCurveTo(-L / 2, B / 2, -L / 2, B / 2 - r); s.lineTo(-L / 2, -B / 2 + r); s.quadraticCurveTo(-L / 2, -B / 2, -L / 2 + r, -B / 2);
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.035, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.01, bevelSegments: 4, curveSegments: 16 }); g.rotateX(-PI / 2); g.translate(0, TH - 0.045, 0); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 0.5, uv.getY(i) * 0.8); mesh(g, table, [0, 0, 0], tableG).name = "table";
    const a = mesh(rbox(L - 0.3, 0.09, B - 0.22, 0.03), walD, [0, TH - 0.1, 0], tableG); a.name = "apron"; mesh(new THREE.BoxGeometry(L - 0.29, 0.012, B - 0.21), brass, [0, TH - 0.125, 0], tableG);
    for (const x of [-1.35, 1.35]) { mesh(rbox(0.34, TH - 0.2, 0.3, 0.05), walD, [x, (TH - 0.2) / 2 + 0.07, 0], root); mesh(rbox(0.5, 0.09, 0.95, 0.03), wal, [x, 0.06, 0], root); for (const sg of [-1, 1]) mesh(new THREE.SphereGeometry(0.05, 18, 12), brass, [x, 0.06, sg * 0.5], root); } }
  const top = TH + 0.002;
  const paper = (tex: THREE.Texture, w: number, h: number, at: [number, number], ry: number, lift = 0) => { const e = std("#EFE9D8", 0.9), m = mesh(new THREE.BoxGeometry(w, 0.0025, h), [e, e, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9 }), e, e, e] as unknown as THREE.Material, [at[0], top + 0.0035 + lift, at[1]], root, [0, ry, 0]); m.castShadow = false; m.name = "paper"; return m; };
  const doc1 = docTex("NAVY DEPARTMENT", "FLEET REPORT", 3), doc2 = docTex("NAVY DEPARTMENT", "CONFIDENTIAL", 5, "SECRET"), doc3 = docTex("OFFICE OF THE ADMIRAL", "BATTLESHIP BUDGET 1921", 8);
  const farDoc = paper(doc1, 0.2, 0.28, [-0.78, -0.34], 0.12); paper(doc3, 0.2, 0.28, [0.8, -0.36], -0.1); paper(doc2, 0.2, 0.28, [-1.05, 0.34], PI + 0.2); paper(doc1, 0.2, 0.28, [1.02, 0.36], PI - 0.15); paper(seaChart("NORTH ATLANTIC"), 0.62, 0.4, [-1.5, 0.02], 0.35); paper(doc2, 0.2, 0.28, [1.5, -0.1], -0.6);
  let bino: THREE.Object3D | null = null;   // out of the way of the held report (9d)
  const props = async (id: string, at: V3, ry = 0, s = 1) => { const m = await model(id); return place(root, m, at, ry, s); };
  await props("seadogs_compass", [-1.28, top + 0.008, 0.2], 0.5); await props("vintage_binocular", [1.32, top + 0.055, 0.22], 0.9); await props("stationery_supplies", [1.02, top + 0.042, -0.42], 0.4);
  { const st = paperStack(10, 0.3, 0.22, new THREE.MeshStandardMaterial({ map: doc3, roughness: 0.9 }), std("#E8E0CC", 0.9), 4); st.position.set(1.72, top, 0.2); root.add(st); }
  // water carafes and glasses, an inkstand, an ashtray with a cigar
  const glassM = new THREE.MeshPhysicalMaterial({ color: "#E6F4FA", roughness: 0.05, transparent: true, opacity: 0.35, metalness: 0.1 }), water = new THREE.MeshPhysicalMaterial({ color: "#BFE3F2", roughness: 0.05, transparent: true, opacity: 0.5 });
  for (const [x, z] of [[-1.72, -0.28], [1.6, -0.38]]) { mesh(new THREE.LatheGeometry([[0, 0], [0.055, 0], [0.07, 0.05], [0.06, 0.11], [0.025, 0.16], [0.03, 0.21]].map(([a, b]) => new THREE.Vector2(a, b)), 28), glassM, [x, top, z], root); mesh(new THREE.CylinderGeometry(0.06, 0.055, 0.085, 24), water, [x, top + 0.05, z], root); for (const k of [-1, 1]) { mesh(new THREE.CylinderGeometry(0.03, 0.026, 0.085, 20, 1, true), glassM, [x + k * 0.12, top + 0.043, z + 0.05], root); mesh(new THREE.CylinderGeometry(0.0265, 0.0255, 0.045, 20), water, [x + k * 0.12, top + 0.026, z + 0.05], root); } }
  mesh(new THREE.CylinderGeometry(0.07, 0.055, 0.03, 28), brass, [-0.98, top + 0.015, -0.42], root); mesh(new THREE.CylinderGeometry(0.0095, 0.0095, 0.11, 12), std("#5A3A22", 0.7), [-0.95, top + 0.038, -0.42], root, [0, 0.5, PI / 2 - 0.12]); const smk = smoke(8); smk.g.position.set(-0.9, top + 0.05, -0.44); root.add(smk.g);
  // foreground dressing: set A lies towards a camera on Mitchell's side, set B towards a camera on the admirals' side
  const fgA = new THREE.Group(), fgB = new THREE.Group(); root.add(fgA, fgB);
  for (const [G, sg] of [[fgA, 1], [fgB, -1]] as const) { const z0 = sg > 0 ? 0.62 : -0.2, put = async (id: string, x: number, y: number, z: number, r: number, s = 1) => place(G, await model(id), [x, top + y, z0 + sg * z], r, s), pp = (tex: THREE.Texture, x: number, z: number, r: number, w = 0.2, h = 0.28, lift = 0) => { const m = paper(tex, w, h, [x, z0 + sg * z], (sg > 0 ? 0 : PI) + r, lift); G.add(m); };
    pp(seaChart("NORTH ATLANTIC"), 0.02, 0.14, -0.12, 0.66, 0.42); pp(doc1, -0.48, 0.22, 0.3); pp(doc2, 0.5, 0.2, -0.35, 0.2, 0.28); pp(doc3, -0.3, 0.42, -0.1, 0.2, 0.28, 0.004);
    await put("seadogs_compass", 0.2, 0.008, 0.16, 0.4, 1.5); bino = (await put("vintage_binocular", -0.62, 0.055, 0.04, 0.9)); await put("tea_set_01", 0.66, 0.009, 0.0, 0.4, 0.9);
    for (const [x, z, r] of [[-0.12, 0.22, 0.5], [0.36, 0.34, -0.9]]) { const p = new THREE.Group(); mesh(new THREE.CylinderGeometry(0.0045, 0.0045, 0.17, 8), std(x < 0 ? "#D23B30" : "#F2C64B", 0.4), [0, 0, 0], p, [0, 0, PI / 2]); mesh(new THREE.ConeGeometry(0.0045, 0.018, 8), std("#EBC79A", 0.7), [0.094, 0, 0], p, [0, 0, -PI / 2]); p.position.set(x, top + 0.0165, z0 + sg * z); p.rotation.y = r; G.add(p); } }
  // name plates: Mitchell's faces the admirals, theirs face him
  const mp = namePlate("GEN. BILLY MITCHELL", 0.42, 0.075); mp.position.set(0, top, 0.33); mp.rotation.y = PI; root.add(mp);
  mp.scale.setScalar(1.15);
  const plates = [namePlate("ADMIRAL", 0.24, 0.055), namePlate("ADMIRAL", 0.24, 0.055)]; plates.forEach((p, i) => { p.position.set(i ? 0.4 : -0.4, top, -0.24); root.add(p); });
  // chairs: green leather at the far side, two on the near side pushed away from Mitchell
  const chairXs = [-1.2, -0.38, 0.38, 1.2], chairs: THREE.Object3D[] = []; for (const x of chairXs) { const c = await model("GreenChair_01"); const s = SEAT / 0.47; place(root, c, [x, 0, -1.06], 0, s); chairs.push(c); }
  const near: THREE.Object3D[] = []; for (const x of [-1.5, 1.5]) { const c = await model("GreenChair_01"); near.push(c); place(root, c, [x, 0, 1.15], PI + (x > 0 ? 0.35 : -0.3), 0.9); }

  // ---------------- the battleship model on its stand, the toy plane, the tiny admiral ----------------
  const shipG = new THREE.Group(); root.add(shipG); { const s = battleship({ hull: "#7F8D9B", upper: "#B4C0CB", boot: "#A5342C", rails: true }); s.scale.setScalar(SK); s.position.y = 0.118; shipG.add(s); s.traverse((m) => { m.userData.zTol = 0.0003; });
    mesh(rbox(1.16, 0.036, 0.22, 0.012), std("#5A2F1B", 0.3), [0, 0.018, 0], shipG); mesh(rbox(1.18, 0.008, 0.235, 0.003), brass, [0, 0.0045, 0], shipG); for (const x of [-0.38, 0.38]) mesh(rbox(0.05, 0.05, 0.12, 0.01), brass, [x, 0.052, 0], shipG);
    for (const s2 of [1, -1]) { const p = signMesh("BATTLESHIP", 0.26, 0.024, { bg: "#E9C766", fg: "#2A1C0C" }); p.position.set(0, 0.0195, s2 * 0.1125); p.rotation.y = s2 > 0 ? 0 : PI; shipG.add(p); } }
  const toy = toyBiplane(); toy.g.scale.setScalar(1.05); root.add(toy.g); const tiny = tinyAdmiral(); tiny.scale.setScalar(1.35); root.add(tiny);
  for (const o of [toy.g, tiny]) o.traverse((m) => { m.userData.noClear = true; m.userData.zTol = 0.0003; });
  /** a point on the model's deck (ship metres along the keel / across) in the world */
  const onDeck = (sx: number, sz = 0): V3 => { shipG.updateMatrixWorld(true); const v = new THREE.Vector3(sx * SK, 0.118 + shipDeck(sx) * SK, sz * SK).applyMatrix4(shipG.matrixWorld); return [v.x, v.y, v.z]; };

  // ---------------- the walls ----------------
  const paint1 = framed(seaPainting(1), 2.5, 1.5, 0.13); paint1.position.set(0, 2.55, -Dp / 2 + 0.03); root.add(paint1);
  const sgn = signMesh("NAVY DEPARTMENT", 2.3, 0.26, { bg: "#1F3563", fg: "#FFDF8A", border: "#D9A93F", font: "Playfair" }); sgn.position.set(0, 3.68, -Dp / 2 + 0.05); root.add(sgn);
  for (const [x, t] of [[-1.85, usFlagTex()], [1.62, navyFlagTex()]] as const) { const fl = poleFlag(t, 2.6); fl.position.set(x, STEP, -Dp / 2 + 0.42); root.add(fl); }
  /** books on every board of a shelf: the boards are found by a ray dropped through the model */
  const fillShelf = async (b: THREE.Object3D, ry: number) => { b.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(b), cx = (bb.min.x + bb.max.x) / 2, cz = (bb.min.z + bb.max.z) / 2, ray = new THREE.Raycaster(new THREE.Vector3(cx, bb.max.y + 0.1, cz), new THREE.Vector3(0, -1, 0)), ys: number[] = [];
    for (const h of ray.intersectObject(b, true)) if (h.face && h.face.normal.clone().transformDirection(h.object.matrixWorld).y > 0.8 && !ys.some((y) => Math.abs(y - h.point.y) < 0.15)) ys.push(h.point.y);
    for (const [n, y] of ys.entries()) for (const k of [0, 1]) { const e = await model("book_encyclopedia_set_01"); place(root, e, [cx - 0.24 + k * 0.48 + (n % 2) * 0.03, y + 0.002, cz], ry); let q = 0; e.traverse((m) => { if ((m as THREE.Mesh).isMesh) { m.position.z += 0.0006 * q++; m.userData.zTol = 0.0002; } }); } };   // the touching books of a scanned set step 0.6 mm apart
  for (const x of [-3.0, 3.0]) { const b = await model("wooden_bookshelf_worn"); place(root, b, [x, STEP, -Dp / 2 + 0.36]); await fillShelf(b, 0); }
  const paint2 = framed(seaPainting(2), 1.2, 0.78, 0.09); paint2.position.set(-4.4, 2.55, -Dp / 2 + 0.03); root.add(paint2); const paint3 = framed(seaPainting(3), 1.2, 0.78, 0.09); paint3.position.set(4.4, 2.55, -Dp / 2 + 0.03); root.add(paint3);
  for (const x of [-1.62, 1.62]) { const [bx, bz] = [x * 1.12, -Dp / 2 + 0.12]; mesh(rbox(0.09, 0.24, 0.05, 0.02), brass, [bx, 3.0, bz - 0.04], root); mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.13, 12), cream, [bx, 3.18, bz + 0.05], root); const b = mesh(new THREE.SphereGeometry(0.03, 14, 10), new THREE.MeshBasicMaterial({ color: "#FFE9B0", toneMapped: false }), [bx, 3.27, bz + 0.05], root); b.castShadow = false; b.scale.set(0.7, 1.3, 0.7); }
  // right wall: the big chart, a fireplace with a clock, the grandfather clock, a cabinet
  const chart = framed(seaChart("ATLANTIC OCEAN"), 2.1, 1.35, 0.09, 0.35); chart.position.set(W / 2 - 0.03, 2.6, -2.5); chart.rotation.y = -PI / 2; root.add(chart);
  const marble = std("#EDE7DC", 0.35); for (const z of [0.25, 1.75]) mesh(rbox(0.3, 1.2, 0.26, 0.02), marble, [W / 2 - 0.25, 0.6, z], root); mesh(rbox(0.3, 0.3, 1.75, 0.02), marble, [W / 2 - 0.25, 1.32, 1], root); mesh(rbox(0.42, 0.07, 1.98, 0.02), marble, [W / 2 - 0.26, 1.51, 1], root); mesh(new THREE.BoxGeometry(0.06, 1.18, 1.24), std("#1B1614", 0.95), [W / 2 - 0.13, 0.59, 1], root);
  { const fire = new THREE.PointLight("#FF8A3C", 3.2, 3.4, 1.6); fire.position.set(W / 2 - 0.45, 0.4, 1); root.add(fire); for (const [dy, dz, r] of [[0.1, -0.16, 0.2], [0.1, 0.15, -0.2], [0.2, 0, 0.1]]) mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.6, 12), std("#4A2C18", 0.9, 0, { emissive: "#FF5A1E", emissiveIntensity: 0.7 }), [W / 2 - 0.3, dy, 1 + dz], root, [PI / 2, 0, r]); }
  { const mc = await model("mantel_clock_01"); place(root, mc, [W / 2 - 0.28, 1.6, 1], -PI / 2, 1.3); for (const z of [0.35, 1.65]) { const c = await model("brass_candleholders"); place(root, c, [W / 2 - 0.28, 1.547, z], -PI / 2, 0.5); } const pf = framed(seaPainting(5), 1.35, 0.85, 0.09); pf.position.set(W / 2 - 0.03, 2.7, 1); pf.rotation.y = -PI / 2; root.add(pf); const gc = await model("vintage_grandfather_clock_01"); place(root, gc, [W / 2 - 0.3, 0.12, 2.9], -PI / 2); const bu = await model("marble_bust_01"); place(root, bu, [W / 2 - 0.45, 1.0, -0.72], -PI / 2, 1.1); mesh(rbox(0.4, 0.98, 0.4, 0.03), walD, [W / 2 - 0.45, 0.49, -0.72], root); }
  // front wall (behind Mitchell): double doors, bookcases, paintings, armchairs, plants
  { const z = Dp / 2; mesh(rbox(1.9, 2.75, 0.1, 0.02), walD, [0, 1.375, z - 0.075], root); for (const s of [-1, 1]) { mesh(rbox(0.8, 2.5, 0.06, 0.015), panel, [s * 0.415, 1.27, z - 0.14], root); for (const y of [0.62, 1.82]) { mesh(rbox(0.58, y < 1 ? 0.8 : 1.1, 0.03, 0.012), wal, [s * 0.415, y, z - 0.172], root); mesh(rbox(0.44, y < 1 ? 0.66 : 0.96, 0.03, 0.012), panel, [s * 0.415, y, z - 0.182], root); } mesh(new THREE.SphereGeometry(0.035, 18, 12), brass, [s * 0.075, 1.18, z - 0.215], root); }
    const s = signMesh("CONFERENCE ROOM", 1.5, 0.2, { bg: "#1F3563", fg: "#FFDF8A", border: "#D9A93F", font: "Playfair" }); s.position.set(0, 2.94, z - 0.05); s.rotation.y = PI; root.add(s);
    for (const [x, sd] of [[-2.35, 4], [2.35, 7]] as const) { const p = framed(seaPainting(sd), 1.5, 0.95, 0.1); p.position.set(x, 2.45, z - 0.03); p.rotation.y = PI; root.add(p); const cb = await model("GothicCabinet_01"); void cb; const a = await model("ArmChair_01"); place(root, a, [x * 0.86, 0, z - 0.75], PI + (x > 0 ? 0.25 : -0.25), 1); const st = await model("side_table_01"); place(root, st, [x * 1.27, 0, z - 0.6], PI); const pl = await model("potted_plant_02"); place(root, pl, [x * 1.27, 0.61, z - 0.6], x, 0.7); }
    for (const x of [-4.4, 4.4]) { const b = await model("wooden_bookshelf_worn"); place(root, b, [x, 0, z - 0.36], PI); await fillShelf(b, PI); } }
  for (const [x, z] of [[-4.7, -1.45], [4.6, 3.9], [-4.7, 1.45]]) await props("potted_plant_01", [x, 0, z], x);
  root.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh && (m.material as THREE.Material)?.transparent) m.castShadow = false; });
  const dust = motes(120, [8, 3, 7], [0, 2, 0], 3); root.add(dust.pts);

  // ---------------- characters ----------------
  const chars = new THREE.Group(); chars.scale.setScalar(D_SCALE); root.add(chars);
  const LAUGH: Extras = { grin: 1, tears: 1 };
  const slap = (f: number, sd: number) => Math.abs(Math.sin(((f + sd * 5) * PI) / 7));
  /** Mitchell on the near side; hands in metres (world), the body turned to the admirals */
  const mitchell = (o: { x?: number; z?: number; turn?: number; handR?: V3; handL?: V3; face: Face; lean?: number; over?: Extras; tilt?: number; weight?: 1 | -1; f: number }): Actor => { const at: [number, number] = [toD(o.x ?? 0), toD(o.z ?? 0.98)], turn = o.turn ?? PI, hips: V3 = [at[0], 1.21, at[1]], br = 0.012 * Math.sin(o.f / 11);
    const p = stance({ at, turn, weight: o.weight ?? 1, open: 0.05, lean: [Math.sin(turn) * (o.lean ?? 0) + br, Math.cos(turn) * (o.lean ?? 0)], handR: [0, 0, 0], handL: [0, 0, 0], handRAt: o.handR ? D3(o.handR) : local(hips, turn, 0.42, 0.18, 0.12), handLAt: o.handL ? D3(o.handL) : local(hips, turn, -0.42, 0.18, 0.12), face: o.face, head: { turn, tilt: o.tilt ?? 0.02 * Math.sin(o.f / 13) } });
    return { m: MITCHELL, pose: p, over: { seed: 2, ...o.over } }; };
  type Act = "slap" | "both" | "belly" | "point" | "rest" | "spread";
  type Adm = { m: Member; x: number; z: number; sit?: boolean; step?: boolean; turn?: number; seed: number; act?: Act; amp?: number; handR?: V3; handL?: V3; pointR?: V3; pointL?: V3; face?: Face; over?: Extras; fold?: number; side?: number };
  const admiral = (a: Adm, f: number): Actor => { const at: [number, number] = [toD(a.x), toD(a.z)], turn = a.turn ?? 0, fl = a.step ? toD(STEP) : 0, y = a.sit ? toD(SEAT) + 0.04 : fl + 1.21, hips: V3 = [at[0], y, at[1]], amp = a.amp ?? 1, act = a.act ?? "belly", L = (r: number, u: number, w: number) => local(hips, turn, r, u, w);
    const tb = (r: number, fr: number, up: number): V3 => { const q = L(r, 0, fr); return [q[0], toD(TH) + 0.09 + up, q[2]]; }, bel = (r: number): V3 => { const q = L(r, 0.42 + 0.03 * Math.sin(f / 3 + a.seed), 0.5); return q; };
    let hR: V3 = bel(0.18), hL: V3 = bel(-0.18), pR = a.pointR, pL = a.pointL;
    if (act === "slap") hR = tb(0.54, 0.98, 0.42 * slap(f, a.seed) * amp); else if (act === "both") { hR = tb(0.54, 0.98, 0.42 * slap(f, a.seed) * amp); hL = tb(-0.54, 0.98, 0.42 * slap(f, a.seed + 0.5) * amp); }
    else if (act === "rest") { hR = tb(0.26, 0.92, 0); hL = tb(-0.26, 0.92, 0); } else if (act === "spread") { hR = L(0.95, 0.95 + 0.06 * Math.sin(f / 4), 0.35); hL = L(-0.95, 0.95 + 0.06 * Math.sin(f / 4 + 1), 0.35); }
    else if (act === "point" && a.pointR) { const s = L(0.28, 0.97, 0), t = D3(a.pointR), d = Math.hypot(t[0] - s[0], t[1] - s[1], t[2] - s[2]); hR = mixV(s, t, Math.min(0.95, 0.9 + 0.05 * Math.sin(f / 4)) / d); }
    if (a.handR) hR = D3(a.handR); if (a.handL) hL = D3(a.handL); pR = a.pointR ? D3(a.pointR) : undefined; pL = a.pointL ? D3(a.pointL) : undefined;
    const face = a.face ?? F.laugh, base: Pose3 = a.sit ? seated({ at, turn, seat: toD(SEAT), handR: hR, handL: hL, face, head: { turn, tilt: 0 }, lean: [0, 0] }) : stance({ at, turn, floor: fl, weight: a.seed % 2 ? 1 : -1, open: 0.08, handR: [0, 0, 0], handL: [0, 0, 0], handRAt: hR, handLAt: hL, face, head: { turn, tilt: 0 } });
    const pose = amp > 0 ? laughing(base, f, { phase: a.seed * 3, amp, side: a.side ?? (a.seed % 2 ? 0.17 : -0.17), fold: a.fold ?? 0.1 }) : { ...base, head: { ...base.head, tilt: 0.03 * Math.sin(f / 9 + a.seed) } };
    const hop = amp > 0 ? 0.03 * Math.abs(Math.sin(((f + a.seed * 3) * PI) / 6.5)) * amp : 0;
    return { m: a.m, pose, over: { ...(face === F.laugh ? LAUGH : {}), hatHop: hop, seed: a.seed, pointR: pR, pointL: pL, ...a.over } }; };
  /** resting head centre of an admiral / of Mitchell, for the camera solver */
  const hA = (a: Adm, cam: V3 = [0, 1.6, 3]): V3 => { const y = (a.sit ? toD(SEAT) + 0.04 : (a.step ? toD(STEP) : 0) + 1.21), t = a.turn ?? 0; return headOf(seated({ at: [toD(a.x), toD(a.z)], turn: t, seat: y - 0.04, handR: [0, 0, 0], handL: [0, 0, 0], face: F.laugh, lean: [0, a.sit ? 0.06 : 0.06] }), cam); };
  const hM = (x = 0, z = 0.98, lean = 0): V3 => headOf(seated({ at: [toD(x), toD(z)], turn: PI, seat: 1.17, handR: [0, 0, 0], handL: [0, 0, 0], face: F.firm, lean: [0, -lean] }), [0, 1.4, -2]);
  const aB = (a: Adm) => headBalls(hA(a), a.m, true), mB = (x = 0, z = 0.98, lean = 0) => headBalls(hM(x, z, lean), MITCHELL);

  // ---- who sits where in each shot ----
  const B_L: Adm = { m: HANDLEBAR, x: -0.52, z: -1.0, sit: true, seed: 1 }, B_R: Adm = { m: CHIEF, x: 0.52, z: -1.0, sit: true, seed: 2 }, B_T: Adm = { m: MUTTON, x: 0.0, z: -1.95, step: true, seed: 3 };
  const C_L: Adm = { m: CHEVRON, x: -0.55, z: 1.75, turn: PI, seed: 4, act: "point" }, C_R: Adm = { m: WALRUS, x: 0.55, z: 1.75, turn: PI, seed: 5, act: "belly" };
  const T_L: Adm = { m: WALRUS, x: -0.5, z: -1.0, sit: true, seed: 6, act: "both" }, T_R: Adm = { m: HANDLEBAR, x: 0.44, z: -1.9, step: true, seed: 7, act: "belly" };
  const PINCH: Adm = { m: CHEVRON, x: 0, z: -0.98, seed: 8 }, GIANT: Adm = { m: MUTTON, x: 0.05, z: -1.02, seed: 9 }, BOSS: Adm = { m: CHIEF, x: 0.12, z: -1.0, seed: 11 }, B_T2: Adm = { ...B_T, x: -0.42, z: -1.9 };
  const F_L: Adm = { m: MUTTON, x: 0.72, z: -1.95, step: true, seed: 12 };

  // ---- the ship model and the toy plane, shot by shot (cheated between cuts, like props on a real set) ----
  const LAND: V3 = [0.02, top, 0.5], TINY = 46;   // tiny admiral stands on the foredeck (ship metres)
  const setShip = (k0: number) => { const k = k0 === 16 ? 6 : k0; if (k === 0) { shipG.position.set(-1.2, top, 0.12); shipG.rotation.y = 0.5; shipG.visible = false; } else if (k <= 3 || k > 12) { shipG.visible = false; }
    else if (k === 6) { shipG.visible = true; shipG.position.set(-0.04, top, 0.12); shipG.rotation.y = PI - 0.8; } else if (k === 9) { shipG.visible = true; shipG.position.set(0.02, top, -0.36); shipG.rotation.y = PI + 0.55; } else if (k === 11 || k === 12) { shipG.visible = true; shipG.position.set(k === 11 ? 0.08 : 0.06, top, -0.4); shipG.rotation.y = PI + (k === 11 ? 0.42 : 0.72); } else shipG.visible = false; };
  const E1 = new THREE.Euler(), holdTop = (p: V3): V3 => { toy.g.updateMatrixWorld(true); const q = toy.g.localToWorld(new THREE.Vector3(...PALM_W)); return [q.x, q.y, q.z]; };
  // the hands that hold the toy: from above over the upper wing, or under the belly with the fingers in front (lib/grip.ts)
  const PALM_W: V3 = [0.022, 0.244, 0], LG = KL.dir as V3;
  // 1a and 9c: plain round hands without fingers. 1a: the fist is closed round the front edge of the upper wing. 9c: it lies on the report's lower edge, below the last line
  // 2c and 3b: the toy sits on the hand (belly on the top of the hand ball)
  const PALM_U: V3 = [-0.06, 0.073 - 0.066 / 1.05, 0], SITE = { color: "#FFF6E8", ambient: "#FFFCF6" }, hold = roundHand(root, LG, SITE);
  const FIST_W: V3 = [0.09, 0.2, 0], HOLD_P: V3 = [0.02, -0.238, 0.05], rim = roundRim(root, LG);
  /** the held thing stays exactly where it is: the arm is aimed until the real hand lies on its point `q` */
  const holdAt = (g: THREE.Object3D, q: V3, hand: "R" | "L", cam: V3, make: (p: V3) => Actor): Actor => { g.updateMatrixWorld(true); const w = g.localToWorld(new THREE.Vector3(...q)), t = w.clone(); let a = make([t.x, t.y, t.z]); for (let i = 0; i < 5; i++) { t.add(w.clone().sub(handOf(a.pose, hand, cam))); a = make([t.x, t.y, t.z]); } return a; };
  const toyAt = (p: V3 | null, yaw = 0, pitch = 0, roll = 0, spin = 0) => { toy.g.visible = !!p; if (!p) return; toy.g.position.set(...p); toy.g.quaternion.setFromEuler(E1.set(roll, yaw, pitch, "YZX")); toy.prop.rotation.x = spin; };

  // 3f: the toy aeroplane hangs on a thin cord from above, over the ship; its cord runs up exactly between the two faces, wherever the camera is
  const cord = mesh(new THREE.CylinderGeometry(0.0019, 0.0019, 1, 10).translate(0, 0.5, 0), std("#2B1A20", 0.8), [0, 0, 0], root); cord.name = "cord"; cord.userData.noClear = true; cord.userData.noHull = true; cord.castShadow = false; cord.visible = false;
  const HOOK = new THREE.Vector3(0.045, 0.19, 0), CORD = 2.4, swing = new THREE.Quaternion();
  const screenX = (c: Cam, p: V3) => { const e = new THREE.Vector3(...c.pos), F_ = new THREE.Vector3(...c.target).sub(e).normalize(), R_ = new THREE.Vector3().crossVectors(F_, new THREE.Vector3(0, 1, 0)).normalize(), d = new THREE.Vector3(...p).sub(e); return 0.5 + d.dot(R_) / (d.dot(F_) * Math.tan((c.fov * PI) / 360) * (9 / 16)) / 2; };
  const hang = (cam: Cam, f: number, r: number, y: number, gap: number) => { const sw = 0.075 * Math.exp(-r / 20) * Math.cos((r * PI) / 44) + 0.009 * Math.sin(r / 9), sf = 0.006 * Math.sin(f / 9.7 + 1); let a = 80, b = -110; const at = (u: number): V3 => { const q = onDeck(u); return [q[0], y, q[2]]; }; for (let i = 0; i < 30; i++) { const m = (a + b) / 2, q = at(m); if (screenX(cam, [q[0] - 0.38 * Math.tan(sw), y + 0.38, q[2]]) < gap) a = m; else b = m; }
    const h = at((a + b) / 2), top_ = new THREE.Vector3(h[0] - CORD * Math.sin(sw), y + CORD * Math.cos(sw), h[2]); swing.setFromEuler(new THREE.Euler(sf, 0, sw));
    toyAt([0, 0, 0], PI - 0.2 + 0.1 * Math.sin(f / 13), 0, 0, 1.38); toy.g.quaternion.premultiply(swing); const hook = new THREE.Vector3(0, -CORD, 0).applyQuaternion(swing).add(top_); toy.g.position.copy(hook).sub(HOOK.clone().multiplyScalar(toy.g.scale.x).applyQuaternion(toy.g.quaternion)); cord.position.copy(hook); cord.quaternion.copy(swing); cord.scale.set(1, CORD, 1); return (a + b) / 2; };

  // ---------------- the shots ----------------
  setShip(6); const shipBalls = (): Ball[] => [-80, -40, 0, 40, 80].map((x) => ({ p: onDeck(x), r: 0.05 }));
  const ship2c = shipBalls(); setShip(9); const ship3c = [onDeck(80), onDeck(40), onDeck(0)].map((p) => ({ p, r: 0.06 })); setShip(11); const tiny3e = onDeck(TINY), ship3e = [onDeck(76), onDeck(TINY), onDeck(5)].map((p) => ({ p, r: 0.06 })); setShip(12); const tiny3f = onDeck(TINY), ship3f = [onDeck(78), onDeck(30)].map((p) => ({ p, r: 0.05 }));
  const toyBall = (p: V3): Ball => ({ p: [p[0], p[1] + 0.1, p[2]], r: 0.2 });
  const plateB: Ball[] = [-0.2, 0.2].map((x) => ({ p: [x, top + 0.05, 0.4], r: 0.05 }));
  // the test report with the angry stamp (scene 9)
  const REP: V3 = [0.44, 1.12, -0.7], report = (() => { const c = docTex("NAVY DEPARTMENT", "BOMBING TEST", 4), im = c.image as HTMLCanvasElement, x = im.getContext("2d")!; x.save(); x.translate(310, 520); x.rotate(-0.2); x.fillStyle = "#FBF7EA"; x.fillRect(-270, -88, 540, 170); x.strokeStyle = x.fillStyle = "#C4281F"; x.lineWidth = 16; x.strokeRect(-262, -80, 524, 154); x.font = "138px Oswald"; x.textAlign = "center"; x.fillText("UNFAIR!", 0, 48, 480); x.restore();
    const e = std("#EFE9D8", 0.9), m = mesh(new THREE.BoxGeometry(0.31, 0.43, 0.004), [e, e, e, e, new THREE.MeshStandardMaterial({ map: c, roughness: 0.9, emissive: "#ffffff", emissiveMap: c, emissiveIntensity: 0.12 }), std("#3A3440", 0.9)] as unknown as THREE.Material, REP, root); m.userData.paper = true; m.userData.noClear = true; m.name = "report"; return m; })();
  const Q_L: Adm = { m: CHIEF, x: -0.33, z: -1.0, sit: true, seed: 21 }, Q_R: Adm = { m: CHEVRON, x: 0.36, z: -1.55, step: true, seed: 22 };
  const N_C: Adm = { m: CHIEF, x: 0, z: -1.0, seed: 31, act: "both" }, N_L: Adm = { m: HANDLEBAR, x: -0.5, z: -1.0, sit: true, seed: 32, act: "slap" }, N_R: Adm = { m: MUTTON, x: 0.44, z: -1.9, step: true, seed: 33 }, N_P: Adm = { m: WALRUS, x: -0.02, z: -0.98, seed: 34 };
  const repB: Ball = { p: REP, r: 0.24 };
  // scene 9d's last camera; the poster on its easel is placed and sized from it: right of Mitchell's head, a little behind him, inside the safe area
  const D9B = fit(mB(), { az: PI + 0.03, el: 0.3, fov: 48, box: [0.1, 0.205, 0.49, 0.54] });
  const PST = (() => { const c = D9B, p = new THREE.Vector3(...c.pos), F0 = new THREE.Vector3(...c.target).sub(p).normalize(), R0 = new THREE.Vector3().crossVectors(F0, new THREE.Vector3(0, 1, 0)).normalize(), U0 = new THREE.Vector3().crossVectors(R0, F0), t = Math.tan((c.fov * PI) / 360), d = Math.hypot(p.x, p.z - 0.98) + 0.42, w = 0.335 * 2 * t * (9 / 16) * d, h = w * 1.5;
    const q = p.clone().addScaledVector(F0, d).addScaledVector(R0, (0.662 - 0.5) * 2 * t * (9 / 16) * d).addScaledVector(U0, (0.5 - 0.385) * 2 * t * d), balls: Ball[] = ([[-1, 1], [1, 1], [-1, -1], [1, -1]] as const).map(([a, b]) => ({ p: [q.x + (a * w) / 2, q.y + (b * h) / 2, q.z], r: 0.03 })); return { p, q, w, h, balls }; })();
  const E_L: Adm = { m: CHEVRON, x: 0.14, z: 3.35, turn: PI, seed: 4, act: "belly" }, E_R: Adm = { m: WALRUS, x: -0.92, z: 3.35, turn: PI, seed: 5, act: "belly" }, hB = (a: Adm) => headBalls(hA(a), a.m);   // 9e: side by side behind him, both faces free
  const shots: Shot[] = [
    // 1a low over the table: the toy plane lands in front of the lens, Mitchell's face above it
    { f: K.a1, a: fit([...mB(0, 0.98, 0.16), toyBall(LAND)], { az: PI + 0.42, el: 0.1, fov: 50, box: [0.06, 0.07, 0.8, 0.8] }), b: fit([...mB(0, 0.98, 0.1), toyBall(LAND)], { az: PI + 0.12, el: 0.02, fov: 46, box: [0.02, 0.05, 0.84, 0.8] }), k: 0.55 },
    // 1b three admirals stare across the table
    { f: K.b1, a: fit([...aB(B_L), ...aB(B_R), ...aB(B_T)], { az: -0.12, el: 0.34, fov: 46, box: [0.02, 0.05, 0.84, 0.5] }), b: fit([...aB(B_L), ...aB(B_R), ...aB(B_T)], { az: 0.08, el: 0.29, fov: 43, box: [0.02, 0.05, 0.84, 0.51] }), k: 0.4 },
    // … and burst out laughing, on "laughed"
    { f: K.b2, a: fit([...aB(B_R), ...aB(B_T2)], { az: 0.27, el: 0.19, fov: 48, box: [0.05, 0.05, 0.82, 0.52] }), b: fit([...aB(B_R), ...aB(B_T2)], { az: 0.14, el: 0.17, fov: 46, box: [0.05, 0.05, 0.82, 0.53] }), k: 0.3 },
    // 1c Mitchell stone-faced, two admirals roaring behind his back
    { f: K.c1, a: fit([...mB(), ...aB(C_L), ...aB(C_R)], { az: PI - 0.08, el: 0.44, fov: 46, box: [0.06, 0.24, 0.83, 0.535] }), b: fit([...mB(), ...aB(C_L), ...aB(C_R)], { az: PI + 0.06, el: 0.4, fov: 42, box: [0.05, 0.22, 0.83, 0.54] }), k: 0.5 },
    // 2a push-in on his face over the name plate
    { f: K.a2, a: fit([...mB(), ...plateB], { az: PI + 0.34, el: 0.16, fov: 44, box: [0.05, 0.08, 0.84, 0.79] }), b: fit([...mB(), ...plateB], { az: PI + 0.08, el: 0.08, fov: 38, box: [0.02, 0.05, 0.85, 0.79] }), k: 0.45 },
    // 2b low from the other side: one finger up
    { f: K.b2x, a: fit(mB(), { az: PI - 0.5, el: 0.0, fov: 50, box: [0.27, 0.11, 0.8, 0.45] }), b: fit(mB(), { az: PI - 0.28, el: -0.03, fov: 46, box: [0.23, 0.07, 0.83, 0.48] }), k: 0.4 },
    // 2c he flies the toy plane over the battleship
    { f: K.c2, a: fit([...mB(), ...ship2c], { az: PI - 0.12, el: 0.24, fov: 50, box: [0.04, 0.06, 0.82, 0.79] }), b: fit([...mB(), ...ship2c], { az: PI + 0.2, el: 0.17, fov: 48, box: [0.03, 0.05, 0.83, 0.79] }), k: 0.35 },
    // 3a two admirals pound the table
    { f: K.a3, a: fit([...aB(T_L), ...aB(T_R)], { az: -0.3, el: 0.17, fov: 48, box: [0.07, 0.06, 0.82, 0.52] }), b: fit([...aB(T_L), ...aB(T_R)], { az: -0.14, el: 0.12, fov: 44, box: [0.06, 0.05, 0.82, 0.53] }), k: 0.5 },
    // 3b "A tiny plane?" between two fingers
    { f: K.b3, a: fit(aB(PINCH), { az: 0.3, el: 0.04, fov: 46, box: [0.04, 0.06, 0.66, 0.48] }), b: fit(aB(PINCH), { az: 0.12, el: 0.02, fov: 42, box: [0.03, 0.05, 0.7, 0.51] }), k: 0.5 },
    // 3c "Sinking a steel giant?" low along the ship's bow
    { f: K.c3, a: fit([...aB(GIANT), ...ship3c], { az: -0.55, el: 0.1, fov: 54, box: [0.02, 0.07, 0.85, 0.8] }), b: fit([...aB(GIANT), ...ship3c], { az: -0.25, el: 0.05, fov: 50, box: [0.0, 0.05, 0.86, 0.8] }), k: 0.45 },
    // 3d the chief offers himself, hand on his chest
    { f: K.d3, a: fit(aB(BOSS), { az: 0.5, el: 0.0, fov: 48, box: [0.08, 0.09, 0.8, 0.46] }), b: fit(aB(BOSS), { az: 0.24, el: 0.03, fov: 42, box: [0.03, 0.05, 0.83, 0.51] }), k: 0.5 },
    // 3e he points at the deck: the tiny admiral stands there
    { f: K.e3, a: fit([...aB(BOSS), ...ship3e], { az: -0.42, el: 0.22, fov: 48, box: [0.03, 0.06, 0.85, 0.8] }), b: fit([...aB(BOSS), ...ship3e], { az: -0.2, el: 0.16, fov: 44, box: [0.02, 0.05, 0.85, 0.8] }), k: 0.5 },
    // 3f "while Mitchell bombed it": the chief dives the toy plane on the tiny admiral, everybody roars
    { f: K.f3, a: fit([...aB(BOSS), ...aB(F_L), ...ship3f], { az: -0.22, el: 0.3, fov: 50, box: [0.02, 0.04, 0.83, 0.8] }), b: fit([...aB(BOSS), ...aB(F_L), ...ship3f], { az: 0.04, el: 0.25, fov: 47, box: [0.01, 0.04, 0.82, 0.8] }), k: 0.4 },
    // 4a "So Mitchell said:" he leans on the table and looks them in the eye
    { f: K.a4, a: fit([...mB(0, 0.98, 0.1), ...plateB], { az: PI - 0.42, el: 0.12, fov: 46, box: [0.07, 0.08, 0.83, 0.76] }), b: fit([...mB(0, 0.98, 0.14), ...plateB], { az: PI - 0.2, el: 0.06, fov: 42, box: [0.05, 0.06, 0.84, 0.78] }), k: 0.4 },
    // 4b the laughter dies: two admirals stare
    { f: K.b4, a: fit([...aB(Q_L), ...aB(Q_R)], { az: 0.18, el: 0.13, fov: 46, box: [0.06, 0.19, 0.82, 0.535] }), b: fit([...aB(Q_L), ...aB(Q_R)], { az: 0.08, el: 0.1, fov: 42, box: [0.03, 0.16, 0.845, 0.54] }), k: 0.3 },
    // 4c "fine." the closest face of the scene
    { f: K.c4, a: fit(mB(0, 0.98, 0.12), { az: PI + 0.2, el: 0.02, fov: 40, box: [0.13, 0.09, 0.76, 0.48] }), b: fit(mB(0, 0.98, 0.14), { az: PI + 0.1, el: 0.0, fov: 36, box: [0.1, 0.06, 0.79, 0.51] }), k: 0.3 },
    // 4d "Give me a ship." his finger on the battleship
    { f: K.d4, e: SCENES.s04[1], a: fit([...mB(), ...ship2c], { az: PI + 0.32, el: 0.2, fov: 48, box: [0.04, 0.06, 0.82, 0.79] }), b: fit([...mB(), ...ship2c.slice(1, 4)], { az: PI + 0.02, el: 0.14, fov: 46, box: [0.03, 0.05, 0.83, 0.79] }), k: 0.4 },
    // 9a "and got angry" the chief hammers the table with both fists
    { f: K.a9, a: fit(aB(N_C), { az: 0.42, el: -0.02, fov: 50, box: [0.12, 0.08, 0.78, 0.46] }), b: fit(aB(N_C), { az: 0.2, el: 0.0, fov: 46, box: [0.07, 0.05, 0.82, 0.5] }), k: 0.4 },
    // 9b "angry." two of them
    { f: K.b9, a: fit([...aB(N_L), ...aB(N_R)], { az: -0.3, el: 0.16, fov: 48, box: [0.07, 0.05, 0.82, 0.52] }), b: fit([...aB(N_L), ...aB(N_R)], { az: -0.14, el: 0.12, fov: 44, box: [0.06, 0.05, 0.82, 0.53] }), k: 0.3 },
    // 9c "They called the test unfair." the report with the red stamp
    { f: K.c9, a: fit([...aB(N_P), repB], { az: 0.26, el: 0.05, fov: 46, box: [0.04, 0.06, 0.82, 0.5] }), b: fit([...aB(N_P), repB], { az: 0.04, el: 0.03, fov: 42, box: [0.03, 0.05, 0.83, 0.52] }), k: 0.4 },
    // 9d "Mitchell kept warning": he pounds the table, his poster on an easel beside him; one slow push-in
    { f: K.d9, a: fit(mB(), { az: PI + 0.08, el: 0.33, fov: 50, box: [0.115, 0.235, 0.475, 0.545] }), b: D9B, k: 0.1 },
    // 9e "them." they turn a cold shoulder behind him
    { f: K.e9, a: fit([...mB(), ...hB(E_L), ...hB(E_R), ...PST.balls], { az: PI + 0.1, el: 0.52, fov: 45, box: [0.095, 0.035, 0.83, 0.58] }), b: fit([...mB(), ...hB(E_L), ...hB(E_R), ...PST.balls], { az: PI - 0.02, el: 0.49, fov: 42, box: [0.105, 0.03, 0.825, 0.57] }), k: 0.4 },
  ];
  const camAt = shotCam(shots, END);
  // scene 9d: the poster on its wooden easel, beside and a little behind Mitchell; sized for the last (closest) camera of the shot
  const easel = new THREE.Group(); root.add(easel); let CORN: V3[] = [];
  { const { p, q, w, h } = PST, LEAN = 0.1; easel.position.set(q.x, 0, q.z); easel.rotation.y = Math.atan2(p.x - q.x, p.z - q.z);
    const cv2 = document.createElement("canvas"); cv2.width = 1000; cv2.height = 1500; const x = cv2.getContext("2d")!; x.fillStyle = "#FBF6E8"; x.fillRect(0, 0, 1000, 1500); x.fillStyle = "#B8281E"; x.fillRect(0, 0, 1000, 420); x.textAlign = "center"; x.textBaseline = "alphabetic";
    const word = (s: string, wd: number, base: number, col: string) => { x.font = "300px Oswald"; const fs = (300 * wd) / x.measureText(s).width; x.font = `${Math.min(fs, 500)}px Oswald`; x.fillStyle = col; x.fillText(s, 500, base); }; word("WARNING:", 860, 330, "#FFFFFF"); word("AIR", 640, 880, "#1B2238"); word("POWER", 860, 1350, "#1B2238"); x.strokeStyle = "#1B2238"; x.lineWidth = 10; x.strokeRect(24, 444, 952, 1032);
    const tex = canvasTex(cv2), oak = std("#B07A42", 0.55), oakD = std("#8A5A2C", 0.6), e = std("#EFE6D0", 0.9), g = new THREE.Group(); g.position.set(0, q.y, 0); g.rotation.x = -LEAN; easel.add(g);
    const b = mesh(new THREE.BoxGeometry(w, h, 0.012), [e, e, e, e, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85, emissive: "#ffffff", emissiveMap: tex, emissiveIntensity: 0.1 }), std("#3A3440", 0.9)] as unknown as THREE.Material, [0, 0, 0.02], g); b.userData.paper = true; b.name = "warning poster";
    mesh(rbox(w + 0.12, 0.035, 0.07, 0.008), oak, [0, -h / 2 - 0.022, 0.03], g).name = "easel ledge"; mesh(rbox(w * 0.8, 0.03, 0.022, 0.006), oakD, [0, h / 2 - 0.1, -0.022], g); for (const s of [-1, 1]) mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.05, 12), std("#C9A24A", 0.3, 0.8), [s * (w / 2 + 0.03), -h / 2 - 0.0, 0.045], g);
    const leg = (a: V3, z: V3, r: number, m: THREE.Material) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...z), D = B.clone().sub(A), o = mesh(rbox(r, D.length(), r * 0.7, 0.006), m, [(a[0] + z[0]) / 2, (a[1] + z[1]) / 2, (a[2] + z[2]) / 2], easel); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), D.normalize()); o.name = "easel leg"; };
    const y1 = q.y + h / 2 + 0.06, zAt = (y: number) => -(y - q.y) * LEAN - 0.035; for (const s of [-1, 1]) leg([s * (w / 2 + 0.05), 0.01, zAt(0)], [s * w * 0.2, y1, zAt(y1)], 0.042, oak); leg([0, 0.01, zAt(0) - 0.55], [0, y1 - 0.04, zAt(y1) - 0.03], 0.036, oakD); leg([-w * 0.42, 0.32, zAt(0.32) - 0.002], [w * 0.42, 0.32, zAt(0.32) - 0.002], 0.03, oakD);
    easel.traverse((m) => { m.userData.noClear = true; }); easel.updateMatrixWorld(true); CORN = ([[-1, 1], [1, 1], [-1, -1], [1, -1]] as const).map(([a, c2]) => { const v = b.localToWorld(new THREE.Vector3((a * w) / 2, (c2 * h) / 2, 0.006)); return [v.x, v.y, v.z] as V3; }); }
  // the fist lands on "kept" and "warning"; the things on the table hop
  const HIT = [wf(88) + 1, wf(89) + 1], lift = (f: number) => { let a = 1; for (const H of HIT) { const d = f - H; if (d <= 0) return Math.min(a, 1 - (1 - Math.min(1, -d / 3)) ** 2); a = sm((d - 2) / 5); } return 0; };
  const hop = (f: number, i: number) => { let y = 0; for (const H of HIT) { const d = f - H - (i % 3) * 0.5; if (d > 0 && d < 11) y = Math.max(y, Math.abs(Math.sin((PI * d) / 5.5)) * Math.exp(-d / 4.5)); } return y; };
  const talk = (f: number) => { const t0 = wf(87); let o = 0; for (const [c, w, a] of [[t0 + 1.2, 1.3, 0.6], [t0 + 4, 1.3, 0.75], [wf(88) + 3.2, 2.2, 0.95], [wf(89) + 2, 1.9, 1], [wf(89) + 6.6, 1.5, 0.6]]) o = Math.max(o, a * Math.exp(-(((f - c) / w) ** 2))); return o; };
  const fg9 = new THREE.Group(); root.add(fg9); { const pp = (tex: THREE.Texture, x: number, z: number, r: number, w = 0.21, h = 0.29, lift = 0) => fg9.add(paper(tex, w, h, [x, z], PI + r, lift)); pp(doc2, 0.1, -0.34, -0.18, 0.21, 0.29, 0.004); pp(doc1, 0.42, -0.24, 0.35); pp(doc1, -0.3, -0.62, -0.12); pp(doc2, -0.02, -0.68, 0.16); pp(doc3, -0.6, -0.68, 0.14);
    const st = paperStack(12, 0.26, 0.2, new THREE.MeshStandardMaterial({ map: doc1, roughness: 0.9 }), std("#E8E0CC", 0.9), 6); st.position.set(-0.56, top, -0.3); st.rotation.y = PI / 2 + 0.3; fg9.add(st); }
  const nine = (k: number) => k === 20 || k === 21;   // 9d and 9e: the same table, easel and papers
  const loose = [...fgB.children, ...fg9.children].map((o) => ({ o, y: o.position.y, rx: o.rotation.x, rz: o.rotation.z, k: o.name === "paper" ? 1 : 0.45 }));

  return {
    camAt, cuts: shots.map((s) => s.f), last: END - 1,
    frame: (f) => {
      const k = shotIndex(shots, f), cam = camAt(f), cast: Actor[] = [], r = f - shots[k].f, keep: { p: V3; name: string; must?: boolean }[] = []; smk.update(f); dust.update(f); report.visible = k === 19; easel.visible = fg9.visible = nine(k); farDoc.visible = !nine(k); loose.forEach((q, i) => { const h = k === 20 ? hop(f, i) * q.k : 0; q.o.position.y = q.y + 0.055 * h; q.o.rotation.x = q.rx + 0.09 * h * (i % 2 ? 1 : -1); q.o.rotation.z = q.rz + 0.07 * h * (i % 3 ? 1 : -1); }); if (bino) bino.visible = !nine(k);
      setShip(k); toyAt(null); rim(null, "R", cam.pos, 0); hold(null, "R", cam.pos, 0); cord.visible = k === 12; tiny.visible = false; plates.forEach((p) => { p.visible = k === 1 || k === 2 || k === 7; }); mp.visible = k === 4;
      const adms = k === 1 || k === 2 || (k >= 7 && k <= 12) || k === 14 || (k >= 17 && k <= 19), twoUp = k === 14 || k === 18; plates.forEach((p) => { p.visible = p.visible || twoUp; });
      chairs.forEach((c, i) => { c.visible = !adms ? false : k === 1 || k === 2 || twoUp ? true : k === 7 ? true : k >= 8 ? i === 0 || i === 3 : false; }); mp.position.set(0, top, 0.4); fgA.visible = adms; fgB.visible = !fgA.visible; fgA.position.z = k === 1 || k === 7 || twoUp ? 0.38 : k === 8 || k === 10 || k === 17 ? -0.52 : k === 19 ? -0.2 : k === 9 || k === 11 ? -0.36 : 0; fgB.position.z = k === 5 ? 0.42 : k === 0 || k === 4 || k === 13 ? 0.3 : k === 15 || nine(k) ? 0.42 : 0; near.forEach((c) => { c.visible = fgB.visible && !nine(k); }); { const d = k === 3 || k === 14 || k === 6 ? 2.6 : k === 1 ? 2.3 : !fgB.visible || nine(k) ? 1.9 : 1; tableG.scale.z = d; tableG.position.z = (nine(k) || k === 3 || k === 6 ? -1 : 1) * (-0.62 + 0.62 * d); }
      if (k === 0) { // the plane swoops down and lands; he lets go and straightens up
        const u = sm((f + 2) / 15), p = mixV([0.06, top + 0.3, 0.54], LAND, u), up = 0.012 * Math.max(0, Math.sin((f - 13) / 2.2)) * Math.exp(-Math.max(0, f - 13) / 4) * (f > 13 ? 1 : 0), q: V3 = [p[0], p[1] + up, p[2]]; toyAt(q, 1.95 + 0.5 * (1 - u), -0.35 * (1 - u), 0.3 * (1 - u), f * 1.9 * Math.exp(-Math.max(0, f - 14) / 14));
        const me = (h: V3) => mitchell({ f, handR: h, handL: [-0.24, TH + 0.06, 0.56], face: F.confident, lean: 0.16, turn: PI + 0.1, over: { grip: true } }); if (f < 13) stick(toy.g, PALM_W, me(holdTop(q)).pose, "R", cam.pos); cast.push(holdAt(toy.g, FIST_W, "R", cam.pos, me)); rim(cast[0].pose, "R", cam.pos, 0.035); keep.push({ p: [LAND[0], top + 0.1, LAND[2]], name: "toy plane", must: true }); }
      else if (k === 1) { toyAt([0.02, top, 0.34], 1.9, 0, 0, 0.4); cast.push(admiral({ ...B_L, act: "rest", amp: 0, face: F.puzzled }, f), admiral({ ...B_R, act: "rest", amp: 0, face: F.stare }, f), admiral({ ...B_T, act: "belly", amp: 0, face: F.stare }, f)); }
      else if (k === 2) { const a = Math.min(1.1, 0.35 + r / 9); toyAt([0.02, top, 0.34], 1.9, 0, 0, 0.4); cast.push(admiral({ ...B_R, act: "slap", amp: a, fold: 0.12 }, f), admiral({ ...B_T2, act: "belly", amp: a }, f)); }
      else if (k === 3) cast.push(mitchell({ f, face: F.firm, handR: [0.2, TH + 0.06, 0.58], handL: [-0.2, TH + 0.06, 0.58], lean: 0.05 }), admiral({ ...C_L, pointR: [0.0, 1.2, 1.35] }, f), admiral(C_R, f));
      else if (k === 4) { cast.push(mitchell({ f, face: r > 40 ? F.confident : F.firm, handR: [0.21, TH + 0.06, 0.57], handL: [-0.21, TH + 0.06, 0.57], lean: 0.05 + 0.05 * sm(r / 50) })); keep.push({ p: [0.2, top + 0.05, 0.4], name: "plate L", must: true }, { p: [-0.2, top + 0.05, 0.4], name: "plate R", must: true }); }
      else if (k === 5) { const u = sm((r - 2) / 8), hy = 0.92 + 0.26 * u + 0.012 * Math.sin(f / 3), hand: V3 = [0.45 + 0.012 * Math.sin(f / 5), hy, 0.86]; cast.push(mitchell({ f, face: F.confident, handR: hand, handL: [-0.2, 0.84, 0.76], lean: 0.08, tilt: 0.05 * Math.sin(r / 9) })); }
      else if (k === 6) { // the toy plane flies high over the ship, beside his head: neither the toy nor the hand ever comes near the masts
        const u = r / (K.a3 - K.c2), a = u * 7.5, H = onScreen(cam, 128 + 22 * sm(u * 1.4) + 10 * Math.sin(a), 492 - 92 * sm(u * 1.5) + 14 * Math.cos(a), 3.2 - 0.5 * sm(u * 1.2));
        const me = (h: V3) => mitchell({ f, face: F.confident, handR: h, handL: [-0.43, 0.96, 0.82], lean: 0.1, turn: PI + 0.12, over: { grip: true } }); cast.push(me(aimTo(H, "R", cam.pos, me)));
        sideOn(toy.g, H, cam, 1, 0.42 + 0.1 * Math.sin(a + 1), 0.12 + 0.1 * Math.cos(a), 0.16 + 0.08 * Math.sin(a)); toy.g.visible = true; toy.prop.rotation.x = f * 1.9; stick(toy.g, PALM_U, cast[0].pose, "R", cam.pos); hold(cast[0].pose, "R", cam.pos, 0.2);
        keep.push({ p: onDeck(80), name: "ship bow", must: true }, { p: onDeck(-80), name: "ship stern", must: true }); }
      else if (k === 7) cast.push(admiral(T_L, f), admiral({ ...T_R, amp: 1.1 }, f));
      else if (k === 8) { // the toy sits on his open round hand: under the belly, behind the wheels
        const H = onScreen(cam, 758, 1000 + 7 * Math.sin(f / 3), 2.12), he = (h: V3) => admiral({ ...PINCH, handL: h, act: "belly", fold: 0.05, side: 0.12, over: { grip: true } }, f); cast.push(he(aimTo(H, "L", cam.pos, he)));
        sideOn(toy.g, H, cam, 1, 0.42 + 0.06 * Math.sin(f / 6), 0.2 + 0.04 * Math.sin(f / 4), 0.16); toy.g.visible = true; toy.prop.rotation.x = f * 0.8; stick(toy.g, PALM_U, cast[0].pose, "L", cam.pos); hold(cast[0].pose, "L", cam.pos, 0.2); const m = toy.g.localToWorld(new THREE.Vector3(0, 0.105, 0)); keep.push({ p: [m.x, m.y, m.z], name: "tiny plane", must: true }); }
      else if (k === 9) { const t = onDeck(66); cast.push(admiral({ ...GIANT, act: "point", pointR: [t[0], t[1] + 0.02, t[2]], fold: 0.05 }, f)); keep.push({ p: onDeck(80), name: "ship bow", must: true }); }
      else if (k === 10) { const hop = 0.02 * Math.abs(Math.sin((r * PI) / 7)); cast.push(admiral({ ...BOSS, handR: [0.02, 0.98 + hop, -0.7], handL: [0.52, 0.98 + 0.03 * Math.sin(f / 4), -0.76], amp: 0.8, fold: 0.03 }, f)); }
      else if (k === 11) { // the hand sets the tiny admiral on the foredeck, then points at him
        const u = sm((r + 6) / 13), tp = mixV([tiny3e[0] - 0.02, tiny3e[1] + 0.2, tiny3e[2] - 0.05], tiny3e, u), away = sm((r - 9) / 7), hand = mixV([tp[0], tp[1] + 0.185, tp[2]], [tiny3e[0] + 0.1, tiny3e[1] + 0.19, tiny3e[2] - 0.17], away); tiny.visible = true; tiny.position.set(...tp); tiny.rotation.y = -0.9;
        cast.push(admiral({ ...BOSS, handR: hand, act: "belly", amp: 0.7, fold: 0.1, pointR: away > 0.35 ? [tiny3e[0], tiny3e[1] + 0.1, tiny3e[2]] : undefined }, f)); keep.push({ p: [tiny3e[0], tiny3e[1] + 0.07, tiny3e[2]], name: "tiny admiral", must: true }); }
      else if (k === 13) { toyAt([0.34, top, 0.4], 2.2, 0, 0, 0.6); cast.push(mitchell({ f, face: F.challenge, handR: [0.24, TH + 0.06, 0.58], handL: [-0.24, TH + 0.06, 0.58], lean: 0.06 + 0.1 * sm(r / 26), tilt: -0.03 + 0.05 * Math.sin(r / 10) })); }
      else if (k === 14) cast.push(admiral({ ...Q_L, act: "rest", amp: 0, face: F.up, over: { eyes: "wide", mouth: "wavy" } }, f), admiral({ ...Q_R, act: "belly", amp: 0, face: F.up, over: { eyes: "wide", mouth: "gape" } }, f));
      else if (k === 15) cast.push(mitchell({ f, face: F.challenge, handR: [0.17, TH + 0.06, 0.58], handL: [-0.17, TH + 0.06, 0.58], lean: 0.12 + 0.03 * sm(r / 14), tilt: 0.05 - 0.06 * sm(r / 12) }));
      else if (k === 16) { const t = onDeck(40), u = sm((r - 1) / 7), tap = 0.035 * Math.abs(Math.sin(((r - 8) * PI) / 9)) * (r > 8 ? 1 : 0), h = mixV([-0.32, 1.02, 0.74], [t[0] - 0.02, t[1] + 0.22, t[2] + 0.18], u); cast.push(mitchell({ f, face: F.confident, handL: [h[0], h[1] + tap, h[2]], handR: [0.32, 0.86, 0.74], lean: 0.1, over: { noThumb: "L" } })); keep.push({ p: onDeck(40), name: "ship", must: true }); }
      else if (k === 17) cast.push(admiral({ ...N_C, amp: 0.9, fold: 0.1, face: F.angry, over: { eyes: "dot", mouth: "shout" } }, f));
      else if (k === 18) cast.push(admiral({ ...N_L, amp: 0.9, face: F.angry, over: { eyes: "dot", mouth: "shout" } }, f), admiral({ ...N_R, act: "belly", amp: 0.5, face: F.angry, over: { eyes: "dot", mouth: "frown" } }, f));
      else if (k === 19) { const j = 0.012 * Math.sin(f / 2.3), hp: V3 = [REP[0], REP[1] + j, REP[2]]; report.position.set(...hp); report.rotation.set(0, 0.1, 0.03 * Math.sin(f / 5)); const pk = 0.05 * Math.abs(Math.sin((r * PI) / 8)); const he = (h: V3) => admiral({ ...N_P, amp: 0.35, fold: 0.03, face: F.angry, handL: h, handR: [-0.28, 0.9 + pk, -0.62], over: { eyes: "dot", mouth: r % 26 < 17 ? "shout" : "frown", grip: true } }, f); stick(report, [0.02, -0.232, -0.035], he([REP[0] + 0.02, REP[1] - 0.232 + j, REP[2] - 0.035]).pose, "L", cam.pos); cast.push(holdAt(report, HOLD_P, "L", cam.pos, he)); rim(cast[0].pose, "L", cam.pos, 0.02); keep.push({ p: [REP[0] + 0.15, REP[1], REP[2]], name: "report R", must: true }, { p: [REP[0], REP[1] + 0.21, REP[2]], name: "report top", must: true }); }
      else if (k === 20) { // determined and worried: one hand braced on the table, the other fist comes down on "kept" and "warning"; he speaks (mouth only)
        const Y = TH + 0.078, u = lift(f), hit = Math.max(0, ...HIT.map((H) => (f >= H ? Math.exp(-(f - H) / 3) : 0)));
        const hR: V3 = [0.07 + 0.05 * u, Y + 0.24 * u, 0.5 + 0.04 * u], hL: V3 = [-0.25, Y, 0.53], me = mitchell({ f, face: { ...F.level, brows: { ang: -0.2, height: 0.008 } }, handR: hR, handL: hL, lean: 0.12 + 0.03 * hit - 0.03 * u, tilt: 0.035 * u - 0.02 * hit, over: { sleeves: true, ...(talk(f) > 0.08 ? { mouth: "talk", open: talk(f) } : { mouth: "frown" }) } });
        me.pose.rubber = { R: [D3(hR)], L: [D3(hL)], r: 1, fist: 1 }; cast.push(me); CORN.forEach((p, i) => keep.push({ p, name: `POSTER ${i}`, must: true })); }
      else if (k === 21) { // same table, same easel; he stays braced on both fists, serious and worried; the admirals stand behind him, unmoved
        const Y = TH + 0.078, hR: V3 = [0.07, Y, 0.5], hL: V3 = [-0.25, Y, 0.53], me = mitchell({ f, face: { ...F.level, brows: { ang: 0.13, height: 0.024 } }, handR: hR, handL: hL, lean: 0.12, over: { sleeves: true, mouth: "frown" } }); me.pose.rubber = { R: [D3(hR)], L: [D3(hL)], r: 1, fist: 1 };
        cast.push(me, admiral({ ...E_L, amp: 0, face: F.angry, over: { eyes: "dot", mouth: "frown" } }, f), admiral({ ...E_R, amp: 0, face: F.stern, over: { eyes: "dot", mouth: "frown" } }, f)); CORN.forEach((p, i) => keep.push({ p, name: `POSTER ${i}`, must: true })); }
      else { const eA = hA(BOSS), eB = hA(F_L), rx = (p: V3) => { const v = new THREE.Vector3(...cam.target).sub(new THREE.Vector3(...cam.pos)).normalize(), d = new THREE.Vector3(...p).sub(new THREE.Vector3(...cam.pos)).dot(v); return 0.235 / (d * Math.tan((cam.fov * PI) / 360) * (9 / 16)) / 2; }; hang(cam, f, r, 1.262, (screenX(cam, eA) + rx(eA) + screenX(cam, eB) - rx(eB)) / 2 - 0.045 * (1 - sm(r / 11))); tiny.visible = true; tiny.position.set(...tiny3f); tiny.rotation.set(0.06 * Math.sin(f * 0.9), -0.9, 0.08 * Math.sin(f * 0.7));
        cast.push(admiral({ ...BOSS, handL: [0.04, 0.96, -0.66], handR: [-0.22, 0.98, -0.74], amp: 0.8, fold: 0.05 }, f), admiral({ ...F_L, act: "point", pointR: [0.2, 1.3, -1.2] }, f)); keep.push({ p: [tiny3f[0], tiny3f[1] + 0.07, tiny3f[2]], name: "tiny admiral", must: true }); }
      return { cam, cast, keep, light: KL.dir, chars, shadow: "#2E2A3A", shadowStrength: 0.4, site: SITE, minFace: 0.05 };
    },
  };
};
