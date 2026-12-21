// SCENES 2 and 4 · THE CITY DESK, 1920: a warm newsroom with wainscot, tall daylight windows, a long work table under a hanging
// lamp, typewriters, a candlestick phone, mugs, ashtray smoke, stacks of the morning paper; bookshelves, cabinets, a coat stand,
// a wall clock and signs. Four reporters in fedoras read the Goddard story and laugh (^^ eyes, open grins with teeth, blue tears,
// table slaps, belly holds, pointing). Scene 4: the editor points at the chalkboard doodle ("NEEDS AIR!", "MOON MAN") while the
// reporters pound the table. Characters never talk: laughter is visual only. All text in frame is English (PLAN.md §9).
import * as THREE from "three";
import { model, pbr, hdr, place, sizeOf } from "../lib/assets";
import { D_SCALE, keyLight, setEnv, move, orbit, easeInOut, easeOut, type Place, type Cam, type Actor } from "../lib/stage";
import { canvasTex, chalkboard, pageMat, signMesh } from "../lib/paper";
import { candlestickPhone, chalkBoard, coatStand, daylightWindow, lightShaft, mesh, motes, mug, paperStack, rbox, room, smoke, std, typewriter } from "../lib/set";
import { F, EDITOR, REPORTERS, laughing, seated, stance, makeFedora, type Member } from "../lib/chars";
import { local, solvePose, type V3 } from "../../../kit/character/skeleton";
import { SCENES, wf } from "../timing";
import { HEADLINE } from "./press";

const TABLE_H = 0.68, SEAT = 0.42;        // m: a table and chairs sized to the cartoon cast (shoulders 1.09 m standing)
const toD = (x: number) => x / D_SCALE;
const LAUGH = { grin: 1, tears: 1 } as const;

/** a seat at the table: where (m), which way the reporter faces */
type Seat = { m: Member; x: number; z: number; turn: number; seed: number };
/** scene 2: a long city desk with two groups far enough apart that every shot holds one group whole and the other wholly out of frame
 *  (left: R0 + R2 at the end, the editor behind them; right: R1 + R3 at the other end). Framing solved offline (PLAN §11b.1, §11c.1). */
const SEATS: Seat[] = [
  { m: REPORTERS[0], x: -0.95, z: -0.8, turn: 0.12, seed: 1 },
  { m: REPORTERS[1], x: 0.95, z: -0.8, turn: -0.15, seed: 2 },
  { m: REPORTERS[2], x: -1.95, z: 0.05, turn: Math.PI / 2 - 0.7, seed: 3 },
  { m: REPORTERS[3], x: 1.95, z: 0.05, turn: -Math.PI / 2 + 0.7, seed: 4 },
];
/** scene 4 (PLAN §11g): two reporters close side by side (R0 holds his belly, R3 slaps the table), the editor standing behind them
 *  in front of a chalkboard on an easel; "NEEDS AIR!" sits just above his head so one vertical close-up holds his face and the text */
const SEATS4: Seat[] = [
  { m: REPORTERS[0], x: -0.28, z: -0.8, turn: 0.1, seed: 1 },
  { m: REPORTERS[3], x: 0.28, z: -0.8, turn: -0.1, seed: 4 },
];
const EASEL: V3 = [-0.72, 1.6, -2.62], EDITOR4: [number, number] = [0.25, -2.2];
/** a point on the mock board, from its texture pixels (2048×1024 on 1.8 × 0.9 m), on the chalk surface */
const onMock = (px: number, py: number): V3 => [EASEL[0] + (px / 2048 - 0.5) * 1.8, EASEL[1] + (0.5 - py / 1024) * 0.9, EASEL[2] + 0.035];
type Act = "slap" | "belly" | "point" | "paper" | "both";

const buildOffice = async (scene: THREE.Scene, gl: THREE.WebGLRenderer, which: 1 | 2): Promise<Place> => {
  const [S0, S1] = which === 1 ? SCENES.laugh1 : SCENES.laugh2;
  const root = new THREE.Group(); scene.add(root);
  scene.background = new THREE.Color("#2a2522");
  const [floor, plaster, wain, ceil, env] = await Promise.all([
    pbr("old_wood_floor", { rep: 2.2, w: 10, h: 9 }), pbr("painted_plaster_wall", { rep: 2.5, w: 10, h: 3.8, tint: "#E9DCC0" }), pbr("dark_wooden_planks", { rep: 3, w: 10, h: 1.1 }),
    pbr("plastered_wall_04", { rep: 3, w: 10, h: 9, tint: "#F1EAD8" }), hdr("brown_photostudio_01_1k")]);
  setEnv(scene, gl, env, { intensity: 0.6 });
  const W = 10, Dp = 10.5, H = 3.8;
  root.add(room({ w: W, d: Dp, h: H, floor, wall: plaster, wainscot: wain, wainH: 1.05, ceil }));
  // crown moulding and a picture rail
  for (const [p, ry, len] of [[[0, H - 0.08, -Dp / 2 + 0.05], 0, W], [[-W / 2 + 0.05, H - 0.08, 0], Math.PI / 2, Dp], [[W / 2 - 0.05, H - 0.08, 0], -Math.PI / 2, Dp]] as [V3, number, number][])
    mesh(new THREE.BoxGeometry(len, 0.16, 0.1), std("#5A3A22", 0.5), p, root, [0, ry, 0]);

  // ---------------- light: low warm sun through the left windows, a green-shaded lamp over the table ----------------
  const K = keyLight(scene, { dir: [-0.55, 0.62, 0.55], color: "#FFE2B0", intensity: 3.0, size: 6 }); K.aim([0, 0.7, -0.4]);
  scene.add(new THREE.HemisphereLight("#E2ECFF", "#8C6A4C", 1.05)); gl.toneMappingExposure = 1.15;
  for (const z of [-2.6, 0, 2.6]) {
    const w = daylightWindow(1.5, 2.3, { panes: [2, 4], glow: 1.7, frame: "#3B2A1E" }); w.position.set(-W / 2 + 0.02, 1.95, z); w.rotation.y = Math.PI / 2; root.add(w);
    const s = lightShaft(1.5, 2.3, 3.2, "#FFE4B0", 0.09); s.position.set(-W / 2 + 0.3, 2.6, z); s.rotation.z = -0.85; root.add(s);
  }
  const lamp = await model("caged_hanging_light"); place(root, lamp, [0, 2.75, -0.2], 0, 0.55); lamp.traverse((o) => { o.userData.noClear = true; o.castShadow = false; });
  mesh(new THREE.CylinderGeometry(0.006, 0.006, H - 2.55, 6), std("#222", 0.6), [0, (H + 2.75) / 2, -0.2], root).castShadow = false;
  const L = new THREE.PointLight("#FFC98A", 5, 6, 1.5); L.position.set(0, 2.55, -0.2); root.add(L);
  const fill = new THREE.PointLight("#FFD9A8", 2.2, 7, 1.6); fill.position.set(2.5, 2.4, 1.8); root.add(fill);
  const fan = await model("ceiling_fan"); const fs = sizeOf(fan); place(root, fan, [0, H - fs.y, 1.6]);

  // ---------------- the work table ----------------
  const wood = std("#6A4428", 0.42), woodDark = std("#4A2E1A", 0.5);
  const seats = which === 1 ? SEATS : SEATS4, TL = 3.4;
  mesh(rbox(TL, 0.06, 1.15, 0.02), wood, [0, TABLE_H - 0.03, 0], root);
  mesh(rbox(TL - 0.14, 0.1, 1.02, 0.02), woodDark, [0, TABLE_H - 0.1, 0], root);
  for (const [x, z] of [[-1.6, -0.46], [1.6, -0.46], [-1.6, 0.46], [1.6, 0.46], [0, -0.46], [0, 0.46]]) mesh(rbox(0.08, TABLE_H - 0.06, 0.08, 0.02), woodDark, [x, (TABLE_H - 0.06) / 2, z], root);
  // green baize blotters in front of each seat
  for (const [x, z] of seats.map((q) => [q.x + Math.sin(q.turn) * 0.45, Math.max(-0.3, Math.min(0.3, q.z + Math.cos(q.turn) * 0.5))])) mesh(new THREE.BoxGeometry(0.46, 0.006, 0.32), std("#2F5A44", 0.9), [x, TABLE_H + 0.003, z], root);
  // the morning paper: open copies on the table, a stack at the end
  const page = pageMat(HEADLINE), side = std("#E8E0CC", 0.9);
  let k = 0;
  for (const [x, z, r] of [[-0.95, -0.28, 0.1], [0.97, -0.25, -0.2], [-1.45, 0.12, 1.3], [1.47, 0.1, -1.4], [0.05, 0.22, 0.4], [-0.45, -0.25, -0.15], [0.42, 0.18, 0.25]] as const) {
    const p = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.53, 0.002), [side, side, side, side, page, side]); p.position.set(x, TABLE_H + 0.014 + 0.004 * (k++), z); p.rotation.set(-Math.PI / 2, 0, r); p.receiveShadow = true; root.add(p); }
  const st = paperStack(14, 0.38, 0.27, page, side, 5); st.position.set(-0.1, TABLE_H, -0.32); root.add(st);
  const tw = typewriter(std("#F4F0E6", 0.9)); tw.position.set(-1.0, TABLE_H, 0.3); tw.rotation.y = 0.35; tw.scale.setScalar(0.85); root.add(tw);
  const ph = candlestickPhone(); ph.position.set(1.4, TABLE_H, -0.4); root.add(ph);
  for (const [x, z, c] of [[-0.6, -0.38, "#EDE6D6"], [0.62, 0.32, "#3E6E9E"], [-1.35, -0.3, "#B23A2E"], [1.25, 0.25, "#EDE6D6"]] as const) { const m = mug(c); m.position.set(x, TABLE_H, z); root.add(m); }
  // ashtray with a cigar and smoke
  mesh(new THREE.CylinderGeometry(0.07, 0.06, 0.03, 24), std("#8E9298", 0.25, 0.8), [0.55, TABLE_H + 0.015, -0.05], root);
  mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.11, 10), std("#5A3A22", 0.7), [0.56, TABLE_H + 0.04, -0.05], root, [0, 0.4, Math.PI / 2]);
  const sm = smoke(8); sm.g.position.set(0.61, TABLE_H + 0.05, -0.05); root.add(sm.g);
  for (const [x, z] of [[1.5, 0.4], [-1.55, -0.42]]) { const pen = await model("stationery_supplies"); place(root, pen, [x, TABLE_H, z], 0.6); }
  // a clean reporter's notepad (PLAN §11h.2: the scanned office_notepads model lay exactly in the table top plane and z-fought into
  // "torn", pixelly white scraps; never place a flat model flush on a surface — the QC ZFIGHT check now catches it)
  { const c = document.createElement("canvas"); c.width = 256; c.height = 360; const x = c.getContext("2d")!; x.fillStyle = "#FBF6E6"; x.fillRect(0, 0, 256, 360);
    x.strokeStyle = "rgba(90,130,190,0.55)"; x.lineWidth = 2; for (let yy = 60; yy < 350; yy += 22) { x.beginPath(); x.moveTo(12, yy); x.lineTo(244, yy); x.stroke(); }
    x.strokeStyle = "rgba(200,70,70,0.6)"; x.beginPath(); x.moveTo(40, 0); x.lineTo(40, 360); x.stroke();
    x.fillStyle = "#6E1E1E"; x.fillRect(0, 0, 256, 26);
    const top = new THREE.MeshStandardMaterial({ map: canvasTex(c), roughness: 0.9 }), edge = std("#EFE8D4", 0.9);
    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.012, 0.21), [edge, edge, top, edge, edge, edge]); pad.position.set(0.3, TABLE_H + 0.006 + 0.002, 0.42); pad.rotation.y = -0.3; pad.castShadow = pad.receiveShadow = true; root.add(pad); }

  // chairs (dining_chair_02, its back behind each reporter)
  for (const s of seats) { const c = await model("dining_chair_02"); const sc = SEAT / 0.46; place(root, c, [s.x - Math.sin(s.turn) * 0.04, 0, s.z - Math.cos(s.turn) * 0.04], s.turn, sc); }

  // ---------------- the room around: board, shelves, cabinets, desks, signs ----------------
  const mockTex = canvasTex(chalkboard("mock"));
  if (which === 1) { const board = chalkBoard(mockTex, 2.5, 1.25); board.position.set(0, 1.85, -Dp / 2 + 0.04); root.add(board); }
  else { // scene 4: the doodle on a board on an easel, right behind the table
    const board = chalkBoard(mockTex, 1.8, 0.9); board.position.set(...EASEL); root.add(board);
    const legW = std("#5A3A22", 0.55);
    for (const s of [-1, 1]) mesh(rbox(0.06, 2.15, 0.06, 0.015), legW, [EASEL[0] + s * 0.82, 1.06, EASEL[2] + 0.06], root, [0.06, 0, -s * 0.05]);
    mesh(rbox(0.06, 2.1, 0.06, 0.015), legW, [EASEL[0], 1.04, EASEL[2] - 0.45], root, [-0.25, 0, 0]);
    mesh(rbox(1.9, 0.05, 0.1, 0.015), legW, [EASEL[0], EASEL[1] - 0.52, EASEL[2] + 0.05], root);
    const tray = mesh(rbox(1.7, 0.03, 0.08, 0.01), legW, [EASEL[0], EASEL[1] - 0.47, EASEL[2] + 0.07], root); void tray;   // chalk tray
    for (const [dx, c] of [[-0.5, "#F4F1E6"], [-0.42, "#F2D36A"], [0.3, "#F4F1E6"]] as const) mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.06, 8), std(c, 0.9), [EASEL[0] + dx, EASEL[1] - 0.45, EASEL[2] + 0.07], root, [0, 0, Math.PI / 2]); }
  const desk = await model("metal_office_desk"); place(root, desk, [3.2, 0, -3.3], 0);
  const tw2 = typewriter(std("#F4F0E6", 0.9)); tw2.position.set(3.0, 0.79, -3.3); root.add(tw2);
  const dl = await model("desk_lamp_arm_01"); place(root, dl, [3.8, 0.79, -3.6], -0.5);
  const L2 = new THREE.PointLight("#FFD08A", 1.5, 3, 1.8); L2.position.set(3.7, 1.25, -3.3); root.add(L2);
  const shelf = await model("wooden_bookshelf_worn"); place(root, shelf, [W / 2 - 0.3, 0, -1.0], -Math.PI / 2);
  const shelf2 = await model("wooden_bookshelf_worn"); place(root, shelf2, [W / 2 - 0.3, 0, 0.6], -Math.PI / 2);
  const books = await model("book_encyclopedia_set_01"); place(root, books, [W / 2 - 0.35, 2.07, -1.0], -Math.PI / 2);
  const cab = await model("vintage_cabinet_01"); place(root, cab, [-3.0, 0, -Dp / 2 + 0.35]);
  const dr = await model("drawer_cabinet"); place(root, dr, [-W / 2 + 0.35, 0, -3.9], Math.PI / 2);
  const plant = await model("potted_plant_01"); place(root, plant, [-2.1, 0, -Dp / 2 + 0.4]);
  const clock = await model("wall_clock"); place(root, clock, [1.9, 2.75, -Dp / 2 + 0.03]);
  const pic = await model("hanging_picture_frame_01"); place(root, pic, [W / 2 - 0.03, 2.3, 2.4], -Math.PI / 2);
  const hatOnStand = makeFedora({ t: "fedora", color: "#5C5040", band: "#22201C" }, [0, 1, 0]); hatOnStand.scale.setScalar(0.28);
  const cs = coatStand(hatOnStand); cs.position.set(-3.9, 0, -2.2); root.add(cs);
  const s1 = signMesh("CITY DESK", 1.3, 0.34, { bg: "#1F2A24", fg: "#F2D58A", border: "#C9A64A" }); s1.position.set(-1.9, 2.95, -Dp / 2 + 0.03); root.add(s1);
  const s2 = signMesh("DEADLINE 6 P.M.", 1.2, 0.28, { bg: "#7A1E1E", fg: "#FFF3D6" }); s2.position.set(2.05, 2.25, -Dp / 2 + 0.03); root.add(s2);
  const s3 = signMesh("THE TIMES · NEWSROOM", 1.8, 0.3, { bg: "#2A2420", fg: "#EAD9B0", font: "Playfair" }); s3.position.set(W / 2 - 0.03, 2.95, -0.2); s3.rotation.y = -Math.PI / 2; root.add(s3);
  // pinned clippings on the cork board by the windows
  const cork = mesh(rbox(1.2, 0.8, 0.03, 0.01), std("#B88A58", 0.95), [-W / 2 + 0.03, 1.7, -3.9], root, [0, Math.PI / 2, 0]); void cork;
  for (let i = 0; i < 5; i++) { const p = mesh(new THREE.PlaneGeometry(0.22, 0.3), page, [-W / 2 + 0.05, 1.55 + (i % 2) * 0.25, -4.3 + i * 0.2], root, [0, Math.PI / 2, (i - 2) * 0.08]); p.castShadow = false; }
  // stacks of bundled papers on the floor
  for (const [x, z] of [[-3.6, 1.6], [-3.3, 1.9], [3.9, 2.4]]) { const b = paperStack(18, 0.4, 0.3, page, side, x * 10); b.position.set(x, 0, z); root.add(b); }
  root.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh && (m.material as THREE.Material)?.transparent) m.castShadow = false; });   // see-through light shafts cast no shadow
  const dust = motes(140, [7, 3, 6], [0, 1.8, 0], 3); root.add(dust.pts);

  // ---------------- characters ----------------
  const chars = new THREE.Group(); chars.scale.setScalar(D_SCALE); root.add(chars);
  const TT = toD(TABLE_H);
  /** a reporter laughing at the table: hands slap, hold the belly, point, or hold a copy */
  const reporter = (s: Seat, f: number, act: Act, lift = 0): Actor => {
    const at: [number, number] = [toD(s.x), toD(s.z)], hips: V3 = [at[0], toD(SEAT) + 0.04, at[1]], t = f + s.seed * 5;
    const slapR = Math.abs(Math.sin((t * Math.PI) / 7)), slapL = Math.abs(Math.sin((t * Math.PI) / 7 + 1.3));
    const onTable = (r: number, fr: number, up: number): V3 => { const p = local(hips, s.turn, r, 0, fr); return [p[0], TT + 0.06 + up, p[2]]; };
    const belly = (r: number): V3 => local(hips, s.turn, r, 0.45, 0.42);
    let hR: V3, hL: V3;
    if (act === "slap") { hR = onTable(0.38, 0.95, 0.55 * slapR); hL = belly(-0.16); }
    else if (act === "belly") { hR = belly(0.17); hL = belly(-0.17); }
    else if (act === "point") { hR = local(hips, s.turn, 0.2, 1.25 + 0.05 * Math.sin(t / 3), 1.25); hL = belly(-0.16); }
    else if (act === "both") { hR = onTable(0.36, 0.95, 0.5 * slapR); hL = onTable(-0.36, 0.95, 0.5 * slapL); }
    else { hR = onTable(0.3, 0.9, 0.35 + lift); hL = onTable(-0.3, 0.9, 0.35 + lift); }
    const base = seated({ at, turn: s.turn, seat: toD(SEAT), handR: hR, handL: hL, face: F.laugh, head: { turn: s.turn, tilt: 0 }, lean: [0, 0] });
    return { m: s.m, pose: laughing(base, f, { phase: s.seed * 3, amp: 1, side: s.seed % 2 ? 0.2 : -0.2, fold: 0.16 }), over: { ...LAUGH, seed: s.seed } };
  };
  const editorAt = (f: number): Actor => {
    const at: [number, number] = [toD(-2.0), toD(-3.0)], turn = 0.2, hips: V3 = [at[0], 1.21, at[1]];
    const p = stance({ at, turn, weight: 1, open: 0.1, handR: [0, 0, 0], handL: [0, 0, 0], handRAt: local(hips, turn, 0.17, 0.48, 0.44), handLAt: local(hips, turn, -0.17, 0.48, 0.44), face: F.laugh, head: { turn, tilt: 0 } });
    return { m: EDITOR, pose: laughing(p, f, { phase: 7, amp: 1.1, side: 0.25, fold: 0.2 }), over: { ...LAUGH, seed: 9 } };
  };
  // ---- scene 4: the editor's long wooden pointer (placed every frame from the SOLVED right hand, so the hand always grips it) ----
  const LS = 0.58, BUTT = 0.07, PL = LS + BUTT, pointer = new THREE.Group(); root.add(pointer); pointer.visible = which === 2;
  { const ink = new THREE.MeshBasicMaterial({ color: "#120A0C", side: THREE.BackSide });
    const parts = [mesh(new THREE.CylinderGeometry(0.0055, 0.0095, PL, 12).translate(0, PL / 2, 0), std("#9C6B3C", 0.45), [0, 0, 0], pointer), mesh(new THREE.CylinderGeometry(0.0105, 0.015, PL + 0.012, 12).translate(0, PL / 2, 0), ink, [0, 0, 0], pointer),
      mesh(new THREE.CylinderGeometry(0.0072, 0.0072, 0.035, 12), std("#C99A3E", 0.3, 0.8), [0, PL - 0.055, 0], pointer), mesh(new THREE.CylinderGeometry(0.0062, 0.0068, 0.04, 12), std("#1A1416", 0.5), [0, PL - 0.018, 0], pointer)];
    for (const m of [pointer, ...parts]) { m.userData.noClear = true; m.castShadow = false; } }
  const sm01 = (x: number) => { const t = Math.max(0, Math.min(1, x)); return t * t * (3 - 2 * t); };
  const lerp3 = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  /** the pointer tip on the board while he explains (shot 4b): it sweeps under "NEEDS AIR!", then taps "AIR!" on "push against" */
  const tip4 = (f: number): V3 => {
    const y = onMock(0, 360)[1], u = sm01((f - (wf(43) + 2)) / (wf(46) - wf(43))), a = onMock(1080, 400), b = onMock(1260, 400);   // under "NEEDS", left of his head
    let p = lerp3([a[0], y, a[2]], [b[0], y, b[2]], u);
    if (f >= wf(47) - 3) { const air = onMock(1180, 330), k = sm01((f - wf(47) + 3) / 5), tap = 0.025 * Math.max(0, Math.sin(((f - wf(47)) / 5.5) * Math.PI)); p = lerp3(p, [air[0], air[1] + tap, air[2]], k); }
    return p;
  };
  /** the editor at the board: smug and explaining with the pointer (4b), or laughing hard with the pointer lowered (4a, 4c, 4f) */
  const editor4 = (f: number, camP: THREE.Vector3, explain: boolean): Actor => {
    const at: [number, number] = [toD(EDITOR4[0]), toD(EDITOR4[1])], turn = explain ? -0.28 : -0.12, hips: V3 = [at[0], 1.21, at[1]];
    const az = Math.atan2(camP.x - EDITOR4[0], camP.z - EDITOR4[1]);
    const L = (r: number, u: number, fw: number) => local(hips, turn, r, u, fw);
    const mock = { ...F.smug, brows: { ang: -0.05, height: 0.05 } };
    const p = stance({ at, turn, weight: 1, open: 0.08, handR: [0, 0, 0], handL: [0, 0, 0], handRAt: L(0.3, 0.2, 0.22), handLAt: explain ? L(-0.36, 0.55 + 0.04 * Math.sin(f / 5), 0.4) : L(-0.17, 0.48, 0.44),
      face: explain ? mock : F.laugh, head: { turn: az, tilt: explain ? 0.06 * Math.sin(f / 9) - 0.04 : 0 } });
    const pose = explain ? p : laughing(p, f, { phase: 7, amp: 1.1, side: 0.25, fold: 0.16 });
    const toCam = camP.clone().sub(new THREE.Vector3(EDITOR4[0], 1.3, EDITOR4[1])).normalize();
    const restDir = new THREE.Vector3(...local([0, 0, 0], turn, 0.35, -0.75, 0.55)).normalize();
    let dir = restDir;
    if (explain) {   // choose the hand point so the fixed-length stick ends on the tip point (the classroom method)
      const J0 = solvePose(pose, toCam), S = J0.shoulderR.clone().multiplyScalar(D_SCALE), T = new THREE.Vector3(...tip4(f));
      const uh = new THREE.Vector3(T.x - S.x, 0, T.z - S.z).normalize(), H0 = S.clone().addScaledVector(uh, 0.2).add(new THREE.Vector3(0, -0.05, 0));
      const H = T.clone().add(H0.sub(T).setLength(LS)); pose.handR = [H.x / D_SCALE, H.y / D_SCALE, H.z / D_SCALE]; pose.elbowPoleR = local([0, 0, 0], turn, 1, -0.7, -0.1);
    }
    const J = solvePose(pose, toCam), hand = J.handR.clone().multiplyScalar(D_SCALE);
    if (explain) dir = new THREE.Vector3(...tip4(f)).sub(hand).normalize();
    pointer.position.copy(hand).addScaledVector(dir, -BUTT); pointer.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    return { m: EDITOR, pose, faceCam: false, over: explain ? { seed: 9 } : { ...LAUGH, seed: 9 } };
  };
  // cut points inside the scene (frames from the voice): scene 4 cuts on "Rockets" (word 43)
  const C1 = S0 + 50, C2 = S0 + 96;
  // scene 4 cuts on the voice: "Rockets" (43), "they wrote" (49), "In space" (51), "there's" (53), "to push" (55)
  const K4 = [wf(43) - 2, wf(49) - 2, wf(51) - 4, wf(53) - 2, wf(55) - 2];
  /** aim a little to the right of a group, so it sits in the middle of the usable frame (the right 15 % is YouTube's) */
  const aimR = (c: V3, az: number, d: number, dy = 0): V3 => [c[0] + Math.cos(az) * d, c[1] + dy, c[2] - Math.sin(az) * d];
  const L_GRP: V3 = [-1.45, 1.15, -0.7], R_GRP: V3 = [1.45, 1.1, -0.4];

  return {
    frame: (f: number) => {
      const t = f / 30;
      fan.rotation.y = t * 2.4; sm.update(f); dust.update(f);
      let cam: Cam; const cast: Actor[] = [];
      if (which === 1) {
        // 2a: the left group and the editor (orbit)  ·  2b: push-in on R1 crying with laughter  ·  2c: the right group (orbit the other way)
        cast.push(reporter(SEATS[0], f, "paper", 0.1 * Math.sin(f / 5)), reporter(SEATS[1], f, "slap"), reporter(SEATS[2], f, "point"), reporter(SEATS[3], f, "belly"), editorAt(f));
        if (f < C1) cam = move(f, S0 - 4, C1 + 4, { pos: orbit(L_GRP, -0.2, 4.6, 1.0), target: aimR(L_GRP, -0.2, 0.1, -0.55), fov: 52 }, { pos: orbit(L_GRP, 0.15, 4.6, 1.0), target: aimR(L_GRP, 0.15, 0.1, -0.55), fov: 52 }, (x) => 0.4 * x + 0.6 * easeInOut(x));
        else if (f < C2) { const face: V3 = [0.95, 1.22, -0.8];
          cam = move(f, C1, C2 + 4, { pos: [0.5, 1.55, 2.0], target: [face[0] - 0.05, face[1] - 0.45, face[2]], fov: 42 }, { pos: [0.75, 1.5, 1.6], target: [face[0] - 0.02, face[1] - 0.4, face[2]], fov: 41 }, easeOut); }
        else cam = move(f, C2, S1 + 4, { pos: orbit(R_GRP, 0.4, 4.0, 0.9), target: aimR(R_GRP, 0.4, 0.3, -0.25), fov: 52 }, { pos: orbit(R_GRP, 0.08, 4.0, 0.9), target: aimR(R_GRP, 0.08, 0.18, -0.25), fov: 52 }, (x) => 0.3 * x + 0.7 * easeInOut(x));
      } else {
        // six shots, five angles (PLAN §11g), every one a push-in solved offline so faces stay whole, clear of the captions and the safe area:
        // 4a high two-shot of the laughing reporters, the editor's face clear above their hats · 4b CLOSE-UP: the smug editor explains "NEEDS AIR!" with his pointer
        // 4c the editor bursts out laughing (from the right) · fast cuts on "In space, there's nothing to push.": 4d R3 slapping the table
        // (front right) · 4e R0 holding his belly (front left) · 4f the editor crying with laughter (low, from the left)
        const shots: [number, Cam, Cam][] = [
          [S0, { pos: [0.0, 2.42, 2.0], target: [0.096, 0.799, -0.523], fov: 55 }, { pos: [-0.1, 2.4, 1.9], target: [0.091, 0.767, -0.609], fov: 54 }],
          [K4[0], { pos: [0.86, 1.52, -0.74], target: [-0.367, 0.625, -3.327], fov: 54 }, { pos: [0.85, 1.515, -0.78], target: [-0.367, 0.625, -3.327], fov: 54 }],
          [K4[1], { pos: [1.4, 1.52, -0.9], target: [-0.624, 0.55, -2.89], fov: 57 }, { pos: [1.3, 1.5, -1.0], target: [-0.732, 0.555, -2.995], fov: 56 }],
          [K4[2], { pos: [0.3, 1.32, 0.8], target: [0.111, 0.391, -2.046], fov: 57 }, { pos: [0.2, 1.3, 0.7], target: [0.218, 0.409, -2.165], fov: 56 }],
          [K4[3], { pos: [-0.8, 1.32, 1.0], target: [0.049, 0.506, -1.76], fov: 51 }, { pos: [-0.9, 1.3, 0.9], target: [0.153, 0.526, -1.8], fov: 50 }],
          [K4[4], { pos: [-1.2, 1.32, -0.9], target: [1.112, 0.822, -2.746], fov: 51 }, { pos: [-1.3, 1.3, -1.0], target: [1.15, 0.846, -2.67], fov: 50 }],
        ];
        let k = 0; while (k + 1 < shots.length && f >= shots[k + 1][0]) k++;
        const end = k + 1 < shots.length ? shots[k + 1][0] : S1;
        cam = move(f, shots[k][0], end, shots[k][1], shots[k][2], (x) => 0.45 * x + 0.55 * easeOut(x));
        cast.push(reporter(SEATS4[0], f, "belly"), reporter(SEATS4[1], f, "slap"));
        // the two 0.7 s reporter inserts frame one face tight; the editor (behind them, hidden by their hats) sits them out, his pointer too
        if (k === 3 || k === 4) pointer.visible = false; else { pointer.visible = true; cast.push(editor4(f, new THREE.Vector3(...cam.pos), k === 1)); }
      }
      // shot 4b: the whole "NEEDS AIR!" line must be in frame (and so out of the safe-area margins)
      const keep = which === 2 && f >= K4[0] && f < K4[1] ? [[1100, 300], [1800, 300], [1100, 375], [1800, 375]].map(([x, y], i) => ({ name: `NEEDS AIR ${i}`, must: true, p: onMock(x, y) })) : [];
      return { keep, cam, cast, light: K.dir, chars, shadow: "#3A2A26", shadowStrength: 0.42, site: { color: "#FFF4E4", ambient: "#F4F0FA" } };
    },
  };
};

export const buildOffice1 = (scene: THREE.Scene, gl: THREE.WebGLRenderer) => buildOffice(scene, gl, 1);
export const buildOffice2 = (scene: THREE.Scene, gl: THREE.WebGLRenderer) => buildOffice(scene, gl, 2);
