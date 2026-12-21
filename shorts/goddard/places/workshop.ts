// SCENE 7 · GODDARD'S WORKSHOP, 1925: "So Goddard stopped talking... and started building."
// A cluttered brick workshop: a long workbench with a vice and a drill press, tools on a pegboard, shelves of tins and boxes, a tool
// chest, a blowtorch, gas cylinders, barrels, blueprints of the rocket pinned on the wall, a daylight window, caged lamps, and the
// 1926 rocket itself standing in its frame. 7a "So Goddard stopped talking...": he folds the "MOON MAN" paper and drops it in the bin,
// serious and determined (push-in) · 7b "and started": a close insert of his hand with a wrench on the rocket, sparks flying ·
// 7c "building.": a slow pan across the workshop to Goddard working on the rocket, sparks, determined.
import * as THREE from "three";
import { model, pbr, hdr, place } from "../lib/assets";
import { D_SCALE, keyLight, setEnv, move, easeInOut, easeOut, type Place, type Cam, type Actor } from "../lib/stage";
import { canvasTex, pageMat, signMesh } from "../lib/paper";
import { daylightWindow, lightShaft, mesh, motes, rbox, room, std, rand } from "../lib/set";
import { F, goddard, stance } from "../lib/chars";
import { local, type V3 } from "../../../kit/character/skeleton";
import { blinkAt } from "../../../kit/character/motion";
import { faceShot, headOf, jointOf } from "../lib/shot";
import { launchFrame, rocket1926, sparks } from "../lib/rocket";
import { SCENES, wf } from "../timing";

const [S0, S1] = SCENES.workshop;
const toD = (x: number) => x / D_SCALE;
const W = 9, Dp = 8, H = 3.6;

/** a blueprint sheet: blue paper, white lines of the 1926 rocket, notes in English */
const blueprint = (seed: number) => { const c = document.createElement("canvas"); c.width = 768; c.height = 1024; const x = c.getContext("2d")!;
  x.fillStyle = "#1F4E8C"; x.fillRect(0, 0, 768, 1024); x.strokeStyle = "rgba(255,255,255,0.12)"; x.lineWidth = 1; for (let i = 0; i < 768; i += 32) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 1024); x.stroke(); } for (let i = 0; i < 1024; i += 32) { x.beginPath(); x.moveTo(0, i); x.lineTo(768, i); x.stroke(); }
  x.strokeStyle = "#F2F6FF"; x.lineWidth = 4; x.fillStyle = "#F2F6FF";
  if (seed === 1) { x.strokeRect(330, 120, 60, 60); x.beginPath(); x.moveTo(340, 180); x.lineTo(320, 250); x.lineTo(400, 250); x.lineTo(380, 180); x.stroke();
    for (const s of [-1, 1]) { x.beginPath(); x.moveTo(360 + s * 50, 150); x.lineTo(360 + s * 50, 720); x.stroke(); }
    x.strokeRect(330, 720, 60, 110); x.strokeRect(332, 840, 56, 140); x.beginPath(); x.moveTo(300, 720); x.lineTo(360, 640); x.lineTo(420, 720); x.closePath(); x.stroke();
    x.font = "28px OldStd"; x.fillText("MOTOR", 420, 160); x.fillText("NOZZLE", 420, 250); x.fillText("OXYGEN", 420, 790); x.fillText("GASOLINE", 420, 920); x.fillText("FEED PIPES", 470, 480);
    x.font = "bold 40px Playfair"; x.fillText("LIQUID-FUEL ROCKET", 150, 70); x.font = "26px OldStd"; x.fillText("R. H. GODDARD · 1925 · SHEET 3", 200, 1000); }
  else { x.beginPath(); x.arc(384, 400, 200, 0, Math.PI * 2); x.stroke(); for (let i = 0; i < 6; i++) { x.beginPath(); x.moveTo(384, 400); x.lineTo(384 + 200 * Math.cos(i), 400 + 200 * Math.sin(i)); x.stroke(); }
    x.font = "bold 40px Playfair"; x.fillText("COMBUSTION CHAMBER", 120, 80); x.font = "28px OldStd"; x.fillText("v = c · ln(m0 / m1)", 200, 720); x.fillText("thrust ≈ 9 lb", 220, 780); x.fillText("burn: 20 s", 240, 840); }
  return c; };

export const buildWorkshop = async (scene: THREE.Scene, gl: THREE.WebGLRenderer): Promise<Place> => {
  const root = new THREE.Group(); scene.add(root); scene.background = new THREE.Color("#1E1A18");
  const [floor, wall, ceil, env] = await Promise.all([pbr("brown_planks_05", { rep: 2.2, w: W, h: Dp }), pbr("brick_wall_02", { rep: 2.4, w: W, h: H, tint: "#E8D8C8" }), pbr("wood_planks", { rep: 3, w: W, h: Dp, tint: "#C8B8A0" }), hdr("carpentry_shop_02_1k")]);
  setEnv(scene, gl, env, { intensity: 0.7 });
  root.add(room({ w: W, d: Dp, h: H, floor, wall, ceil }));
  for (const x of [-3, -1, 1, 3]) mesh(rbox(0.2, 0.25, Dp, 0.02), std("#4A3222", 0.6), [x, H - 0.13, 0], root);   // ceiling beams

  // light: daylight from the back window, warm caged lamps, a cool fill
  const K = keyLight(scene, { dir: [-0.4, 0.7, -0.6], color: "#FFE4BC", intensity: 2.6, size: 7 }); K.aim([0, 0.9, -2]);
  scene.add(new THREE.HemisphereLight("#DCE6F6", "#7A5A40", 1.0)); gl.toneMappingExposure = 1.15;
  const win = daylightWindow(2.0, 1.6, { panes: [3, 2], glow: 1.9, frame: "#3B2A1E" }); win.position.set(-2.2, 2.1, -Dp / 2 + 0.02); root.add(win);
  const shaft = lightShaft(2.0, 1.6, 3.0, "#FFE4B0", 0.07); shaft.position.set(-2.2, 2.4, -Dp / 2 + 0.4); shaft.rotation.x = 0.9; root.add(shaft);
  for (const [x, z] of [[-1.2, -2.2], [1.4, -2.2], [0.2, 0.6]]) { const m = await model("caged_hanging_light"); place(root, m, [x, H - 0.4, z], 0, 0.6); m.traverse((o) => { o.userData.noClear = true; o.castShadow = false; });
    mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.4, 6), std("#222", 0.6), [x, H - 0.2, z], root).castShadow = false;
    const L = new THREE.PointLight("#FFC57E", 3.5, 6, 1.6); L.position.set(x, H - 0.7, z); root.add(L); }

  // ---------------- back wall: workbench, pegboard, blueprints, shelves ----------------
  const BZ = -Dp / 2 + 0.45, BH = 0.9, wood = std("#6A4428", 0.5), dark = std("#3A2818", 0.6);
  mesh(rbox(3.6, 0.07, 0.8, 0.02), wood, [0.6, BH, BZ], root); for (const x of [-1.1, 2.3]) for (const z of [-0.3, 0.3]) mesh(rbox(0.08, BH, 0.08, 0.02), dark, [x, BH / 2, BZ + z], root);
  mesh(rbox(3.5, 0.04, 0.7, 0.02), dark, [0.6, 0.22, BZ], root);
  const peg = mesh(rbox(2.4, 1.1, 0.03, 0.01), std("#B8925E", 0.9), [0.9, 1.75, -Dp / 2 + 0.03], root); void peg;
  for (let i = 0; i < 60; i++) mesh(new THREE.CircleGeometry(0.008, 6), std("#5A4028", 0.9), [-0.25 + (i % 12) * 0.2, 1.3 + Math.floor(i / 12) * 0.2, -Dp / 2 + 0.05], root);
  for (const [id, x, y, rz] of [["pipe_wrench", 0.1, 1.85, 1.57], ["adjustable_wrench", 0.5, 1.8, 1.57], ["pliers", 0.85, 1.85, 1.57], ["handsaw_wood", 1.4, 1.75, 0], ["wooden_hammer_01", 1.95, 1.8, 1.57]] as [string, number, number, number][]) {
    const m = await model(id); m.rotation.set(Math.PI / 2, 0, rz); m.position.set(x, y, -Dp / 2 + 0.08); root.add(m); m.traverse((o) => (o.userData.noClear = true)); }
  for (const [x, y, s] of [[-0.85, 1.85, 1], [2.75, 1.75, 2]] as const) { const bp = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.93), new THREE.MeshStandardMaterial({ map: canvasTex(blueprint(s)), roughness: 0.85 })); bp.position.set(x, y, -Dp / 2 + 0.04); bp.rotation.z = (rand(s) - 0.5) * 0.06; root.add(bp);
    for (const c of [[-0.32, 0.43], [0.32, 0.43]]) mesh(new THREE.SphereGeometry(0.012, 8, 6), std("#C83A2A", 0.4), [x + c[0], y + c[1], -Dp / 2 + 0.06], root); }
  const sig = signMesh("CLARK UNIVERSITY · PHYSICS SHOP", 1.9, 0.26, { bg: "#2A2420", fg: "#EAD9B0", font: "Playfair" }, 0.3); sig.position.set(0.9, 2.65, -Dp / 2 + 0.03); root.add(sig);
  const vice = await model("bench_vice_01"); place(root, vice, [-0.8, BH + 0.035, BZ + 0.2], 0);
  const drill = await model("drill_press_01"); place(root, drill, [2.0, BH + 0.035, BZ - 0.05], -0.2);
  const torch = await model("brass_blowtorch"); place(root, torch, [0.9, BH + 0.035, BZ + 0.15], 0.8);
  const oil = await model("oil_tin"); place(root, oil, [1.3, BH + 0.035, BZ + 0.2], 0.3);
  const box = await model("metal_toolbox"); place(root, box, [0.2, BH + 0.035, BZ - 0.05], 0.1);
  const lamp = await model("vintage_oil_lamp"); place(root, lamp, [-0.3, BH + 0.035, BZ - 0.1], 0);
  // side walls: shelves, tool chest, cylinders, barrels, ladder, crates
  const sh1 = await model("steel_frame_shelves_01"); place(root, sh1, [-W / 2 + 0.4, 0, -1.6], Math.PI / 2);
  const sh2 = await model("steel_frame_shelves_02"); place(root, sh2, [W / 2 - 0.4, 0, -1.0], -Math.PI / 2);
  for (const [id, x, z, yaw] of [["metal_tool_chest", 3.3, -3.4, -0.3], ["propane_tank", -2.7, -3.5, 0], ["metal_jerrycan", -2.35, -3.55, 0.4], ["wooden_barrels_01", -3.7, -3.2, 0.2], ["wooden_ladder", 3.9, -2.6, -0.6], ["wooden_crate_02", -3.6, 0.2, 0.3], ["cardboard_box_01", 3.6, 0.6, 0.6], ["tool_cart", 2.4, -1.3, -0.8], ["wooden_bucket_01", -1.9, -3.4, 0]] as [string, number, number, number][]) {
    const m = await model(id); place(root, m, [x, 0, z], yaw); }
  // scraps: metal offcuts and shavings on the floor and the bench
  for (let i = 0; i < 26; i++) mesh(new THREE.BoxGeometry(0.03 + rand(i) * 0.08, 0.004, 0.01 + rand(i * 2) * 0.03), std(i % 3 ? "#A8ACB2" : "#C99A3E", 0.35, 0.8), [-1 + rand(i * 3) * 3.4, 0.003 + i * 0.0002, -3.2 + rand(i * 5) * 1.8], root, [0, rand(i * 7) * 3, 0]);
  const bin = await model("metal_trash_can"); place(root, bin, [-1.45, 0, -2.6], 0);
  const dust = motes(120, [6, 2.5, 5], [0, 1.6, -1], 4); root.add(dust.pts);

  // ---------------- the rocket in its frame (centre stage) ----------------
  const RK: V3 = [0.55, 0, -2.35];
  const fr = launchFrame(); fr.position.set(...RK); root.add(fr);
  const rk = rocket1926(); rk.position.set(RK[0], 0.12, RK[2]); root.add(rk);
  const sp = sparks(80); root.add(sp.g);
  // the paper he drops: "MOON MAN"
  const paper = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.56), pageMat({ headline: ["\u201CMOON MAN\u201D", "STILL DREAMS"], photo: "moon", seed: 21, date: "NEW YORK, WEDNESDAY, JANUARY 14, 1920" }));
  { const back = new THREE.Mesh(new THREE.PlaneGeometry(0.43, 0.59), new THREE.MeshBasicMaterial({ color: "#1A1214", side: THREE.DoubleSide })); back.position.z = -0.004; back.userData.noClear = true; paper.add(back); }
  paper.userData.noClear = true; paper.userData.paper = true; paper.name = "held paper"; root.add(paper);
  const wrench = await model("adjustable_wrench"); wrench.scale.setScalar(0.6); root.add(wrench); wrench.traverse((o) => { o.userData.noClear = true; o.castShadow = false; });

  // ---------------- Goddard ----------------
  const chars = new THREE.Group(); chars.scale.setScalar(D_SCALE); root.add(chars);
  const G = goddard(0), GP: [number, number] = [-0.25, -1.95];
  const C1 = wf(70) - 3, C2 = wf(71) + 2;          // "and" · "building."
  const DROP = wf(68) + 2;                          // "stopped": the paper drops

  return {
    frame: (f: number) => {
      dust.update(f);
      // 7a: holding the paper, then it drops into the bin; 7b/7c: working on the rocket with a wrench (right hand), left hand steadying it
      const working = f >= C1, turn = working ? 0.75 : 0.25, hips: V3 = [toD(GP[0]), 1.21, toD(GP[1])], L = (r: number, u: number, fw: number) => local(hips, turn, r, u, fw);
      const nozzle = new THREE.Vector3(RK[0], 0.12 + 2.38, RK[2]), tank = new THREE.Vector3(RK[0], 0.12 + 1.0, RK[2]);
      const wob = 0.03 * Math.sin(f / 2.2);
      const handR: V3 = working ? [toD(tank.x - 0.16), toD(tank.y + 0.1 + wob), toD(tank.z + 0.12)] : f < DROP ? L(0.36, 0.5, 0.85) : L(0.32, 0.25, 0.1);
      const handL: V3 = working ? [toD(tank.x - 0.14), toD(tank.y - 0.18), toD(tank.z + 0.16)] : f < DROP ? L(-0.36, 0.5, 0.85) : L(-0.32, 0.25, 0.1);
      const face = working ? F.godDetermined : F.godSerious;
      const pose = stance({ at: [hips[0], hips[2]], turn, weight: 1, open: 0.1, handR: [0, 0, 0], handL: [0, 0, 0], handRAt: handR, handLAt: handL, face: { ...face, blink: blinkAt(f, [S0 + 8, DROP + 10, C2 + 4]) }, head: { turn, tilt: working ? -0.06 : 0 } });
      const gHead = headOf(pose);
      // ---- cameras ----
      let cam: Cam;
      if (f < C1) cam = move(f, S0, C1, faceShot(gHead, { az: 0.05, el: 0.1, ry: 0.12, fx: 0.48, fy: 0.3, fov: 44 }), faceShot(gHead, { az: -0.15, el: 0.06, ry: 0.165, fx: 0.48, fy: 0.3, fov: 44 }), (x) => 0.4 * x + 0.6 * easeInOut(x));
      else if (f < C2) { const p = new THREE.Vector3(tank.x - 0.1, tank.y + 0.05, tank.z + 0.12);   // 7b: the insert on the hands, the wrench and the sparks
        cam = move(f, C1, C2, { pos: [RK[0] + 0.25, 0.95, RK[2] + 1.75], target: [RK[0] - 0.05, 1.05, RK[2]], fov: 46 }, { pos: [RK[0] + 0.15, 1.6, RK[2] + 1.6], target: [RK[0], 2.15, RK[2]], fov: 46 }, easeInOut); void p; }   // tilt up the real 1926 rocket: tanks, hands and sparks → pipe frame → motor
      else cam = move(f, C2, S1, faceShot(gHead, { az: -0.55, el: 0.14, ry: 0.085, fx: 0.32, fy: 0.3, fov: 50 }), faceShot(gHead, { az: -0.3, el: 0.12, ry: 0.1, fx: 0.32, fy: 0.3, fov: 50 }), (x) => 0.5 * x + 0.5 * easeInOut(x));
      // ---- props driven by the solved hands ----
      const hr = jointOf(pose, "handR", cam.pos), hl = jointOf(pose, "handL", cam.pos);
      if (f < DROP) { paper.visible = true; const m = new THREE.Vector3((hr[0] + hl[0]) / 2, (hr[1] + hl[1]) / 2 + 0.1, (hr[2] + hl[2]) / 2), toC = new THREE.Vector3(cam.pos[0] - m.x, 0, cam.pos[2] - m.z).normalize();
        paper.position.copy(m.addScaledVector(toC, 0.04)); paper.lookAt(cam.pos[0], paper.position.y, cam.pos[2]); }
      else { const t = Math.min(1, (f - DROP) / 9), bx = -1.45, bz = -2.6; paper.position.set(hr[0] + (bx - hr[0]) * t, hr[1] + (0.75 - hr[1]) * t - 0.2 * Math.sin(t * Math.PI) * 0, hr[2] + (bz - hr[2]) * t); paper.rotation.set(-0.5 - t * 1.0, 0.4, t * 2); paper.visible = t < 1; }
      wrench.visible = working; if (working) { wrench.position.set(hr[0] + 0.06, hr[1], hr[2] + 0.02); wrench.rotation.set(0.2, 0.4, -0.9 + 0.25 * Math.sin(f / 2.2)); }
      sp.g.position.set(hr[0] + 0.12, hr[1] + 0.02, hr[2] + 0.02); sp.update(f, working ? 1 : 0, new THREE.Vector3(-0.6, 0.5, 0.7));
      const cast: Actor[] = [{ m: G, pose }];
      return { hero: f < C1 || f >= C2 ? { i: 0, minH: f < C1 ? 0.34 : 0.3 } : undefined, cam, cast, light: K.dir, chars, shadow: "#3A2A26", shadowStrength: 0.42, site: { color: "#FFF2E0", ambient: "#F2F0F8" } };
    },
  };
};
