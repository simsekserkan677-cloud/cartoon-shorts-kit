// SCENE 1 · THE PRESS ROOM, 1920: a big rotary press with turning cylinders and gears, a web of printed paper racing through it,
// folded papers sliding out onto a growing stack; brick hall with tall daylight windows, light shafts and dust; a pressman with a
// paper hat pulls a fresh copy and holds it up; the camera races along the press and then zooms hard into the headline.
import * as THREE from "three";
import { model, pbr, hdr, place } from "../lib/assets";
import { D_SCALE, keyLight, setEnv, move, orbit, easeInOut, easeOut, lerp, type Place, type Cam } from "../lib/stage";
import { canvasTex, newspaper, pageMat, printedWeb, signMesh, sign } from "../lib/paper";
import { daylightWindow, gearGeo, lightShaft, mesh, motes, paperStack, rand, rbox, room, std } from "../lib/set";
import { F, stance, type Member } from "../lib/chars";
import { local, type V3 } from "../../../kit/character/skeleton";
import { ramp, mix, mix3 } from "../../../kit/character/motion";
import { SCENES } from "../timing";

const [S0, S1] = SCENES.press;
const CUT = 36;                       // inside the place: the race along the press, then the headline zoom
export const HEADLINE = { masthead: "The Times", date: "NEW YORK, TUESDAY, JANUARY 13, 1920", headline: ["MOON ROCKET?", "NONSENSE!"], sub: "Professor \"seems to lack the knowledge ladled out daily in high schools\"", photo: "rocket" as const, seed: 11 };

const PRESSMAN: Member = {
  style: { stripeA: "#fff", stripeB: "#fff", bandana: "#fff", dots: "#fff", skin: "#FFFFFF", skinShade: [0.9, 0.88, 0.95], hat: null, width: 1.36, clothes: [{ t: "plain", color: "#888" }] },
  extras: { hat: { t: "cap", color: "#6B5E50" } },
  outfit: { coat: "#3E6E9E", shirt: "#EDE6D6", trousers: "#3A3530", belt: "#2A1D16", buckle: "#E0B84A", apron: "#7A5A40", collarOnly: true },
};

export const buildPress = async (scene: THREE.Scene, gl: THREE.WebGLRenderer): Promise<Place> => {
  const root = new THREE.Group(); scene.add(root);
  scene.background = new THREE.Color("#2a2522");
  const [floor, brick, plaster, env] = await Promise.all([
    pbr("concrete_floor_worn_001", { rep: 3, w: 26, h: 26 }), pbr("brick_wall_02", { rep: 2.5, w: 26, h: 9 }), pbr("plastered_wall_04", { rep: 3, w: 26, h: 9, tint: "#d9d2c4" }), hdr("aircraft_workshop_01_1k")]);
  setEnv(scene, gl, env, { intensity: 0.55 });
  root.add(room({ w: 26, d: 26, h: 9, floor, wall: brick, ceil: plaster }));
  scene.fog = new THREE.Fog("#cbb89c", 14, 40);

  // ---------------- light: daylight through the tall left windows, warm hanging lamps ----------------
  const K = keyLight(scene, { dir: [-0.45, 0.7, 0.62], color: "#FFE6BC", intensity: 3.6, size: 7 }); K.aim([1.2, 0.8, 0.8]);
  scene.add(new THREE.HemisphereLight("#D6E7FF", "#8A6E52", 1.0)); gl.toneMappingExposure = 1.18;
  for (const [x, z] of [[-6, -3], [-6, 3], [-6, 9]] as const) {
    const w = daylightWindow(2.4, 4.6, { panes: [3, 5], glow: 1.6, frame: "#2F3A40" }); w.position.set(-12.98, 4.2, z * 0.6); w.rotation.y = Math.PI / 2; root.add(w);
    const s = lightShaft(2.4, 4.6, 12, "#FFE7B5", 0.1); s.position.set(-12.6, 6.4, z * 0.6); s.rotation.z = -0.95; root.add(s); void x;
  }
  for (const z of [-6.5, 0, 6.5]) { const w = daylightWindow(3.2, 4.4, { panes: [4, 5], glow: 1.4 }); w.position.set(z, 4.3, -12.98); root.add(w); }
  const lamps: [number, number, number][] = [[-1.2, 4.2, -0.6], [1.6, 4.2, -0.6], [4.6, 4.0, -2.5], [-4.6, 4.0, -2.5]];
  for (const p of lamps) {
    const L = new THREE.PointLight("#FFC27A", 6, 7, 1.6); L.position.set(p[0], p[1] - 0.35, p[2]); root.add(L);
    const m = await model("hanging_industrial_lamp"); place(root, m, [p[0], p[1] - 0.6, p[2]]); m.scale.setScalar(1.0);
    mesh(new THREE.CylinderGeometry(0.006, 0.006, 9 - p[1], 6), std("#222", 0.6), [p[0], (9 + p[1]) / 2, p[2]], root);
  }
  // ceiling beams and a crane rail
  for (let i = -3; i <= 3; i++) mesh(new THREE.BoxGeometry(26, 0.45, 0.25), std("#4A4F57", 0.5, 0.4), [0, 8.6, i * 3.5], root);

  // ---------------- the press (hero): x from -2.4 to 2.4, cylinders along z ----------------
  const P = new THREE.Group(); P.position.set(0, 0, -0.6); root.add(P);
  const green = std("#2F5A4A", 0.45, 0.35), dark = std("#23262B", 0.5, 0.5), steel = std("#E3E6EA", 0.3, 0.85), brass = std("#C99A3E", 0.3, 0.9), ink = std("#111214", 0.15, 0.2);
  // open cast-iron side frames: rails, posts and arches (the cylinders and the paper show through)
  for (const z of [-0.85, 0.85]) {
    const sz = Math.sign(z);
    mesh(rbox(5.0, 0.2, 0.16, 0.05), green, [0, 2.32, z], P);
    mesh(rbox(5.2, 0.26, 0.2, 0.05), green, [0, 0.22, z], P);
    for (const x of [-2.4, -0.7, 1.0, 2.4]) mesh(rbox(0.2, 2.2, 0.16, 0.05), green, [x, 1.25, z], P);
    for (const [x0, x1] of [[-2.4, -0.7], [-0.7, 1.0], [1.0, 2.4]] as const) {   // an arch in each bay
      const cx = (x0 + x1) / 2, r = (x1 - x0) / 2 - 0.1, arc = new THREE.Mesh(new THREE.TorusGeometry(r, 0.07, 10, 32, Math.PI), green); arc.position.set(cx, 1.0, z); arc.castShadow = true; P.add(arc);
    }
    mesh(rbox(5.0, 0.12, 0.17, 0.04), green, [0, 1.0, z], P);
    mesh(new THREE.BoxGeometry(4.9, 0.022, 0.01), std("#E9DDB8", 0.5), [0, 2.22, z + sz * 0.085], P);
    for (let i = 0; i < 11; i++) mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.05, 10), brass, [-2.35 + i * 0.47, 2.32, z + sz * 0.09], P, [Math.PI / 2, 0, 0]);
    mesh(rbox(5.4, 0.1, 0.5, 0.03), dark, [0, 0.05, z], P);
  }
  // a catwalk with a railing along the back of the press, an ink fountain trough on top
  mesh(rbox(5.0, 0.06, 0.6, 0.02), std("#5A5F66", 0.4, 0.7), [0, 2.55, -1.35], P);
  for (let i = 0; i < 6; i++) mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.0, 8), std("#2B2F35", 0.4, 0.6), [-2.4 + i * 0.96, 3.05, -1.6], P);
  mesh(new THREE.CylinderGeometry(0.03, 0.03, 4.9, 8), std("#2B2F35", 0.4, 0.6), [0, 3.55, -1.6], P, [0, 0, Math.PI / 2]);
  for (const x of [-1.05, 0.95]) { mesh(rbox(0.5, 0.25, 1.6, 0.03), dark, [x, 2.2, 0], P); mesh(new THREE.BoxGeometry(0.42, 0.02, 1.5), std("#0C0C10", 0.1, 0.2), [x, 2.33, 0], P); }
  // a cream pinstripe and a nameplate on the front frame
  mesh(new THREE.BoxGeometry(4.7, 0.025, 0.01), std("#E9DDB8", 0.5), [0, 2.15, 0.93], P);
  const np = signMesh("SEXTUPLE PRESS  No. 3", 1.3, 0.22, { bg: "#B98A35", fg: "#2A1E10", font: "Playfair", border: "#5A3E18" }, 0.25); np.position.set(-1.2, 1.95, 0.935); P.add(np);
  const cyl: { m: THREE.Object3D; speed: number }[] = [];
  const cylAt: [number, number, number, THREE.Material][] = [[-1.7, 1.75, 0.3, steel], [-1.05, 1.75, 0.3, ink], [-0.4, 1.75, 0.32, steel], [0.3, 1.2, 0.34, steel], [0.95, 1.2, 0.3, ink], [1.6, 1.75, 0.3, steel], [-1.4, 0.8, 0.26, steel], [-0.4, 0.8, 0.26, ink], [0.6, 0.65, 0.22, steel], [1.7, 0.8, 0.28, steel]];
  for (const [x, y, r, m] of cylAt) { const c = mesh(new THREE.CylinderGeometry(r, r, 1.62, 40), m, [x, y, 0], P, [Math.PI / 2, 0, 0]); cyl.push({ m: c, speed: 0.36 / r }); }
  // gears on the front, meshing (speed ratio by tooth count)
  const gears: { m: THREE.Object3D; w: number }[] = [];
  const gearAt: [number, number, number, number][] = [[-1.7, 1.75, 0.42, 30], [-1.05, 1.75, 0.22, 16], [-0.4, 1.75, 0.42, 30], [0.3, 1.2, 0.36, 26], [1.6, 1.75, 0.42, 30], [1.7, 0.8, 0.3, 22]];
  gearAt.forEach(([x, y, r, n], i) => { const g = mesh(gearGeo(r, n, 0.07), i % 2 ? brass : dark, [x, y, 1.0], P); gears.push({ m: g, w: (i % 2 ? -1 : 1) * (0.9 / n) * 30 }); mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.2, 16), brass, [x, y, 1.02], P, [Math.PI / 2, 0, 0]); });
  // the paper roll feeding the press (left) and the printed web running over the top
  const roll = mesh(new THREE.CylinderGeometry(0.55, 0.55, 1.5, 48), std("#F3EEE2", 0.85), [-3.3, 0.75, 0], P, [Math.PI / 2, 0, 0]);
  mesh(new THREE.CylinderGeometry(0.12, 0.12, 1.56, 20), std("#8A5A33", 0.8), [-3.3, 0.75, 0], P, [Math.PI / 2, 0, 0]);
  mesh(rbox(0.25, 0.9, 1.8, 0.03), dark, [-3.3, 0.45, 0], P);
  const webTex = canvasTex(printedWeb()); webTex.wrapS = webTex.wrapT = THREE.RepeatWrapping; webTex.repeat.set(2, 1);
  const webMat = new THREE.MeshStandardMaterial({ map: webTex, roughness: 0.9, side: THREE.DoubleSide });
  const webPath: [number, number][] = [[-3.3, 1.3], [-2.6, 2.45], [-1.7, 2.47], [-0.4, 2.5], [0.6, 2.47], [1.6, 2.45], [2.5, 1.6], [2.85, 1.05]];
  for (let i = 0; i < webPath.length - 1; i++) {
    const [ax, ay] = webPath[i], [bx, by] = webPath[i + 1], L = Math.hypot(bx - ax, by - ay);
    const geo = new THREE.PlaneGeometry(L, 1.42).rotateX(-Math.PI / 2);
    const s = mesh(geo, webMat, [(ax + bx) / 2, (ay + by) / 2, 0], P, [0, 0, Math.atan2(by - ay, bx - ax)]); s.castShadow = false;
  }
  for (const x of [-2.6, -1.7, -0.4, 0.6, 1.6]) mesh(new THREE.CylinderGeometry(0.09, 0.09, 1.6, 24), steel, [x, 2.37, 0], P, [Math.PI / 2, 0, 0]);
  // delivery: folded papers slide down a chute onto the table and the stack grows
  const sheet = pageMat(HEADLINE), side = std("#E8E0CC", 0.9), table = mesh(rbox(1.5, 0.08, 1.2, 0.02), std("#6E4B2E", 0.6), [3.3, 0.86, 0.2], P);
  for (const [x, z] of [[2.65, -0.3], [3.95, -0.3], [2.65, 0.7], [3.95, 0.7]]) mesh(new THREE.BoxGeometry(0.07, 0.86, 0.07), dark, [x, 0.43, z], P);
  void table;
  const stack = paperStack(22, 0.42, 0.59, sheet, side, 4); stack.position.set(3.4, 0.9, 0.15); P.add(stack);
  const flying: THREE.Mesh[] = [];
  for (let i = 0; i < 4; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.012, 0.59), [side, side, sheet, side, side, side]); m.castShadow = true; P.add(m); flying.push(m); }

  // ---------------- dressing: paper rolls, bundles, crates, barrels, shelves, pipes, signs ----------------
  const rollMat = std("#F1ECE0", 0.85), core = std("#8A5A33", 0.8);
  for (let i = 0; i < 5; i++) { const x = -5.2 + (i % 3) * 1.15, z = 2.6 + Math.floor(i / 3) * 1.2, y = 0.5;
    mesh(new THREE.CylinderGeometry(0.5, 0.5, 1.3, 40), rollMat, [x, y, z], root, [0, 0, Math.PI / 2]); mesh(new THREE.CylinderGeometry(0.1, 0.1, 1.32, 16), core, [x, y, z], root, [0, 0, Math.PI / 2]); }
  mesh(new THREE.CylinderGeometry(0.5, 0.5, 1.3, 40), rollMat, [-4.6, 1.38, 2.6], root, [0, 0.2, Math.PI / 2]);
  const bundleMat = pageMat({ ...HEADLINE, seed: 3 });
  for (let i = 0; i < 6; i++) { const b = paperStack(14, 0.42, 0.59, bundleMat, side, 10 + i); b.position.set(4.6 + (i % 2) * 0.55, 0, -2.2 + Math.floor(i / 2) * 0.7); b.rotation.y = rand(i) * 0.4; root.add(b);
    mesh(new THREE.TorusGeometry(0.23, 0.006, 4, 24), std("#7A5A3A", 0.8), [b.position.x, 0.09, b.position.z], root, [0, b.rotation.y, 0]); }
  place(root, await model("wooden_crate_01"), [5.6, 0, 1.6], 0.3);
  place(root, await model("wooden_crate_02"), [5.4, 0, 2.4], -0.2);
  place(root, await model("Barrel_01"), [-3.4, 0, -2.6], 0.5);
  place(root, await model("Barrel_01"), [-2.7, 0, -3.0], 1.4);
  place(root, await model("steel_frame_shelves_02"), [7.2, 0, -3.6], -0.3); place(root, await model("steel_frame_shelves_02"), [7.8, 0, -2.9], -0.3);
  place(root, await model("industrial_storage_cart"), [5.8, 0, -0.6], -0.6);
  place(root, await model("metal_tool_chest"), [-6.5, 0, -1.5], 1.2);
  place(root, await model("oil_tin" as string).catch(() => new THREE.Group()), [-3.0, 0.0, 1.9], 0.4);
  const pipes = await model("modular_industrial_pipes_01"); place(root, pipes, [0, 0, -12.6]); pipes.scale.setScalar(1.4);
  const clock = await model("wall_clock"); place(root, clock, [3.2, 5.6, -12.9]); clock.scale.setScalar(2.2);
  const s1 = signMesh("PRESS ROOM", 3.2, 0.8, { bg: "#24352E", fg: "#F2D58A", border: "#C9A64A" }, 0.6); s1.position.set(-3.5, 6.1, -12.9); root.add(s1);
  const cal = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.5), new THREE.MeshStandardMaterial({ map: canvasTex((() => { const c = sign("1920", { w: 512, h: 700, bg: "#F4EEDC", fg: "#B3261E", font: "Playfair", size: 210, border: "#2A2320" }); const x = c.getContext("2d")!; x.fillStyle = "#2A2320"; x.font = "56px Oswald"; x.textAlign = "center"; x.fillText("JANUARY", 256, 120); return c; })()), emissive: "#ffffff", emissiveIntensity: 0.35, roughness: 0.8 }));
  (cal.material as THREE.MeshStandardMaterial).emissiveMap = (cal.material as THREE.MeshStandardMaterial).map; cal.position.set(6.4, 2.6, -12.9); root.add(cal);
  const s2 = signMesh("NO SMOKING NEAR THE PAPER", 3.0, 0.42, { bg: "#7A1E1A", fg: "#FBEFD8" }, 0.5); s2.position.set(6.0, 4.0, -12.9); root.add(s2);
  const dust = motes(220, [10, 6, 8], [0, 3, 0], 7); root.add(dust.pts);
  root.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh && m.castShadow === undefined) m.castShadow = true; });

  // ---------------- characters ----------------
  const chars = new THREE.Group(); chars.scale.setScalar(D_SCALE); root.add(chars);
  const MAN_AT: [number, number] = [2.55 / D_SCALE, 1.25 / D_SCALE];
  /** the held paper: a hero copy in his hands; world position follows the hands */
  const held = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.59), new THREE.MeshStandardMaterial({ map: canvasTex(newspaper(HEADLINE)), roughness: 0.9, side: THREE.DoubleSide, emissive: "#ffffff", emissiveIntensity: 0.08 }));
  (held.material as THREE.MeshStandardMaterial).emissiveMap = (held.material as THREE.MeshStandardMaterial).map; held.castShadow = true; root.add(held);
  const back = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.59), std("#E6DFCB", 0.9, 0, { side: THREE.BackSide })); held.add(back);

  // camera of the zoom: computed from the paper's resting place in his hands
  const TURN = Math.atan2(0.9, 2.2);
  const paperAt = (f: number) => {   // world centre of the paper + its facing
    const lift = ramp(f, S0 + 10, S0 + 30), hold = ramp(f, S0 + CUT - 2, S0 + CUT + 8);
    const hips: V3 = [MAN_AT[0], 1.21, MAN_AT[1]];
    const onBelt = local(hips, TURN, 0.1, -0.05, 0.95), chest = local(hips, TURN, 0, 0.5, 0.62), shown = local(hips, TURN, 0, -0.46, 0.64);   // held low by its top edge: the caption sits between face and paper (PLAN §11b.3)
    const p = mix3(mix3(onBelt, chest, lift), shown, hold);
    return { p: [p[0] * D_SCALE, p[1] * D_SCALE, p[2] * D_SCALE] as V3, tilt: mix(-1.35, -0.12, lift) + 0.08 * hold };
  };
  const endPaper = paperAt(S0 + CUT + 12);
  const nrm: V3 = [Math.sin(TURN), 0, Math.cos(TURN)];
  const headlineAt = (d: number, up = 0.155): V3 => [endPaper.p[0] + nrm[0] * d, endPaper.p[1] + up, endPaper.p[2] + nrm[2] * d];

  return {
    frame: (f: number) => {
      const t = (f + 40) / 30;
      cyl.forEach((c) => { c.m.rotation.y = -t * c.speed * 3; });
      gears.forEach((g) => { g.m.rotation.z = t * g.w * 0.35; });
      roll.rotation.y = t * 0.8; webTex.offset.x = -t * 1.6;
      flying.forEach((m, i) => { const u = (((t * 0.9 + i / flying.length) % 1) + 1) % 1; m.position.set(lerp(2.85, 3.38, u), lerp(1.05, 0.92 + 22 * 0.012, u) - 0.15 * Math.sin(Math.PI * u) * 0, lerp(0.0, 0.15, u)); m.rotation.set(0, 0, lerp(-0.7, 0, Math.min(1, u * 1.4))); m.visible = u < 0.97; });
      dust.update(f);
      // the held paper
      const pa = paperAt(f); held.position.set(...pa.p); held.rotation.set(pa.tilt, TURN, 0, "YXZ");
      // pressman: proud of the fresh copy; lifts it from the belt, then holds it up to us
      const lift = ramp(f, S0 + 10, S0 + 30), hold = ramp(f, S0 + CUT - 2, S0 + CUT + 8);
      const c: V3 = [pa.p[0] / D_SCALE, pa.p[1] / D_SCALE, pa.p[2] / D_SCALE], right: V3 = [Math.cos(TURN), 0, -Math.sin(TURN)];
      const w = 0.42 / D_SCALE / 2 - 0.02, gy = c[1] + 0.05 + 0.44 * hold, hr: V3 = [c[0] - right[0] * w, gy, c[2] - right[2] * w], hl: V3 = [c[0] + right[0] * w, gy, c[2] + right[2] * w];
      const face = f < S0 + 14 ? F.reading : { ...F.smug, blink: f > S0 + 50 && f < S0 + 54 ? 1 : 0 };
      const pose = stance({ at: MAN_AT, turn: TURN, weight: 1, open: 0.08, lean: [0.05 * (1 - lift), 0.1 * (1 - lift)], handR: [0.4, 0.4, 0.3], handL: [-0.4, 0.4, 0.3], handRAt: hr, handLAt: hl,
        head: { turn: TURN - 0.15, tilt: 0.06 * Math.sin(f / 9) + 0.05 * hold, dy: -0.04 * (1 - lift) }, face });
      // camera: S1a races along the press (wide angle, low), S1b fast zoom into the headline
      let cam: Cam;
      if (f < S0 + CUT) {
        // the race along the press (the pressman whole in frame from the first frame) lands on him early (f≈24) and then drifts: he stays in the middle, out of the right 15 % (PLAN §11c.10)
        const a: Cam = { pos: [-3.0, 3.0, 4.5], target: [2.0, 0.9, -0.4], fov: 74 }, b: Cam = { pos: [1.4, 2.1, 3.4], target: [2.68, 0.8, 1.32], fov: 62 }, b2: Cam = { pos: [1.75, 2.0, 3.05], target: [2.66, 0.82, 1.3], fov: 60 };
        cam = f < S0 + 22 ? move(f, S0 - 6, S0 + 22, a, b, (x) => 0.3 * x + 0.7 * easeInOut(x)) : move(f, S0 + 22, S0 + CUT + 2, b, b2, (x) => x);
      } else {
        const a: Cam = { pos: orbit([MAN_AT[0] * D_SCALE, 1.1, MAN_AT[1] * D_SCALE], TURN + 0.35, 2.3, 0.25), target: [MAN_AT[0] * D_SCALE, 1.08, MAN_AT[1] * D_SCALE], fov: 62 };
        const b: Cam = { pos: headlineAt(1.85, 0.6), target: headlineAt(0, 0.54), fov: 46 };   // face above, headline above the caption band
        const c2: Cam = { pos: headlineAt(1.7, 0.58), target: headlineAt(0, 0.52), fov: 45 };
        const zoom = (x: number) => easeOut(x);
        cam = f < S0 + CUT + 18 ? move(f, S0 + CUT, S0 + CUT + 18, a, b, (x) => easeInOut(x) * 0.85 + 0.15 * zoom(x)) : move(f, S0 + CUT + 18, S1 + 4, b, c2, (x) => x);
      }
      const keep = [[-0.17, 0.21], [0.17, 0.21], [-0.17, 0.1], [0.17, 0.1]].map(([x, y], i) => ({ name: `headline${i}`, p: [endPaper.p[0] + Math.cos(TURN) * x, endPaper.p[1] + y, endPaper.p[2] - Math.sin(TURN) * x] as V3 }));
      // the held paper (four corners) must stay fully inside the frame once he holds it (must-keep)
      const pc = paperAt(f), hw = 0.21, hh = 0.295, ct = Math.cos(TURN), st = Math.sin(TURN);
      const paperKeep = [[-hw, hh], [hw, hh], [-hw, -hh], [hw, -hh]].map(([x, y], i) => ({ name: `paper${i}`, must: true, p: [pc.p[0] + ct * x, pc.p[1] + y, pc.p[2] - st * x] as V3 }));
      return { keep: [...(f >= S0 + CUT ? keep : []), ...(f >= S0 + 18 && f < S0 + CUT ? paperKeep : [])], cam, cast: [{ m: PRESSMAN, pose }], light: K.dir, chars, shadow: "#3A2A26", shadowStrength: 0.45, site: { color: "#FFF6E8", ambient: "#F4F0FA" } };
    },
  };
};
