// SCENE 3 · THE PHYSICS CLASSROOM, about 1920: a bright schoolroom with tall daylight windows, a long green chalkboard with Goddard's
// drawing (Earth → dotted path → rocket → Moon, "238,000 miles"), a teacher's desk with a microscope, a chemistry set, an oil lamp,
// a globe and books, a little rocket model on a stand, rows of school desks, a bookshelf, a solar-system poster and a clock.
// Goddard (glasses, moustache, dark three-piece suit) stands by the Earth end of the board with a long wooden pointer in his left hand.
// 3a "His name was Robert Goddard.": he talks with his right hand (open hand, then hand on his chest) and shuffles a step.
// 3b "And his crazy idea?": excited (brows up, bright eyes, slight smile), one finger raised in the air.
// 3c "A rocket could fly all the way to the Moon.": he turns to the board and walks along it, tracing the dotted route from the Earth
// to the Moon with the pointer; on "Moon." the tip rests on the Moon drawing, which sits in the middle of the frame, and he turns back
// to us, excited. The camera slides with him from Goddard to the Moon (PLAN §11d-§11f). He always fills ≥ 1/3 of the frame height.
// All text in frame is English (PLAN.md §9). The face is always whole and toward the camera (PLAN rule 0).
import * as THREE from "three";
import { model, pbr, hdr, place, sizeOf } from "../lib/assets";
import { D_SCALE, keyLight, setEnv, move, easeInOut, easeOut, type Place, type Cam, type Actor, type Keep } from "../lib/stage";
import { canvasTex, chalkboard, globeMap, signMesh, solarPoster } from "../lib/paper";
import { chalkBoard, coatStand, daylightWindow, lightShaft, mesh, motes, rbox, room, std } from "../lib/set";
import { F, goddard, stance } from "../lib/chars";
import { type V3, type Pose3, local, solvePose } from "../../../kit/character/skeleton";
import { blinkAt, stepWalk } from "../../../kit/character/motion";
import { SCENES, wf } from "../timing";

const [S0, S1] = SCENES.classroom;
const toD = (x: number) => x / D_SCALE;
const W = 10, Dp = 9, H = 3.8;
const BOARD: V3 = [0, 1.2, -Dp / 2 + 0.03], BW = 3.2, BH = 1.6;   // low enough that Goddard reaches the Moon
/** a point of the "moon" drawing (canvas 2048 × 1024 px) on the board, in metres */
const onBoard = (u: number, v: number): V3 => [BOARD[0] - BW / 2 + (BW * u) / 2048, BOARD[1] + BH / 2 - (BH * v) / 1024, BOARD[2] + 0.04];
const MOON = onBoard(1730, 230), EARTH = onBoard(330, 800);
/** the dotted route of the drawing, Earth → Moon (cubic bezier in canvas px), as a board point in metres */
const route = (t: number): V3 => { const p0 = [470, 640], p1 = [800, 200], p2 = [1300, 120], p3 = [1570, 230], u = 1 - t;
  const b = (i: number) => u * u * u * p0[i] + 3 * u * u * t * p1[i] + 3 * u * t * t * p2[i] + t * t * t * p3[i]; return onBoard(b(0), b(1)); };
const GZ = -3.85;               // Goddard's distance line in front of the board (m)
const X0 = -1.9, LS = 0.85, BUTT = 0.07;   // where 3c starts; pointer: length hand → tip, and the butt end behind the hand (m)

export const buildClassroom = async (scene: THREE.Scene, gl: THREE.WebGLRenderer): Promise<Place> => {
  const root = new THREE.Group(); scene.add(root);
  scene.background = new THREE.Color("#2a2522");
  const [floor, plaster, wain, ceil, env] = await Promise.all([
    pbr("wood_floor_worn", { rep: 2.4, w: W, h: Dp }), pbr("painted_plaster_wall", { rep: 2.5, w: W, h: H, tint: "#DDE6D0" }), pbr("dark_wooden_planks", { rep: 3, w: W, h: 1.1 }),
    pbr("plastered_wall_04", { rep: 3, w: W, h: Dp, tint: "#F4EFE2" }), hdr("brown_photostudio_01_1k")]);
  setEnv(scene, gl, env, { intensity: 0.65 });
  root.add(room({ w: W, d: Dp, h: H, floor, wall: plaster, wainscot: wain, wainH: 1.0, ceil }));
  for (const [p, ry, len] of [[[0, H - 0.08, -Dp / 2 + 0.05], 0, W], [[-W / 2 + 0.05, H - 0.08, 0], Math.PI / 2, Dp], [[W / 2 - 0.05, H - 0.08, 0], -Math.PI / 2, Dp]] as [V3, number, number][])
    mesh(new THREE.BoxGeometry(len, 0.16, 0.1), std("#5A3A22", 0.5), p, root, [0, ry, 0]);

  // ---------------- light: morning sun through the tall left windows, warm hanging lamps ----------------
  const K = keyLight(scene, { dir: [-0.6, 0.6, 0.5], color: "#FFE6BE", intensity: 3.1, size: 7 }); K.aim([0, 0.8, -3.2]);
  scene.add(new THREE.HemisphereLight("#E4EEFF", "#8C6E50", 1.1)); gl.toneMappingExposure = 1.15;
  for (const z of [-2.8, -0.2, 2.4]) {
    const w = daylightWindow(1.5, 2.4, { panes: [2, 4], glow: 1.8, frame: "#F0EBDD" }); w.position.set(-W / 2 + 0.02, 2.0, z); w.rotation.y = Math.PI / 2; root.add(w);
    const s = lightShaft(1.5, 2.4, 3.0, "#FFE7B8", 0.08); s.position.set(-W / 2 + 0.3, 2.7, z); s.rotation.z = -0.85; root.add(s);
  }
  for (const [x, z] of [[-1.8, -2.4], [1.8, -2.4], [-1.8, 0.8], [1.8, 0.8]]) {
    const m = await model("hanging_industrial_lamp"); place(root, m, [x, H - 0.05, z], 0, 0.75); m.traverse((o) => { o.userData.noClear = true; o.castShadow = false; });
    const L = new THREE.PointLight("#FFCF92", 3.2, 6, 1.6); L.position.set(x, H - 1.1, z); root.add(L);
  }

  // ---------------- the chalkboard (hero) and the wall around it ----------------
  const board = chalkBoard(canvasTex(chalkboard("moon")), BW, BH); board.position.set(BOARD[0], BOARD[1], BOARD[2]); root.add(board);
  const s1 = signMesh("PHYSICS 101", 1.5, 0.32, { bg: "#22301F", fg: "#F2E3B0", border: "#C9A64A", font: "Playfair" }); s1.position.set(0, 2.55, -Dp / 2 + 0.03); root.add(s1);
  const clock = await model("wall_clock"); place(root, clock, [2.55, 2.85, -Dp / 2 + 0.03]);
  const poster = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.2), new THREE.MeshStandardMaterial({ map: canvasTex(solarPoster()), roughness: 0.85, emissive: "#ffffff", emissiveMap: canvasTex(solarPoster()), emissiveIntensity: 0.12 }));
  poster.position.set(-3.1, 1.85, -Dp / 2 + 0.02); root.add(poster);
  const pic = await model("hanging_picture_frame_01"); place(root, pic, [3.15, 1.95, -Dp / 2 + 0.02]);
  const s2 = signMesh("FORCE = MASS × ACCELERATION", 2.2, 0.2, { bg: "#F2E9D2", fg: "#3A2418", font: "OldStd" }, 0.35); s2.position.set(-W / 2 + 0.03, 3.25, -1.0); s2.rotation.y = Math.PI / 2; root.add(s2);

  // ---------------- teacher's desk with instruments ----------------
  const oak = std("#7A4E2C", 0.45), oakDark = std("#553219", 0.5), brass = std("#C99A3E", 0.3, 0.85);
  const DESK: V3 = [-3.3, 0, -3.15];   // by the left wall, out of Goddard's walk along the board
  mesh(rbox(1.5, 0.06, 0.75, 0.02), oak, [DESK[0], 0.76, DESK[2]], root);
  for (const s of [-1, 1]) mesh(rbox(0.42, 0.7, 0.68, 0.02), oakDark, [DESK[0] + s * 0.52, 0.38, DESK[2]], root);
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { mesh(rbox(0.36, 0.18, 0.02, 0.01), oak, [DESK[0] + s * 0.52, 0.16 + i * 0.22, DESK[2] + 0.345], root); mesh(new THREE.SphereGeometry(0.014, 10, 8), brass, [DESK[0] + s * 0.52, 0.18 + i * 0.22, DESK[2] + 0.36], root); }
  const mic = await model("vintage_microscope"); place(root, mic, [DESK[0] + 0.5, 0.79, DESK[2] - 0.1], -0.4, 1.2);
  const chem = await model("chemistry_set"); place(root, chem, [DESK[0] - 0.25, 0.79, DESK[2] - 0.12], 0.1, 0.62);
  const lamp = await model("vintage_oil_lamp"); place(root, lamp, [DESK[0] - 0.62, 0.79, DESK[2] + 0.15], 0, 0.55);
  const LL = new THREE.PointLight("#FFC27A", 0.8, 2, 2); LL.position.set(DESK[0] - 0.62, 1.1, DESK[2] + 0.15); root.add(LL);
  // a globe on a brass stand
  const globe = new THREE.Group(); globe.position.set(DESK[0] + 0.15, 0.79, DESK[2] + 0.18); root.add(globe);
  mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.025, 24), oakDark, [0, 0.012, 0], globe);
  mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.12, 8), brass, [0, 0.08, 0], globe);
  const ball = mesh(new THREE.SphereGeometry(0.12, 40, 24), new THREE.MeshStandardMaterial({ map: canvasTex(globeMap()), roughness: 0.5 }), [0, 0.27, 0], globe, [0.41, 0, 0]);
  const ring = mesh(new THREE.TorusGeometry(0.135, 0.006, 6, 48, Math.PI * 1.2), brass, [0, 0.27, 0], globe, [0, 0, 0.41 + Math.PI / 2]); void ring;
  // books
  const bookCols = ["#7A2A22", "#2F4A6E", "#3E5A34", "#8A6A2E", "#5A2E4A"];
  for (let i = 0; i < 5; i++) mesh(rbox(0.24, 0.045, 0.17, 0.006), std(bookCols[i], 0.6), [DESK[0] + 0.55, 0.81 + i * 0.046, DESK[2] + 0.2], root, [0, (i % 2 ? 0.12 : -0.08), 0]);
  const enc = await model("book_encyclopedia_set_01"); place(root, enc, [DESK[0] - 0.05, 0.79, DESK[2] - 0.32 + 0.02], 0, 0.8);
  const mclock = await model("mantel_clock_01"); place(root, mclock, [DESK[0] + 0.62, 0.79, DESK[2] - 0.2], -0.3);

  // ---------------- a small rocket model on a stand (to the right of the board) ----------------
  const RK: V3 = [2.45, 0, -3.65];
  mesh(rbox(0.55, 0.85, 0.45, 0.02), oakDark, [RK[0], 0.425, RK[2]], root);
  const rk = new THREE.Group(); rk.position.set(RK[0], 0.85, RK[2]); root.add(rk);
  const red = std("#C23B2E", 0.35, 0.2), cream = std("#F1E8D2", 0.45), steelM = std("#C8CCD2", 0.3, 0.8);
  mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.02, 20), oak, [0, 0.01, 0], rk);
  mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.12, 8), brass, [0, 0.07, 0], rk);
  mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.36, 24), cream, [0, 0.31, 0], rk);
  mesh(new THREE.ConeGeometry(0.045, 0.16, 24), red, [0, 0.57, 0], rk);
  for (let i = 0; i < 3; i++) { const fin = mesh(new THREE.BoxGeometry(0.005, 0.1, 0.07), red, [Math.sin((i * 2 * Math.PI) / 3) * 0.06, 0.16, Math.cos((i * 2 * Math.PI) / 3) * 0.06], rk); fin.rotation.y = (i * 2 * Math.PI) / 3; }
  mesh(new THREE.CylinderGeometry(0.032, 0.022, 0.04, 20), steelM, [0, 0.12, 0], rk);
  const tag = signMesh("MODEL ROCKET", 0.4, 0.07, { bg: "#F2E9D2", fg: "#3A2418", font: "OldStd" }, 0.3); tag.position.set(RK[0], 0.55, RK[2] + 0.23); root.add(tag);

  // ---------------- student desks in rows, bookshelf, cabinet, plant, coat stand ----------------
  for (const z of [-1.95, -0.55, 0.85, 2.25]) for (const x of [-2.6, -0.9, 0.9, 2.6]) {
    const d = await model("SchoolDesk_01"); place(root, d, [x, 0, z], Math.PI);
    const c = await model("SchoolChair_01"); place(root, c, [x, 0, z + 0.55], Math.PI);
  }
  const shelf = await model("wooden_bookshelf_worn"); place(root, shelf, [W / 2 - 0.32, 0, -2.6], -Math.PI / 2);
  const books = await model("book_encyclopedia_set_01"); place(root, books, [W / 2 - 0.38, 1.36, -2.6], -Math.PI / 2);
  const cab = await model("drawer_cabinet"); place(root, cab, [-W / 2 + 0.3, 0, -3.8], Math.PI / 2);
  const plant = await model("potted_plant_01"); place(root, plant, [-3.9, 0, -Dp / 2 + 0.45]);
  const cs = coatStand(); cs.position.set(3.9, 0, -Dp / 2 + 0.45); root.add(cs);
  root.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh && (m.material as THREE.Material)?.transparent) m.castShadow = false; });
  const dust = motes(160, [6, 2.6, 4], [0, 1.6, -2.4], 5); root.add(dust.pts);

  // ---------------- Goddard and his long wooden pointer ----------------
  const chars = new THREE.Group(); chars.scale.setScalar(D_SCALE); root.add(chars);
  const ink = new THREE.MeshBasicMaterial({ color: "#120A0C", side: THREE.BackSide });
  // the pointer: a thin tapered wooden stick (ink outline so it reads), a brass ferrule and a black rubber tip. Local +y = towards the tip,
  // origin at the butt end; it is placed every frame from the SOLVED hand joint, so the hand always grips it (PLAN §11f.1)
  const pointer = new THREE.Group(); root.add(pointer);
  const PL = LS + BUTT, stickGeo = new THREE.CylinderGeometry(0.0055, 0.0095, PL, 12).translate(0, PL / 2, 0);
  const parts = [mesh(stickGeo, std("#9C6B3C", 0.45), [0, 0, 0], pointer), mesh(new THREE.CylinderGeometry(0.0105, 0.015, PL + 0.012, 12).translate(0, PL / 2, 0), ink, [0, 0, 0], pointer),
    mesh(new THREE.CylinderGeometry(0.0072, 0.0072, 0.035, 12), std("#C99A3E", 0.3, 0.8), [0, PL - 0.055, 0], pointer), mesh(new THREE.CylinderGeometry(0.0062, 0.0068, 0.04, 12), std("#1A1416", 0.5), [0, PL - 0.018, 0], pointer)];
  for (const m of [pointer, ...parts]) { m.userData.noClear = true; m.castShadow = false; }
  // a raised index finger for "his crazy idea?" (white with an ink outline, like the hands)
  const finger = new THREE.Group(); root.add(finger); finger.userData.noClear = true;
  const fingerParts = [mesh(new THREE.CapsuleGeometry(0.017, 0.07, 4, 10), new THREE.MeshBasicMaterial({ color: "#F6F3EC" }), [0, 0, 0], finger), mesh(new THREE.CapsuleGeometry(0.026, 0.07, 4, 10), ink, [0, 0, 0], finger)];
  for (const m of fingerParts) { m.userData.noClear = true; m.castShadow = false; }
  const GOD = goddard(0);
  const C1 = wf(24) - 2, C2 = wf(28) - 2, MOONW = wf(37);   // 3a | 3b "And his crazy idea?" | 3c, "Moon." at MOONW
  const T_UP = C2 + 7, W0 = C2 + 9, ARRIVE = MOONW - 4;      // pointer on the Earth, walk starts, tip reaches the Moon
  const sm = (x: number) => { const t = Math.max(0, Math.min(1, x)); return t * t * (3 - 2 * t); };
  const P3 = route(1);
  /** pointer tip on the board (3c): along the route from the Earth, then into the Moon drawing */
  const tipAt = (f: number): V3 => f < ARRIVE - 6 ? route(Math.max(0, Math.min(1, (f - T_UP) / (ARRIVE - 6 - T_UP)))) : lerpV(P3, MOON, sm((f - (ARRIVE - 6)) / 6));
  // walks: 3a one small step towards us (presenting himself); 3c five strides along the board (≈2.45 m) from the Earth to below the Moon
  const shuffle = (f: number) => stepWalk({ f0: S0 + 14, origin: [toD(X0), toD(GZ - 0.155)], heading: 0, L: 0.17, width: 0.13, steps: 2, height: 1.21, drop: 0.02 }, f);
  const stride = (f: number) => stepWalk({ f0: W0, origin: [toD(X0), toD(GZ)], heading: Math.PI / 2, L: 1.19, width: 0.13, steps: 5, height: 1.21, drop: 0.05 }, f);
  /** keyframed hand track (D, body-local right/up/front), smooth between keys */
  const track = (f: number, keys: [number, V3][]): V3 => { if (f <= keys[0][0]) return keys[0][1]; for (let i = 1; i < keys.length; i++) if (f <= keys[i][0]) return lerpV(keys[i - 1][1], keys[i][1], sm((f - keys[i - 1][0]) / (keys[i][0] - keys[i - 1][0]))); return keys[keys.length - 1][1]; };
  // 3a talking hand: open hand out on "His name was", a beat, then the hand on his chest on "Robert Goddard"
  const TALK: [number, V3][] = [[S0, [0.32, 0.22, 0.15]], [S0 + 8, [0.4, 0.52, 0.42]], [wf(21) - 3, [0.5, 0.6, 0.36]], [wf(21) + 3, [0.46, 0.5, 0.4]], [wf(22) - 2, [0.1, 0.84, 0.36]], [C1 - 4, [0.06, 0.86, 0.36]], [C1 + 4, [0.32, 0.4, 0.3]]];
  const FINGER_UP: V3 = [0.7, 1.02, 0.26];
  // cameras (solved offline: face whole, above the caption band, inside 0..0.85; Goddard ≥ 1/3 of the frame height; on "Moon." the Moon in the middle)
  const A0: Cam = { pos: [-0.8, 1.5, -1.0], target: [-1.482, 0.893, -3.858], fov: 52 }, A1: Cam = { pos: [-1.0, 1.5, -1.5], target: [-1.73, 0.882, -4.344], fov: 50 };
  const B0: Cam = { pos: [-1.25, 1.45, -1.75], target: [-2.109, 0.87, -4.565], fov: 44 }, B1: Cam = { pos: [-1.3, 1.45, -1.95], target: [-2.171, 0.871, -4.762], fov: 43 };
  const K0: Cam = { pos: [-1.6, 1.65, -0.9], target: [-1.505, 0.865, -3.794], fov: 54 }, K2: Cam = { pos: [0.6, 1.7, -1.1], target: [1.036, 0.907, -3.96], fov: 58 };
  const K3: Cam = { pos: [0.62, 1.69, -1.3], target: [1.067, 0.932, -4.168], fov: 57 };
  const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));

  return {
    frame: (f: number) => {
      dust.update(f);
      let cam: Cam; const keep: Keep[] = [];
      const w = f < C2 ? shuffle(f) : stride(f), hips: V3 = w.hips;
      if (f < C1) cam = move(f, S0 - 4, C1 + 4, A0, A1, (x) => 0.35 * x + 0.65 * easeInOut(x));
      else if (f < C2) cam = move(f, C1, C2 + 4, B0, B1, easeOut);
      else {
        // locked to his walk (progress along the board), so he never slips out of the frame; ends with the Moon in the middle on "Moon."
        const q = Math.max(0, Math.min(1, (hips[0] * D_SCALE - X0) / 2.45)), e = Math.min(1, 0.88 * q + 0.12 * sm((f - C2) / (MOONW + 3 - C2)));
        cam = f <= MOONW + 3 ? move(e, 0, 1, K0, K2, (x) => x) : move(f, MOONW + 3, S1 + 4, K2, K3, (x) => x);
        if (f >= ARRIVE) keep.push({ name: "Moon", must: true, p: MOON }, { name: "MOON label", must: true, p: onBoard(1730, 470) });
      }
      const camP = new THREE.Vector3(...cam.pos);
      // ---- body: where he stands, how he turns ----
      const g0 = f < C2 ? 0 : 1.1 * sm((f - C2) / 7) - 0.75 * sm((f - ARRIVE) / 12);
      const az = Math.atan2(camP.x - hips[0] * D_SCALE, camP.z - hips[2] * D_SCALE);
      const g = f < C2 ? g0 + 0.5 * wrap(az - g0) : g0;   // 3a/3b: half towards the camera (as faceCam); 3c: turned to the board, then back to us
      const face = f < wf(22) - 2 ? F.godSerious : f < C1 ? F.godDetermined : F.godExcited;
      const bob = f >= C1 && f < C2 ? 0.03 * Math.sin((f - C1) / 3.2) : 0;
      const pose: Pose3 = { hips, turn: g, lean: f >= C1 && f < C2 ? [0, 0.06] : undefined, footR: w.footR, footL: w.footL,
        kneePoleR: [Math.sin(g) - 0.3 * Math.cos(g), 0, Math.cos(g) + 0.3 * Math.sin(g)], kneePoleL: [Math.sin(g) + 0.3 * Math.cos(g), 0, Math.cos(g) - 0.3 * Math.sin(g)],
        handR: [0, 0, 0], handL: [0, 0, 0],
        head: { turn: az, tilt: 0.04 * Math.sin(f / 23) + (f >= wf(22) - 2 && f < C1 ? -0.05 : 0), dy: bob + (f >= wf(22) && f < wf(22) + 8 ? -0.03 * Math.sin(((f - wf(22)) / 8) * Math.PI) : 0) },
        face: { ...face, blink: blinkAt(f, [S0 + 12, wf(21) + 2, C1 + 30, C2 + 3, wf(33), MOONW + 18]) } };   // blinks placed away from the key words
      // right hand: talking (3a), finger up (3b), arm swing on the walk / relaxed (3c)
      const L = (v: V3): V3 => local(hips, g, v[0], v[1], v[2]);
      if (f < C1) pose.handR = L(track(f, TALK));
      else if (f < C2) { const up = sm((f - C1 - 2) / 9); pose.handR = L(lerpV([0.32, 0.4, 0.3], [FINGER_UP[0], FINGER_UP[1] + 0.03 * Math.sin((f - C1) / 2.6) * up, FINGER_UP[2]], up)); pose.elbowPoleR = local([0, 0, 0], g, 1, -1, 0.2); }
      else pose.handR = L([0.32, 0.22, 0.16 - 0.28 * w.forwardR]);
      // left hand + pointer: resting (down and forward), then on the board in 3c. The hand target is chosen so the stick (fixed length) ends on the tip point
      const toCam = camP.clone().sub(new THREE.Vector3(hips[0] * D_SCALE, 1.3, hips[2] * D_SCALE)).normalize();
      const restHand = L([-0.3, 0.22, 0.18]), restDir = new THREE.Vector3(...local([0, 0, 0], g, -0.45, -0.62, 0.6)).normalize();
      pose.handL = restHand;
      let dir = restDir.clone();
      if (f >= C2) {
        const J = solvePose(pose, toCam), S = J.shoulderL.clone().multiplyScalar(D_SCALE), T = new THREE.Vector3(...tipAt(Math.max(f, T_UP)));
        const uh = new THREE.Vector3(T.x - S.x, 0, T.z - S.z).normalize(), k = sm((f - ARRIVE) / 12);
        const H0 = S.clone().addScaledVector(uh, 0.28 - 0.16 * k).add(new THREE.Vector3(0, -0.1 - 0.1 * k, 0));
        const H = T.clone().add(H0.clone().sub(T).setLength(LS)), bd = T.clone().sub(H).normalize(), up = sm((f - C2) / (T_UP - C2));
        pose.handL = lerpV(restHand, [H.x / D_SCALE, H.y / D_SCALE, H.z / D_SCALE], up); dir = restDir.clone().lerp(bd, up).normalize();
        pose.elbowPoleL = local([0, 0, 0], g, -1, -0.6, -0.2);
      }
      const J = solvePose(pose, toCam), hand = J.handL.clone().multiplyScalar(D_SCALE);
      if (f >= T_UP) dir = new THREE.Vector3(...tipAt(f)).sub(hand).normalize();   // aim exactly at the route point from the hand the IK really reached
      pointer.position.copy(hand).addScaledVector(dir, -BUTT); pointer.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
      // the raised finger, from the solved right hand
      finger.visible = f >= C1 + 4 && f < C2;
      if (finger.visible) { const hr = J.handR.clone().multiplyScalar(D_SCALE), fd = new THREE.Vector3(...local([0, 0, 0], g, 0.15, 1, 0.1)).normalize();
        finger.position.copy(hr).addScaledVector(fd, 0.07); finger.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), fd); }
      if (f >= ARRIVE) keep.push({ name: "pointer tip", must: true, p: [hand.x + dir.x * LS, hand.y + dir.y * LS, hand.z + dir.z * LS] });
      const cast: Actor[] = [{ m: GOD, pose, faceCam: false, over: f >= C1 ? { sparkle: 1 } : undefined }];
      return { hero: { i: 0, minH: 0.34 }, keep, cam, cast, light: K.dir, chars, shadow: "#3A2A26", shadowStrength: 0.42, site: { color: "#FFF6E8", ambient: "#F4F0FA" } };
    },
  };
};
const lerpV = (a: V3, b: V3, t: number): V3 => { const u = Math.max(0, Math.min(1, t)); return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]; };
void sizeOf; void EARTH; void stance; void easeOut;
