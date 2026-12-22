// SCENE 10 · ROSWELL, NEW MEXICO, 1930s → 1945: "But Goddard never stopped. He built bigger and bigger rockets for the rest of his life.
// He died in 1945... still the Moon Man."
// Red desert under a big sky: Goddard's tall steel launch tower, a corrugated-iron workshop with a windmill and a water tank, a car,
// barrels and crates, sage bushes and boulders, mesas far off. 10a tilt down the tower to Goddard walking towards us, determined ·
// 10b three launches, each rocket bigger than the last, the camera tilting up with each · 10c/10d the same close-up of Goddard: dark hair,
// then grey (the years pass, the light turns gold) · 10e dusk: a stone with his plaque, 1882–1945, the empty tower against the sunset ·
// 10f a torn "MOON MAN" page tumbles over the sand in the wind and catches on a bush.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { model, pbr, hdr, place } from "../lib/assets";
import { D_SCALE, keyLight, setEnv, move, easeInOut, easeOut, type Place, type Cam, type Actor } from "../lib/stage";
import { canvasTex, pageMat, signMesh } from "../lib/paper";
import { mesh, rbox, std, rand } from "../lib/set";
import { F, goddard, stance } from "../lib/chars";
import { local, type V3, type Pose3 } from "../../../kit/character/skeleton";
import { blinkAt, stepWalk } from "../../../kit/character/motion";
import { faceShot, headOf } from "../lib/shot";
import { finRocket, flame, smokeCloud } from "../lib/rocket";
import { SCENES, wf } from "../timing";

const [S0, S1] = SCENES.desert;
const toD = (x: number) => x / D_SCALE;
const T: V3 = [0, 0, -7];          // the launch tower
const TH = 18;                      // tower height (m)

/** the 60-ft steel lattice launch tower: four legs, rings of braces, X diagonals, a top platform; merged */
const tower = () => { const geos: THREE.BufferGeometry[] = [];
  const rod = (a: THREE.Vector3, b: THREE.Vector3, r: number) => { const d = b.clone().sub(a), g = new THREE.CylinderGeometry(r, r, d.length(), 6);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize())); g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2); geos.push(g); };
  const w = (y: number) => 1.6 - (y / TH) * 0.55, C = (y: number, i: number) => new THREE.Vector3((i === 0 || i === 3 ? -1 : 1) * w(y), y, (i < 2 ? -1 : 1) * w(y));
  for (let i = 0; i < 4; i++) rod(C(0, i), C(TH, i), 0.07);
  const order = [0, 1, 2, 3];
  for (let y = 0; y < TH; y += 1.8) for (let k = 0; k < 4; k++) { const a = order[k], b = order[(k + 1) % 4]; rod(C(y + 1.8, a), C(y + 1.8, b), 0.035);
    if (k !== 2) { rod(C(y, a), C(y + 1.8, b), 0.022); rod(C(y, b), C(y + 1.8, a), 0.022); } }   // the front (k = 2) is open, for the rocket
  // guide rails inside, for the rocket
  for (const s of [-1, 1]) rod(new THREE.Vector3(s * 0.35, 0.3, 0), new THREE.Vector3(s * 0.35, TH, 0), 0.025);
  const g = new THREE.Group(), m = new THREE.Mesh(mergeGeometries(geos), std("#6E5A4C", 0.55, 0.6)); m.castShadow = true; g.add(m);
  mesh(rbox(w(TH) * 2 + 0.4, 0.12, w(TH) * 2 + 0.4, 0.02), std("#5A4A40", 0.6, 0.5), [0, TH + 0.06, 0], g);
  mesh(rbox(4.2, 0.3, 4.2, 0.04), std("#A79C90", 0.9), [0, 0.15, 0], g);    // concrete pad
  mesh(new THREE.BoxGeometry(1.4, 0.14, 1.4), std("#3A3430", 0.7), [0, 0.37, 0], g);   // blast plate
  return g; };
/** a far mesa: an irregular flat-topped block with sloping talus */
const mesa = (seed: number, w: number, h: number) => { const g = new THREE.Group(), c = ["#B4653E", "#A9573A", "#C07A4C"][seed % 3];
  const s = new THREE.Shape(); const n = 9; for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI * 2, r = w * (0.4 + rand(seed + i) * 0.15); i ? s.lineTo(Math.cos(a) * r, Math.sin(a) * r * 0.5) : s.moveTo(Math.cos(a) * r, Math.sin(a) * r * 0.5); }
  const top = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: true, bevelSize: w * 0.12, bevelThickness: h * 0.25, bevelSegments: 1 }), std(c, 0.95)); top.rotation.x = -Math.PI / 2; g.add(top); return g; };
/** a windmill on a lattice tower, with a fan of blades and a tail vane */
const windmill = () => { const g = new THREE.Group(), st = std("#7A7068", 0.6, 0.5);
  for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 2 + Math.PI / 4; mesh(new THREE.CylinderGeometry(0.04, 0.04, 8.2, 6), st, [Math.cos(a) * 0.6, 4, Math.sin(a) * 0.6], g, [Math.sin(a) * 0.12, 0, -Math.cos(a) * 0.12]); }
  const hub = new THREE.Group(); hub.position.set(0, 8.2, 0.3); g.add(hub);
  for (let i = 0; i < 18; i++) { const b = mesh(new THREE.BoxGeometry(0.22, 1.2, 0.02), std("#D8D2C6", 0.6, 0.3), [0, 0.75, 0], undefined); const p = new THREE.Group(); p.rotation.z = (i / 18) * Math.PI * 2; b.rotation.y = 0.5; p.add(b); hub.add(p); }
  mesh(new THREE.BoxGeometry(0.04, 0.9, 1.6), std("#B23A2E", 0.6), [0, 8.2, -1.1], g);
  g.userData.hub = hub; return g; };

export const buildDesert = async (scene: THREE.Scene, gl: THREE.WebGLRenderer): Promise<Place> => {
  const root = new THREE.Group(); scene.add(root);
  const [sand, iron, env] = await Promise.all([pbr("red_sand", { rep: 4, w: 400, h: 400, tint: "#F2D6BC" }), pbr("corrugated_iron", { rep: 2, w: 8, h: 4, tint: "#C8C2BA", metal: 0.4 }), hdr("goegap_4k")]);
  setEnv(scene, gl, env, { intensity: 1.0, background: true, bgIntensity: 1.0, rotY: 1.8 });
  const fog = new THREE.Fog("#E6D2BE", 60, 260); scene.fog = fog;
  const K = keyLight(scene, { dir: [0.5, 0.7, 0.55], color: "#FFE8C8", intensity: 3.0, size: 14 }); K.aim([0, 2, -4]);
  const hemi = new THREE.HemisphereLight("#D8E6F8", "#C08A60", 1.0); scene.add(hemi); gl.toneMappingExposure = 1.0;
  // ground: a gently rolling plain, flat near the site
  { const geo = new THREE.PlaneGeometry(400, 400, 160, 160); const p = geo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), r = Math.hypot(x, y + 4), k = Math.min(1, Math.max(0, (r - 25) / 60));
      p.setZ(i, k * (2.2 * Math.sin(x * 0.04 + 1) * Math.cos(y * 0.05) + 1.2 * Math.sin(x * 0.11 + y * 0.07))); }
    geo.computeVertexNormals(); const m = mesh(geo, sand, [0, 0, 0], root, [-Math.PI / 2, 0, 0]); m.castShadow = false; }
  // mesas on the horizon
  for (let i = 0; i < 9; i++) { const a = -1.2 + i * 0.32 + rand(i) * 0.1, r = 150 + rand(i * 3) * 60, m = mesa(i, 30 + rand(i * 5) * 40, 10 + rand(i * 7) * 14); m.position.set(Math.sin(a) * r, -1, -Math.cos(a) * r); root.add(m); }
  for (let i = 0; i < 5; i++) { const a = 2.2 + i * 0.5, r = 170, m = mesa(i + 20, 40, 12 + i * 2); m.position.set(Math.sin(a) * r, -1, -Math.cos(a) * r); root.add(m); }
  // the launch tower
  const tw = tower(); tw.position.set(...T); root.add(tw);
  // workshop: corrugated iron shed, windmill, water tank, a car, barrels, crates, a fuel cart
  const shed = new THREE.Group(); shed.position.set(-11, 0, -13); shed.rotation.y = 0.55; root.add(shed);
  mesh(new THREE.BoxGeometry(8, 3.6, 6), iron, [0, 1.8, 0], shed); mesh(new THREE.BoxGeometry(8.6, 0.12, 6.8), std("#8A8278", 0.6, 0.5), [0, 3.66, 0], shed, [0.08, 0, 0]);
  mesh(new THREE.BoxGeometry(2.6, 2.8, 0.06), std("#5A4C42", 0.7, 0.3), [1.2, 1.4, 3.02], shed); mesh(new THREE.BoxGeometry(1.2, 0.8, 0.05), std("#2A3038", 0.2, 0.4), [-2.2, 2.2, 3.02], shed);
  { const sg = signMesh("GODDARD ROCKET LAB · ROSWELL, N.M.", 3.8, 0.42, { bg: "#F1E6C8", fg: "#3A2A1E", font: "Playfair" }, 0.15); sg.position.set(0, 3.0, 3.05); shed.add(sg); }
  const wm = windmill(); wm.position.set(-17, 0, -9); wm.rotation.y = 0.9; root.add(wm); const hub = wm.userData.hub as THREE.Group;
  const tank = new THREE.Group(); tank.position.set(-15.5, 0, -5.5); root.add(tank); mesh(new THREE.CylinderGeometry(1.4, 1.4, 1.6, 24), std("#7C7A74", 0.55, 0.6), [0, 0.8, 0], tank);
  const car = await model("covered_car"); place(root, car, [-9.5, 0, 1.5], 0.9);
  for (const [id, x, z, yaw, sc] of [["wooden_barrels_01", -7.8, -9.5, 0.3, 1], ["wooden_crate_02", -5.2, -10.5, 0.8, 1], ["wooden_crate_01", -4.6, -9.8, 0.2, 1], ["metal_jerrycan", 2.6, -5.0, 0.5, 1],
    ["propane_tank", 3.0, -6.0, 0, 1], ["propane_tank", 3.4, -5.6, 0, 1], ["tool_cart", 2.4, -8.6, -0.6, 1], ["Barrel_01", -3.2, -7.0, 0, 1]] as [string, number, number, number, number][]) { const m = await model(id); place(root, m, [x, 0, z], yaw, sc); }
  // telephone poles and a wire to the shed; a fuel line on the ground
  for (let i = 0; i < 6; i++) { const x = -20 - i * 14, z = -16 - i * 3; mesh(new THREE.CylinderGeometry(0.12, 0.15, 8, 8), std("#5A4636", 0.9), [x, 4, z], root); mesh(new THREE.BoxGeometry(1.6, 0.12, 0.12), std("#5A4636", 0.9), [x, 7.4, z], root); }
  // desert plants and rocks
  const bush = await model("wild_rooibos_bush"), b1 = await model("namaqualand_boulder_02"), b2 = await model("namaqualand_boulder_04"), rk7 = await model("rock_07");
  for (let i = 0; i < 70; i++) { const a = rand(i) * Math.PI * 2, r = 5 + rand(i * 3) * 55, x = Math.sin(a) * r, z = -Math.cos(a) * r - 4; if (Math.abs(x - T[0]) < 4 && Math.abs(z - T[2]) < 4) continue; if (x > -14 && x < -2 && z > -16 && z < -1) continue; if (x > -2.5 && x < 5.5 && z > -3.5 && z < 9.5) continue;
    const src = i % 9 === 0 ? b1 : i % 9 === 4 ? b2 : i % 7 === 0 ? rk7 : bush; const m = src.clone(true); place(root, m, [x, 0, z], rand(i * 5) * 6, src === bush ? 0.7 + rand(i * 7) * 0.8 : 0.5 + rand(i * 7) * 0.9); }
  // ---- 10e: the memorial stone with its bronze plaque (dusk) ----
  const plaque = document.createElement("canvas"); plaque.width = 1024; plaque.height = 640; { const x = plaque.getContext("2d")!; const gr = x.createLinearGradient(0, 0, 1024, 640); gr.addColorStop(0, "#8A6A32"); gr.addColorStop(1, "#5E4620"); x.fillStyle = gr; x.fillRect(0, 0, 1024, 640);
    x.strokeStyle = "#C9A65A"; x.lineWidth = 14; x.strokeRect(24, 24, 976, 592); x.fillStyle = "#F0D38A"; x.textAlign = "center"; x.font = "bold 78px Playfair"; x.fillText("ROBERT H. GODDARD", 512, 210); x.font = "bold 80px Playfair"; x.fillText("1882 – 1945", 512, 340);
    x.font = "italic 46px Playfair"; x.fillText("Father of the liquid-fuel rocket", 512, 470); }
  const stone = new THREE.Group(); stone.position.set(0.8, 0, -1.3); stone.rotation.y = 0.1; root.add(stone);
  mesh(rbox(1.3, 1.75, 0.5, 0.12), std("#8E8478", 0.95), [0, 0.875, 0], stone); mesh(rbox(1.7, 0.22, 0.85, 0.05), std("#7A7066", 0.95), [0, 0.11, 0], stone);
  mesh(new THREE.PlaneGeometry(1.0, 0.625), new THREE.MeshStandardMaterial({ map: canvasTex(plaque), roughness: 0.35, metalness: 0.75 }), [0, 1.2, 0.256], stone);
  for (let i = 0; i < 7; i++) { const m = (i % 3 ? rk7 : b1).clone(true); place(stone, m, [-1.1 + i * 0.36 + rand(i) * 0.1, 0, 0.55 + rand(i * 3) * 0.35], rand(i * 5) * 6, 0.3 + rand(i * 7) * 0.25); }
  { const sb = bush.clone(true); place(stone, sb, [0.95, 0, 0.35], 0.3, 0.55); const sb2 = bush.clone(true); place(stone, sb2, [-0.9, 0, 0.45], 1.3, 0.45); }
  const plaqueLight = new THREE.PointLight("#FFC890", 0, 4, 1.6); plaqueLight.position.set(1.1, 1.6, 0.4); root.add(plaqueLight);
  // ---- the rockets: three launches, each bigger ----
  const RK = [finRocket(3.4, "#D9DDE2", "#2F5D8C"), finRocket(4.8, "#E2E4E8", "#B23A2E"), finRocket(6.4, "#EDEDEA", "#B23A2E")];
  const FL = RK.map((r, i) => { const fl = flame(1.6 + i * 0.6, 0.13 + i * 0.04); r.add(fl.g); root.add(r); r.visible = false; return fl; });
  const DUST = RK.map(() => { const d = smokeCloud(50, 1.6, 1.5, "#E2C8AE"); d.g.position.set(T[0], 0.4, T[2]); root.add(d.g); return d; });
  // the "MOON MAN" page tumbling in the wind
  const page = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.58), pageMat({ headline: ["\u201CMOON MAN\u201D", "STILL DREAMS"], photo: "moon", seed: 41, date: "NEW YORK, WEDNESDAY, JANUARY 14, 1920", tint: "#EADDBE" }));
  { const back = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.58), new THREE.MeshStandardMaterial({ color: "#E4D6B8", roughness: 0.9 })); back.rotation.y = Math.PI; back.position.z = -0.002; back.userData.noClear = true; page.add(back); }
  page.userData.noClear = true; page.userData.paper = true; page.name = "moon man page"; root.add(page);
  const pageBush = bush.clone(true); place(root, pageBush, [1.2, 0, 3.6], 0.4, 1.1);
  // the sunset sky dome (10e–10f)
  const skyC = document.createElement("canvas"); skyC.width = 16; skyC.height = 512; { const x = skyC.getContext("2d")!, gr = x.createLinearGradient(0, 0, 0, 512);
    gr.addColorStop(0, "#2A2A55"); gr.addColorStop(0.35, "#7A4A78"); gr.addColorStop(0.5, "#E0704A"); gr.addColorStop(0.56, "#FFB35A"); gr.addColorStop(0.62, "#F2C890"); gr.addColorStop(1, "#6A4A3A"); x.fillStyle = gr; x.fillRect(0, 0, 16, 512); }
  const dusk = new THREE.Mesh(new THREE.SphereGeometry(380, 32, 16), new THREE.MeshBasicMaterial({ map: canvasTex(skyC), side: THREE.BackSide, fog: false, depthWrite: false })); dusk.userData.noClear = true; dusk.renderOrder = -1; root.add(dusk);
  const sun = new THREE.Mesh(new THREE.CircleGeometry(14, 40), new THREE.MeshBasicMaterial({ color: "#FFE2A0", fog: false, toneMapped: false })); sun.position.set(60, 18, -340); sun.lookAt(0, 0, 0); sun.userData.noClear = true; root.add(sun);

  // ---- Goddard ----
  const chars = new THREE.Group(); chars.scale.setScalar(D_SCALE); root.add(chars);
  const YOUNG = goddard(0), OLD = goddard(1);
  const C1 = wf(106) - 3, L1 = wf(108) - 2, L2 = wf(110) - 3, C2 = wf(112) - 4, C3 = wf(117) - 4, C4 = wf(118) - 3, C5 = wf(122) - 4;   // "He built" · "bigger" · "bigger" · "for the rest" · "life." · "He died" · "still"
  const walk = (f: number) => stepWalk({ f0: S0 - 6, origin: [toD(-0.4), toD(-4.6)], heading: 0.12, L: 0.36, width: 0.13, steps: 12, height: 1.21, drop: 0.04 }, f);
  const GP: [number, number] = [0.2, -2.4];   // where he stands for the close-ups (in front of the tower)

  return {
    frame: (f: number) => {
      hub.rotation.z = f * 0.12;
      // ---- light: day → golden → dusk ----
      const gold = Math.min(1, Math.max(0, (f - C3 + 10) / 30)), night = f >= C4 ? 1 : 0;
      K.dir; (scene as THREE.Scene & { backgroundIntensity: number }).backgroundIntensity = 1;
      dusk.visible = sun.visible = night > 0; plaqueLight.intensity = night ? 2.2 : 0; stone.visible = night > 0;   // the memorial appears after his death
      const key = scene.children.find((o) => (o as THREE.DirectionalLight).isDirectionalLight) as THREE.DirectionalLight | undefined;
      if (key) { key.color.set(night ? "#FF9A5A" : gold ? new THREE.Color("#FFE8C8").lerp(new THREE.Color("#FFC27A"), gold).getStyle() : "#FFE8C8"); key.intensity = night ? 2.2 : 3.0 - gold * 0.6; }
      hemi.color.set(night ? "#7A6A9A" : "#D8E6F8"); hemi.groundColor.set(night ? "#8A5A40" : "#C08A60"); hemi.intensity = night ? 0.75 : 1.0;
      scene.environmentIntensity = night ? 0.45 : 1.0; fog.color.set(night ? "#C88A6A" : "#E6D2BE");
      // ---- rockets: launch i rises out of the tower during its shot ----
      const LT = [C1 + 3, L1 + 3, L2 + 3], LE = [L1, L2, C2 + 18];
      RK.forEach((r, i) => { const t = f - LT[i], on = f >= LT[i] - 6 && f < LE[i]; r.visible = on; const y = t > 0 ? 0.05 * (1 - i * 0.12) * t * t : 0;
        r.position.set(T[0], 0.44 + y, T[2]); FL[i].update(f, on ? Math.min(1, (f - LT[i] + 6) / 5) : 0); DUST[i].update(Math.max(0, f - LT[i] + 6), f >= LT[i] - 6 && f < LE[i] + 40 ? 1 : 0); });
      // ---- Goddard ----
      let pose: Pose3, who = YOUNG;
      if (f < C1) { const w = walk(f), h = w.hips, tr = 0.12;
        pose = { hips: h, turn: tr, footR: w.footR, footL: w.footL, kneePoleR: [Math.sin(tr) - 0.3 * Math.cos(tr), 0, Math.cos(tr) + 0.3 * Math.sin(tr)], kneePoleL: [Math.sin(tr) + 0.3 * Math.cos(tr), 0, Math.cos(tr) - 0.3 * Math.sin(tr)],
          handR: local(h, tr, 0.32, 0.22, 0.12 - 0.25 * w.forwardR), handL: local(h, tr, -0.32, 0.22, 0.12 + 0.25 * w.forwardR), head: { turn: tr, tilt: 0 }, face: { ...F.godDetermined, blink: blinkAt(f, [S0 + 12, S0 + 40]) } };
      } else { const tr = 0.25, h: V3 = [toD(GP[0]), 1.21, toD(GP[1])]; who = f >= C3 ? OLD : YOUNG;
        pose = stance({ at: [h[0], h[2]], turn: tr, weight: 1, open: 0.1, handR: [0.33, 0.25, 0.1], handL: [-0.33, 0.25, 0.1], face: { ...(f >= C3 ? F.calm : F.godDetermined), blink: blinkAt(f, [C2 + 10, C3 + 12]) }, head: { turn: tr, tilt: 0 } }); }
      const gHead = headOf(pose);
      // ---- shots ----
      let cam: Cam, hero: { i: number; minH: number } | undefined, cast: Actor[] = [{ m: who, pose }];
      if (f < C1) { // 10a: from the top of the tower down to Goddard walking towards us
        const end = faceShot(gHead, { az: 0.1 - 0.15 * Math.min(1, (f - S0) / (C1 - S0)), el: 0.08, ry: 0.115 + 0.02 * Math.min(1, (f - S0) / (C1 - S0)), fx: 0.48, fy: 0.3, fov: 48 });
        // the tower alone (low beside its foot, tilting down from the top), then a cut to Goddard on "never": a tilt that ran on down
        // to him brought his face up through the bottom edge and under the caption (final per-frame QC f1172–1176)
        const TC = wf(104);
        if (f < TC) cam = move(f, S0, TC, { pos: [T[0] - 3.4, 0.5, T[2] + 3.0], target: [T[0], TH * 0.95, T[2]], fov: 58 }, { pos: [T[0] - 3.6, 0.7, T[2] + 3.3], target: [T[0], TH * 0.45, T[2]], fov: 58 }, easeInOut);
        else { cam = move(f, TC, C1, faceShot(gHead, { az: 0.05, el: 0.08, ry: 0.12, fx: 0.48, fy: 0.3, fov: 48 }), end, easeOut); hero = { i: 0, minH: 0.34 }; }
      } else if (f < L1) { // 10b-1: low beside the pad, the first rocket lifts, tilt up
        const r = RK[0].position; cam = move(f, C1, L1, { pos: [T[0] + 3.2, 0.7, T[2] + 4.2], target: [T[0], 2.2, T[2]], fov: 54 }, { pos: [T[0] + 3.0, 1.0, T[2] + 4.0], target: [T[0], Math.max(2.2, r.y + 1.5), T[2]], fov: 54 }, easeIn2); cast = [];
      } else if (f < L2) { // 10b-2: the other side, a bigger one
        const r = RK[1].position; cam = move(f, L1, L2, { pos: [T[0] - 4.4, 0.9, T[2] + 3.4], target: [T[0], 2.8, T[2]], fov: 56 }, { pos: [T[0] - 4.2, 1.3, T[2] + 3.2], target: [T[0], Math.max(2.8, r.y + 2), T[2]], fov: 56 }, easeIn2); cast = [];
      } else if (f < C2) { // 10b-3: wide, the whole tower, the biggest rises above it
        const r = RK[2].position; cam = move(f, L2, C2, { pos: [T[0] + 9, 1.6, T[2] + 17], target: [T[0], 7, T[2]], fov: 56 }, { pos: [T[0] + 8.4, 2.0, T[2] + 16], target: [T[0], Math.max(8, r.y * 0.8), T[2]], fov: 56 }, easeInOut); cast = [];
      } else if (f < C4) { // 10c/10d: the same close-up; the years pass (dark hair → grey, the light turns gold)
        const a = faceShot(gHead, { az: -0.35, el: 0.05, ry: 0.12, fx: 0.46, fy: 0.3, fov: 44 }), b = faceShot(gHead, { az: -0.15, el: 0.04, ry: 0.155, fx: 0.46, fy: 0.3, fov: 44 });
        cam = move(f, C2, C4, a, b, (x) => x); hero = { i: 0, minH: 0.34 };
      } else if (f < C5) { // 10e: dusk, the plaque, the empty tower behind
        const s = stone.position; cam = move(f, C4, C5, { pos: [s.x + 0.5, 1.15, s.z + 5.0], target: [s.x - 0.05, 0.5, s.z - 0.6], fov: 50 }, { pos: [s.x + 0.3, 1.15, s.z + 4.3], target: [s.x, 0.48, s.z - 0.6], fov: 50 }, (x) => x); cast = [];
      } else { // 10f: the "MOON MAN" page tumbles over the sand and catches on a bush
        cam = move(f, C5, S1, { pos: [3.6, 0.6, 7.6], target: [1.5, 0.45, 3.4], fov: 48 }, { pos: [2.4, 0.55, 5.6], target: [1.25, 0.35, 3.5], fov: 46 }, easeOut); cast = [];
      }
      // the page: blown in from the right, tumbling, settles against the bush
      { const u = Math.min(1, Math.max(0, (f - C5 + 6) / (S1 - C5 - 14))), e = 1 - (1 - u) ** 2;
        page.visible = f >= C5 - 6; page.position.set(6 - 4.65 * e, 0.12 + Math.abs(Math.sin(u * 7)) * 0.6 * (1 - u) + 0.28 * e, 1.2 + 2.3 * e);
        page.rotation.set(-0.3 - (1 - u) * f * 0.21, 0.6 + (1 - u) * f * 0.13, (1 - u) * Math.sin(f * 0.3) * 1.2 + 0.15); }
      return { hero, cam, cast, light: K.dir, chars, shadow: "#5A3A30", shadowStrength: 0.42, site: { color: night ? "#FFD2A8" : "#FFF0DC", ambient: night ? "#C8B0C8" : "#F4EEE8" } };
    },
  };
};
const easeIn2 = (t: number) => Math.min(1, Math.max(0, t)) ** 2;
void easeOut; void rand; void mergeGeometries;
