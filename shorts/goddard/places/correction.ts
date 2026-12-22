// SCENE 12 · THE NEWSROOM, 17 JULY 1969: "And the very next day, the New York Times printed a tiny correction. A rocket CAN work in a
// vacuum. The Times regrets the error."
// The second most powerful moment (PLAN §13). A 1969 newsroom: tiled floor, fluorescent tubes, steel desks with electric typewriters,
// rotary phones, ashtrays, paper stacks, filing cabinets, a wall clock, a JULY 1969 calendar, a television on a cart showing the launch,
// big windows on the city. Three reporters stand behind a desk over the morning paper.
// 12a "And the very next day,": from the TV still replaying the launch, a pull back and pan to the three of them reading · 12b "the New York
// Times printed a tiny correction.": over the desk onto the front page, a slow zoom down to the small box at the bottom · 12c "A rocket
// CAN work in a vacuum.": the correction itself, close, readable · 12d "The Times regrets the error.": the reporters, ashamed: blushing,
// eyes down, a sweat drop, one tugging at his collar (two angles).
import * as THREE from "three";
import { model, pbr, hdr, place } from "../lib/assets";
import { D_SCALE, keyLight, setEnv, move, easeInOut, easeOut, type Place, type Cam, type Actor } from "../lib/stage";
import { canvasTex, newspaper, pageMat, signMesh } from "../lib/paper";
import { daylightWindow, mesh, paperStack, rbox, room, smoke, std, typewriter, mug, rand } from "../lib/set";
import { F, MODERN, stance } from "../lib/chars";
import { local, type V3 } from "../../../kit/character/skeleton";
import { blinkAt } from "../../../kit/character/motion";
import { faceShot, headOf } from "../lib/shot";
import { SCENES, wf } from "../timing";

const [S0, S1] = SCENES.correction;
const toD = (x: number) => x / D_SCALE;
const W = 10, Dp = 9, H = 3.0, DESK_H = 0.79;
const DESK: V3 = [0, 0, -0.9];     // the desk the three stand behind (2.0 × 0.95 m, top at 0.79)
const PAGE = { headline: ["APOLLO 11 SPEEDS", "TOWARD THE MOON"], sub: "Three astronauts on their way after a perfect launch from Cape Kennedy", photo: "rocket" as const, seed: 69,
  date: "NEW YORK, THURSDAY, JULY 17, 1969", correction: true, modern: true, tint: "#F3F0E8" };   // masthead "THE TIMES", as in the 1920 pages

/** the TV picture: the launch replay */
const tvPicture = () => { const c = document.createElement("canvas"); c.width = 512; c.height = 384; const x = c.getContext("2d")!;
  const g = x.createLinearGradient(0, 0, 0, 384); g.addColorStop(0, "#5E8EC8"); g.addColorStop(1, "#C8DCEE"); x.fillStyle = g; x.fillRect(0, 0, 512, 384);
  x.fillStyle = "#F4F4F0"; x.fillRect(240, 60, 32, 200); x.beginPath(); x.moveTo(240, 60); x.lineTo(256, 20); x.lineTo(272, 60); x.fill(); x.fillStyle = "#1A1A1E"; x.fillRect(240, 120, 32, 10); x.fillRect(240, 200, 32, 14);
  const fl = x.createLinearGradient(0, 260, 0, 340); fl.addColorStop(0, "#FFF6D0"); fl.addColorStop(1, "rgba(255,120,30,0)"); x.fillStyle = fl; x.beginPath(); x.moveTo(236, 260); x.lineTo(276, 260); x.lineTo(256, 345); x.fill();
  x.fillStyle = "rgba(245,242,236,0.95)"; for (let i = 0; i < 14; i++) { x.beginPath(); x.arc(140 + i * 18 + (rand(i) - 0.5) * 20, 330 + rand(i * 3) * 30, 30 + rand(i * 5) * 25, 0, Math.PI * 2); x.fill(); }
  x.fillStyle = "#B23A2E"; x.fillRect(16, 16, 96, 34); x.fillStyle = "#FFF"; x.font = "bold 26px Montserrat"; x.fillText("LIVE", 34, 42);
  x.fillStyle = "rgba(0,0,0,0.55)"; x.fillRect(0, 330, 512, 54); x.fillStyle = "#FFF"; x.font = "bold 28px Montserrat"; x.fillText("APOLLO 11 · LIFT-OFF REPLAY", 24, 366);
  for (let y = 0; y < 384; y += 3) { x.fillStyle = "rgba(0,0,0,0.08)"; x.fillRect(0, y, 512, 1); }
  return c; };
/** a 1969 rotary desk phone */
const deskPhone = (color: string) => { const g = new THREE.Group(), m = std(color, 0.35);
  mesh(rbox(0.22, 0.09, 0.24, 0.04), m, [0, 0.045, 0], g); mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.012, 24), std("#F2F0EA", 0.4), [0, 0.095, 0.04], g, [-0.35, 0, 0]);
  mesh(rbox(0.24, 0.05, 0.06, 0.025), m, [0, 0.12, -0.05], g); for (const s of [-1, 1]) mesh(rbox(0.06, 0.05, 0.07, 0.02), m, [s * 0.1, 0.105, -0.05], g); return g; };
/** a wall calendar: JULY 1969 with the 16th ringed */
const calendar = () => { const c = document.createElement("canvas"); c.width = 512; c.height = 640; const x = c.getContext("2d")!; x.fillStyle = "#F6F4EE"; x.fillRect(0, 0, 512, 640);
  x.fillStyle = "#B23A2E"; x.fillRect(0, 0, 512, 110); x.fillStyle = "#FFF"; x.font = "900 64px Montserrat"; x.textAlign = "center"; x.fillText("JULY 1969", 256, 80);
  x.fillStyle = "#222"; x.font = "bold 34px Montserrat"; let d = 1; for (let r = 0; r < 5; r++) for (let k = 0; k < 7; k++) { const i = r * 7 + k - 2; if (i < 0 || d > 31) continue; x.fillText(String(d), 50 + k * 69, 175 + r * 95); if (d === 16) { x.strokeStyle = "#B23A2E"; x.lineWidth = 6; x.beginPath(); x.arc(50 + k * 69, 163 + r * 95, 32, 0, Math.PI * 2); x.stroke(); } d++; }
  return canvasTex(c); };
/** the city through the windows */
const skyline = () => { const c = document.createElement("canvas"); c.width = 1024; c.height = 512; const x = c.getContext("2d")!; const g = x.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, "#9CC4EA"); g.addColorStop(1, "#E8F0F6"); x.fillStyle = g; x.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 40; i++) { const w = 30 + rand(i) * 60, h = 120 + rand(i * 3) * 330, px = i * 27 + rand(i * 5) * 20; x.fillStyle = ["#8A94A4", "#9AA2AE", "#7A8494", "#A8AEB8"][i % 4]; x.fillRect(px, 512 - h, w, h);
    x.fillStyle = "rgba(255,255,240,0.35)"; for (let yy = 512 - h + 8; yy < 500; yy += 14) for (let xx = px + 4; xx < px + w - 6; xx += 10) if (rand(xx * yy) > 0.4) x.fillRect(xx, yy, 5, 7); }
  return canvasTex(c); };

export const buildCorrection = async (scene: THREE.Scene, gl: THREE.WebGLRenderer): Promise<Place> => {
  const root = new THREE.Group(); scene.add(root); scene.background = new THREE.Color("#2A2E34");
  const [floor, wall, env] = await Promise.all([pbr("floor_tiles_06", { rep: 1.2, w: W, h: Dp, tint: "#E6E2D8" }), pbr("painted_plaster_wall", { rep: 2.5, w: W, h: H, tint: "#E8E4D4" }), hdr("brown_photostudio_01_1k")]);
  setEnv(scene, gl, env, { intensity: 0.8 });
  root.add(room({ w: W, d: Dp, h: H, floor, wall, wainscot: std("#6A7A70", 0.6), wainH: 0.9, ceil: std("#EEEDE8", 0.9) }));
  const K = keyLight(scene, { dir: [-0.5, 0.75, 0.55], color: "#FFF6E8", intensity: 2.2, size: 6 }); K.aim([0, 1, -1]);
  scene.add(new THREE.HemisphereLight("#F2F4F8", "#B0A898", 1.1)); gl.toneMappingExposure = 1.05;
  // fluorescent tubes in the ceiling (glowing boxes) and their light
  for (const x of [-2.5, 0, 2.5]) for (const z of [-2.5, 0, 2.5]) { mesh(new THREE.BoxGeometry(1.25, 0.06, 0.3), std("#DCDCD6", 0.6), [x, H - 0.03, z], root);
    mesh(new THREE.BoxGeometry(1.2, 0.03, 0.24), new THREE.MeshStandardMaterial({ color: "#FFFFFF", emissive: "#F4F8FF", emissiveIntensity: 1.6 }), [x, H - 0.065, z], root).castShadow = false; }
  for (const [x, z] of [[-2.5, -1], [2.5, -1], [0, 1.5]]) { const L = new THREE.PointLight("#F4F8FF", 3, 7, 1.4); L.position.set(x, H - 0.3, z); root.add(L); }
  // back wall: windows on the city, the clock, the calendar, a cork board of clippings
  const sky = skyline();
  for (const x of [-3, 0.2, 3.4]) { const w = daylightWindow(2.2, 1.5, { panes: [2, 2], glow: 1.4, frame: "#5A5E66" }); w.position.set(x, 1.75, -Dp / 2 + 0.02); root.add(w);
    const v = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 1.4), new THREE.MeshBasicMaterial({ map: sky, toneMapped: false })); v.position.set(x, 1.75, -Dp / 2 + 0.025); root.add(v); }
  const clock = await model("wall_clock"); place(root, clock, [-1.4, 2.55, -Dp / 2 + 0.04], 0, 1.3);
  { const cal = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.62), new THREE.MeshStandardMaterial({ map: calendar(), roughness: 0.8 })); cal.position.set(1.85, 1.6, -Dp / 2 + 0.03); root.add(cal); }
  { const sg = signMesh("CITY DESK", 1.6, 0.32, { bg: "#22262C", fg: "#F2EEE2", font: "Oswald" }, 0.2); sg.position.set(-1.4, 2.75, -Dp / 2 + 0.6); root.add(sg); sg.position.z = -Dp / 2 + 0.03; sg.position.x = 1.6; sg.position.y = 2.55; }
  const cork = mesh(rbox(1.2, 0.8, 0.03, 0.01), std("#B88A5A", 0.95), [4.2, 1.6, -Dp / 2 + 0.03], root); void cork;
  for (let i = 0; i < 7; i++) { const p = mesh(new THREE.PlaneGeometry(0.22, 0.28), pageMat({ headline: [["MOON SHOT", "LIFT-OFF!", "3 MEN GO", "APOLLO 11", "COUNTDOWN"][i % 5]], seed: 80 + i, modern: true, photo: "none" }), [3.75 + (i % 4) * 0.28, 1.78 - Math.floor(i / 4) * 0.33, -Dp / 2 + 0.05], root, [0, 0, (rand(i) - 0.5) * 0.2]); p.userData.paper = true; }
  // the room: desks with typewriters, phones, papers; filing cabinets; plants; a water cooler; a coat rack
  const desk = await model("metal_office_desk");
  const desks: [number, number, number][] = [[DESK[0], DESK[2], 0], [-3.2, -1.4, 0.15], [3.2, -1.6, -0.1], [-3.4, 1.6, 0.05], [3.0, 1.6, 0]];
  for (const [x, z, yaw] of desks) { const d = desk.clone(true); place(root, d, [x, 0, z], yaw); }
  const sheet = new THREE.MeshStandardMaterial({ color: "#F6F4EE", roughness: 0.9 }), side = std("#E2DED4", 0.9);
  for (const [x, z, yaw] of desks.slice(1)) { const tw = typewriter(sheet); tw.position.set(x - 0.3, DESK_H + 0.003, z + 0.1); tw.rotation.y = yaw; root.add(tw); const ph = deskPhone(["#1E1E22", "#B23A2E", "#2B4A8A", "#E4DCC4"][Math.floor(rand(x) * 4)]); ph.position.set(x + 0.55, DESK_H + 0.003, z - 0.1); root.add(ph);
    const st = paperStack(10, 0.3, 0.42, sheet, side, Math.floor(x * 7)); st.position.set(x + 0.15, DESK_H + 0.004, z - 0.2); root.add(st); const mg = mug(["#C8352B", "#2F5D8C", "#E8D9B0"][Math.floor(rand(z) * 3)]); mg.position.set(x - 0.75, DESK_H + 0.002, z + 0.2); root.add(mg); }
  for (const [id, x, z, yaw] of [["drawer_cabinet", -4.6, -3.6, Math.PI / 2], ["drawer_cabinet", 4.6, -3.0, -Math.PI / 2], ["potted_plant_01", -4.4, -2.0, 0], ["potted_plant_01", 4.5, 0.4, 0], ["vintage_radio_transceiver", -4.55, -3.6, Math.PI / 2]] as [string, number, number, number][]) {
    const m = await model(id); place(root, m, [x, id === "vintage_radio_transceiver" ? 1.88 : 0, z], yaw); }
  // the main desk: the morning paper, a phone, an ashtray with smoke, a typewriter pushed aside, coffee
  const DT = DESK_H + 0.003;
  const ph = deskPhone("#1E1E22"); ph.position.set(DESK[0] + 0.72, DT, DESK[2] - 0.2); root.add(ph);
  const tw = typewriter(sheet); tw.position.set(DESK[0] - 0.65, DT, DESK[2] - 0.15); tw.rotation.y = 0.3; root.add(tw);
  const ash = mesh(new THREE.CylinderGeometry(0.06, 0.05, 0.03, 20), std("#3A3E44", 0.3, 0.6), [DESK[0] + 0.55, DT + 0.015, DESK[2] + 0.22], root); void ash; const sm = smoke(7); sm.g.position.set(DESK[0] + 0.55, DT + 0.04, DESK[2] + 0.22); root.add(sm.g);
  const mg = mug("#F0EAD8"); mg.position.set(DESK[0] - 0.75, DT, DESK[2] + 0.28); root.add(mg);
  // the front page, flat on the desk, 4 mm proud of the top (PLAN §11h.2), opaque
  const page = mesh(new THREE.PlaneGeometry(0.5, 0.7), new THREE.MeshStandardMaterial({ map: canvasTex(newspaper(PAGE)), roughness: 0.9 }), [DESK[0], DT + 0.004, DESK[2] - 0.02], root, [-Math.PI / 2, 0, 0.06]);
  page.userData.paper = true; page.name = "front page"; page.castShadow = false;
  // the TV on its cart, replaying the launch
  const tv = new THREE.Group(); tv.position.set(-1.9, 0, 0.6); tv.rotation.y = 0.7; root.add(tv);
  mesh(rbox(0.7, 0.04, 0.5, 0.01), std("#7A7E84", 0.4, 0.6), [0, 0.6, 0], tv); mesh(rbox(0.7, 0.04, 0.5, 0.01), std("#7A7E84", 0.4, 0.6), [0, 0.15, 0], tv);
  for (const [x, z] of [[-0.32, -0.22], [0.32, -0.22], [-0.32, 0.22], [0.32, 0.22]]) mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.6, 8), std("#B8BCC2", 0.3, 0.8), [x, 0.33, z], tv);
  mesh(rbox(0.66, 0.5, 0.48, 0.05), std("#6A4A2E", 0.45), [0, 0.87, 0], tv);
  mesh(new THREE.PlaneGeometry(0.46, 0.35), new THREE.MeshStandardMaterial({ map: canvasTex(tvPicture()), emissive: "#FFFFFF", emissiveMap: canvasTex(tvPicture()), emissiveIntensity: 0.9, roughness: 0.2 }), [-0.06, 0.88, 0.242], tv);
  for (const y of [0.98, 0.84]) mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.02, 16), std("#D8D2C4", 0.3, 0.6), [0.24, y, 0.245], tv, [Math.PI / 2, 0, 0]);
  for (const s of [-1, 1]) mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.5, 6), std("#C8CCD2", 0.3, 0.8), [s * 0.12, 1.3, -0.05], tv, [0, 0, s * 0.5]);   // rabbit ears

  // ---- the reporters: standing behind the desk, over the paper ----
  const chars = new THREE.Group(); chars.scale.setScalar(D_SCALE); root.add(chars);
  const SPOTS: [number, number, number][] = [[-0.29, DESK[2] - 0.6, 0.12], [0.29, DESK[2] - 0.68, -0.12]];   // two reporters: a three-shot cannot keep three bodies inside a vertical frame (QC BODY_IN_FRAME)
  const C1 = wf(141) - 3, C2 = wf(147) - 1, C3 = wf(149) - 6, C4 = wf(156) - 3, C5 = wf(158) - 1;   // "the New York Times" · "tiny" · "A rocket" · "The Times" · "regrets"

  return {
    frame: (f: number) => {
      sm.update(f);
      const shame = f >= C4 - 4 ? 1 : 0;
      const cast: Actor[] = SPOTS.map(([x, z, turn], i) => { const hips: V3 = [toD(x), 1.21, toD(z)], L = (r: number, u: number, fw: number) => local(hips, turn, r, u, fw);
        const read = { ...F.reading, blink: blinkAt(f, [S0 + 10 + i * 7, C2 + 6 + i * 4]) };
        const ash = { ...F.ashamed, blink: 0 };
        const hR = shame && i === 1 ? L(0.12, 1.18, 0.22) : shame && i === 0 ? L(0.18, 0.95, 0.35) : L(i === 1 ? 0.16 : 0.26, 0.42, 0.55);   // i2 tugs his collar, i0 rubs his neck
        const hL = L(i === 0 ? -0.16 : -0.24, 0.42, 0.55);
        const pose = stance({ at: [hips[0], hips[2]], turn, weight: i % 2 ? 1 : -1, open: 0.08, handR: [0, 0, 0], handL: [0, 0, 0], handRAt: hR, handLAt: hL, face: shame ? ash : read, head: { turn, tilt: shame ? (i - 1) * 0.08 : 0 }, lean: [0.06, 0] });
        return { m: MODERN[i], pose, over: shame ? { blush: 1, sweat: i === 1 ? 1 : 0.7, seed: 30 + i } : { seed: 30 + i } };
      });
      const heads = cast.map((a) => headOf(a.pose));
      const mid: V3 = [(heads[0][0] + heads[1][0]) / 2, (heads[0][1] + heads[1][1]) / 2, (heads[0][2] + heads[1][2]) / 2];
      const pg = page.position;
      let cam: Cam, keep;
      if (f < C1) { // 12a: the TV still replaying the launch; a slow pull back from the screen to the set on its cart in the newsroom
        // (a pan on to the reporters brought them in through the right edge: final per-frame QC f1559–1566; they are seen in 12d)
        const tvP = tv.localToWorld(new THREE.Vector3(-0.06, 0.88, 0.24)), n = new THREE.Vector3(Math.sin(tv.rotation.y), 0, Math.cos(tv.rotation.y));
        cam = move(f, S0, C1, { pos: [tvP.x + n.x * 0.62, tvP.y + 0.05, tvP.z + n.z * 0.62], target: [tvP.x, tvP.y, tvP.z], fov: 44 },
          { pos: [tvP.x + n.x * 1.75 - 0.25, tvP.y + 0.3, tvP.z + n.z * 1.75 + 0.2], target: [tvP.x - 0.05, tvP.y - 0.12, tvP.z], fov: 46 }, (x) => 0.3 * x + 0.7 * easeOut(x));
      } else if (f < C2) { // 12b: over the desk onto the front page; a slow push down towards the bottom of the page
        const corr = new THREE.Vector3(pg.x + 0.1, pg.y, pg.z + 0.2);
        cam = move(f, C1, C2, { pos: [pg.x + 0.05, pg.y + 0.95, pg.z + 0.55], target: [pg.x, pg.y, pg.z - 0.06], fov: 44 }, { pos: [corr.x + 0.02, pg.y + 0.62, corr.z + 0.32], target: [corr.x, pg.y, corr.z - 0.07], fov: 42 }, easeInOut);
      } else if (f < C4) { // 12c: the correction itself, close and readable; a slow slide
        const box = new THREE.Vector3(pg.x + 0.135, pg.y, pg.z + 0.205);
        cam = move(f, C2, C4, { pos: [box.x + 0.012, pg.y + 0.5, box.z + 0.2], target: [box.x, pg.y, box.z + 0.075], fov: 40 }, { pos: [box.x - 0.008, pg.y + 0.44, box.z + 0.18], target: [box.x, pg.y, box.z + 0.075], fov: 40 }, (x) => 0.5 * x + 0.5 * easeOut(x));
        void C3;
      } else if (f < C5) { // 12d-1: the three of them, ashamed; a slow push
        cam = move(f, C4, C5, faceShot(mid, { az: 0.12, el: 0.06, dist: 3.5, fx: 0.46, fy: 0.32, fov: 44 }), faceShot(mid, { az: 0.04, el: 0.05, dist: 3.15, fx: 0.46, fy: 0.32, fov: 44 }), easeOut);
      } else { // 12d-2: the middle one, close: blushing, sweating, eyes down
        cam = move(f, C5, S1, faceShot(heads[1], { az: -0.05, el: 0.08, ry: 0.2, fx: 0.44, fy: 0.3, fov: 44 }), faceShot(heads[1], { az: 0.02, el: 0.06, ry: 0.215, fx: 0.43, fy: 0.29, fov: 44 }), (x) => 0.4 * x + 0.6 * easeOut(x));
      }
      void keep;
      return { cam, cast, light: K.dir, chars, shadow: "#3A3A44", shadowStrength: 0.4, site: { color: "#F6F8FC", ambient: "#EEF0F6" } };
    },
  };
};
