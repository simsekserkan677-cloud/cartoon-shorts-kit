// SCENE 11 · LAUNCH COMPLEX 39A, 16 JULY 1969: "Then, in July 1969, three astronauts launched toward the Moon."
// The most powerful moment (PLAN §13): a Saturn V-type moon rocket on the mobile launcher, the red umbilical tower with its swing arms
// and the crew access arm, LOX vapour venting down the white stages, the flame trench, the Florida coast and the Atlantic behind.
// 11a "Then, in July 1969,": a slow crane up the whole rocket, vapour drifting · 11b "three astronauts": the crew on the access arm, 100 m
// up, helmets under their arms, a dolly along them · 11c "launched": ignition — the engines light, fire and smoke burst out of the trench
// · 11d "toward": the rocket clears the tower in a sea of smoke, the camera rising fast from below · 11e "the Moon.": straight up from
// under it, the flame filling the frame, the pale Moon high in the sky.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { pbr, hdr } from "../lib/assets";
import { D_SCALE, keyLight, setEnv, move, easeInOut, easeOut, easeIn, type Place, type Cam, type Actor } from "../lib/stage";
import { canvasTex, signMesh } from "../lib/paper";
import { mesh, rbox, std, rand } from "../lib/set";
import { ASTRO, F, stance } from "../lib/chars";
import { local, type V3 } from "../../../kit/character/skeleton";
import { blinkAt } from "../../../kit/character/motion";
import { faceShot, headOf, jointOf } from "../lib/shot";
import { flame, saturnV, smokeCloud } from "../lib/rocket";
import { SCENES, wf } from "../timing";

const [S0, S1] = SCENES.launch;
const toD = (x: number) => x / D_SCALE;
const H = 110, DECK = 7.6;        // rocket height (m), mobile launcher deck height
const LUT_X = -22;                 // the umbilical tower stands beside the rocket (-x)
const ARM_Y = DECK + 94;           // the crew access arm, at the hatch

/** the vertical USA with the flag, painted on the first stage */
const usaTex = () => { const c = document.createElement("canvas"); c.width = 256; c.height = 1120; const x = c.getContext("2d")!;
  // flag (vertical, as on the rocket): stripes, canton
  const fx = 28, fy = 10, fw = 200, fh = 300; for (let i = 0; i < 13; i++) { x.fillStyle = i % 2 ? "#F4F4F0" : "#B22234"; x.fillRect(fx + (i * fw) / 13, fy, fw / 13 + 0.5, fh); }
  x.fillStyle = "#3C3B6E"; x.fillRect(fx, fy + fh * 0.6, fw * 0.54, fh * 0.4); x.fillStyle = "#F4F4F0"; for (let i = 0; i < 30; i++) { x.beginPath(); x.arc(fx + 10 + (i % 5) * 20, fy + fh * 0.63 + Math.floor(i / 5) * 18, 3.2, 0, Math.PI * 2); x.fill(); }
  x.fillStyle = "#141418"; x.font = "bold 240px Oswald"; x.textAlign = "center"; ["U", "S", "A"].forEach((l, i) => x.fillText(l, 128, 560 + i * 250));
  return canvasTex(c); };
/** a lattice tower (merged): legs, braces every `step`, X diagonals */
const lattice = (w: number, d: number, h: number, step: number, r: number) => { const geos: THREE.BufferGeometry[] = [];
  const rod = (a: THREE.Vector3, b: THREE.Vector3, rr: number) => { const dd = b.clone().sub(a), g = new THREE.CylinderGeometry(rr, rr, dd.length(), 6); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dd.clone().normalize())); g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2); geos.push(g); };
  const C = (y: number, i: number) => new THREE.Vector3((i === 0 || i === 3 ? -1 : 1) * w / 2, y, (i < 2 ? -1 : 1) * d / 2);
  for (let i = 0; i < 4; i++) rod(C(0, i), C(h, i), r);
  for (let y = 0; y < h - 0.01; y += step) for (let k = 0; k < 4; k++) { const a = k, b = (k + 1) % 4; rod(C(y + step, a), C(y + step, b), r * 0.6); rod(C(y, a), C(y + step, b), r * 0.4); rod(C(y, b), C(y + step, a), r * 0.4); }
  return mergeGeometries(geos); };

export const buildLaunch = async (scene: THREE.Scene, gl: THREE.WebGLRenderer): Promise<Place> => {
  const root = new THREE.Group(); scene.add(root);
  const [conc, sand, env] = await Promise.all([pbr("concrete_floor_worn_001", { rep: 6, w: 160, h: 160, tint: "#D8D6D0" }), pbr("aerial_sand", { rep: 8, w: 1600, h: 1600, tint: "#9AA86E" }), hdr("kloppenheim_06_puresky_4k")]);
  setEnv(scene, gl, env, { intensity: 1.0, background: true, bgIntensity: 1.0, rotY: 2.4 });
  scene.fog = new THREE.Fog("#C9D8E8", 250, 2400);
  const K = keyLight(scene, { dir: [0.55, 0.6, 0.6], color: "#FFF1DC", intensity: 3.2, size: 8, mapSize: 2048 });
  scene.add(new THREE.HemisphereLight("#D6E6FA", "#8A9070", 1.0)); gl.toneMappingExposure = 1.0;
  const sh = K.l.shadow.camera as THREE.OrthographicCamera; sh.far = 600;
  const aimK = (focus: V3, size: number) => { Object.assign(sh, { left: -size, right: size, top: size, bottom: -size }); const d = new THREE.Vector3(...K.dir).normalize();
    K.l.target.position.set(...focus); K.l.position.set(focus[0] + d.x * 250, focus[1] + d.y * 250, focus[2] + d.z * 250); K.l.target.updateMatrixWorld(); sh.updateProjectionMatrix(); };
  // ---- the land: scrub and sand, the pad's concrete apron and crawlerway, the Atlantic to the east (+z far) ----
  mesh(new THREE.PlaneGeometry(1600, 1600), sand, [0, -0.02, 0], root, [-Math.PI / 2, 0, 0]).castShadow = false;
  mesh(new THREE.CircleGeometry(80, 64), conc, [0, 0.0, 0], root, [-Math.PI / 2, 0, 0]).castShadow = false;
  mesh(new THREE.PlaneGeometry(40, 700), conc, [0, 0.01, -420], root, [-Math.PI / 2, 0, 0]).castShadow = false;   // the crawlerway
  const sea = mesh(new THREE.PlaneGeometry(6000, 3000), std("#2F6290", 0.12, 0.3), [0, 0.03, 1800], root, [-Math.PI / 2, 0, 0]); sea.castShadow = false;
  mesh(new THREE.PlaneGeometry(6000, 40), std("#E8DCC0", 0.9), [0, 0.02, 290], root, [-Math.PI / 2, 0, 0]).castShadow = false;   // the beach
  // the pad mound and the flame trench (dark slot across the pad, open at both ends)
  mesh(new THREE.BoxGeometry(60, 1.5, 60), conc, [0, 0.75, 0], root);
  mesh(new THREE.BoxGeometry(14, 0.2, 70), std("#2A2826", 0.9), [0, 1.42, 0], root);
  // ---- the mobile launcher (grey deck) with the red umbilical tower and its swing arms ----
  const ml = mesh(new THREE.BoxGeometry(48, DECK - 1.5, 40), std("#8E9298", 0.7, 0.3), [-6, 1.5 + (DECK - 1.5) / 2, 0], root);
  for (const [x, z] of [[-26, -16], [-26, 16], [14, -16], [14, 16]]) mesh(new THREE.BoxGeometry(3, 1.5, 3), std("#6A6E74", 0.7), [x, 0.75, z], root);
  mesh(new THREE.BoxGeometry(14, 0.3, 14), std("#5E6268", 0.7, 0.3), [0, DECK + 0.15, 0], root);   // the hold-down base
  void ml;
  const red = std("#C24A2C", 0.6, 0.35);
  const lut = new THREE.Mesh(lattice(12, 12, 122, 6, 0.45), red); lut.position.set(LUT_X, DECK, 0); lut.castShadow = true; root.add(lut);
  // the hammerhead crane on top
  mesh(new THREE.BoxGeometry(30, 2, 2.2), red, [LUT_X + 6, DECK + 124, 0], root); mesh(new THREE.BoxGeometry(4, 4.1, 4.1), red, [LUT_X, DECK + 125.1, 0], root);
  // swing arms: grey truss boxes from the tower to the rocket at several levels; the crew access arm with its white room
  for (const y of [18, 44, 62, 76, 86]) { const len = Math.abs(LUT_X) - 6 - 5; mesh(new THREE.BoxGeometry(len, 2.2, 2.6), std("#9A9EA4", 0.6, 0.4), [LUT_X + 6 + len / 2, DECK + y, 0], root); }
  const armLen = Math.abs(LUT_X) - 6 - 2.4;
  const arm = new THREE.Group(); arm.position.set(LUT_X + 6, ARM_Y, 0); root.add(arm);
  mesh(new THREE.BoxGeometry(armLen, 0.3, 2.4), std("#8A8E94", 0.6, 0.4), [armLen / 2, -0.15, 0], arm);   // the walkway floor
  mesh(new THREE.BoxGeometry(armLen, 2.6, 0.1), std("#9AA0A6", 0.55, 0.4), [armLen / 2, 1.3, -1.25], arm);  // back wall of the arm
  mesh(new THREE.BoxGeometry(armLen, 0.12, 2.4), std("#8A8E94", 0.6, 0.4), [armLen / 2, 2.6, 0], arm);   // roof
  for (let i = 0; i <= 8; i++) { const x = (armLen * i) / 8; mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.0, 6), std("#E0E2E4", 0.4, 0.6), [x, 0.5, 1.15], arm); }   // front railing posts
  mesh(new THREE.CylinderGeometry(0.04, 0.04, armLen, 6), std("#E0E2E4", 0.4, 0.6), [armLen / 2, 1.0, 1.15], arm, [0, 0, Math.PI / 2]);
  mesh(new THREE.BoxGeometry(2.6, 2.8, 2.8), std("#F2F2EE", 0.5), [armLen - 0.4, 1.4, 0], arm);   // the white room at the hatch
  { const sg = signMesh("APOLLO 11", 1.8, 0.4, { bg: "#F2F2EE", fg: "#1C2A4A", font: "Oswald" }, 0.2); sg.position.set(armLen - 0.4, 2.2, 1.41); arm.add(sg); }
  { const sg = signMesh("LAUNCH COMPLEX 39 A", 7, 1.1, { bg: "#F2F2EE", fg: "#1C2A4A", font: "Oswald" }, 0.2); sg.position.set(-6, DECK - 2.2, 20.02); root.add(sg); }
  // floodlight towers, a water tower, service buildings, the fence
  for (const [x, z] of [[-95, 75], [-100, -70], [90, -95], [30, -120]]) { mesh(new THREE.CylinderGeometry(0.5, 0.8, 50, 8), std("#9A9EA4", 0.6, 0.4), [x, 25, z], root); mesh(new THREE.BoxGeometry(6, 3, 1), std("#E8E8E4", 0.4, 0.3), [x, 51, z], root); }
  { const wt = new THREE.Group(); wt.position.set(110, 0, -40); root.add(wt); mesh(new THREE.CylinderGeometry(1.2, 1.6, 50, 10), std("#D8D8D2", 0.6), [0, 25, 0], wt); mesh(new THREE.SphereGeometry(9, 24, 14), std("#E8E8E2", 0.5), [0, 56, 0], wt); }
  for (const [x, z, w, h] of [[95, 30, 30, 10], [-110, 20, 40, 14], [-90, -70, 25, 8], [120, -90, 35, 12]]) mesh(new THREE.BoxGeometry(w, h, w * 0.6), std("#E4E2DC", 0.7), [x, h / 2, z], root);
  for (let i = 0; i < 40; i++) { const a = (i / 40) * Math.PI * 2; mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.5, 4), std("#8A8E94", 0.6), [Math.cos(a) * 140, 1.25, Math.sin(a) * 140], root); }
  // scrub bushes on the land (instanced)
  { const n = 1400, im = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 8, 6), std("#5E7040", 0.9), n), d = new THREE.Object3D(); let k = 0;
    for (let i = 0; i < n * 2 && k < n; i++) { const r = 160 + rand(i) * 900, a = rand(i * 3) * Math.PI * 2, x = Math.cos(a) * r, z = Math.sin(a) * r; if (z > 270) continue; d.position.set(x, 0.3, z); d.scale.set(1.5 + rand(i * 5) * 3, 0.8 + rand(i * 7) * 1.2, 1.5 + rand(i * 9) * 3); d.updateMatrix(); im.setMatrixAt(k++, d.matrix); }
    im.count = k; im.userData.noClear = true; root.add(im); }
  // ---- the rocket ----
  const rk = saturnV(H, usaTex()); root.add(rk);
  const base = DECK + 0.3 + 5.5;                     // the engine bells hang below the first stage
  const fl = [0, 1, 2, 3, 4].map((i) => { const f = flame(55, 4.2, 0.015); const a = (i * Math.PI) / 2, rr = i === 4 ? 0 : 5 * 0.55; f.g.position.set(Math.cos(a) * rr, -5.2, Math.sin(a) * rr); rk.add(f.g); return f; });
  const vapour = [24, 48, 70, 88].map((y, i) => { const v = smokeCloud(16, 3.2, 1.2, "#F4F6F8"); v.g.position.set(i % 2 ? 4.8 : -4.6, y, i % 2 ? 1.5 : -1); rk.add(v.g); return v; });
  // smoke: two huge plumes out of the trench ends (±z), a column under the rocket, and a ground cloud
  const plumes = [-1, 1].map((s) => { const p = smokeCloud(80, 15, 9, "#EDEAE4"); p.g.position.set(0, 2, s * 42); root.add(p.g); return p; });
  const column = smokeCloud(60, 10, 6, "#F2EFEA"); column.g.position.set(0, DECK, 0); root.add(column.g);
  const ground = smokeCloud(60, 7, 16, "#E6E2DA"); ground.g.position.set(-5, 1, 0); root.add(ground.g);
  const fire = [-1, 1].map((s) => { const p = smokeCloud(40, 7, 4, "#FF9A4A"); p.g.position.set(0, 3, s * 34); p.g.children.forEach((c) => { const m = (c as THREE.Sprite).material as THREE.SpriteMaterial; m.blending = THREE.AdditiveBlending; }); root.add(p.g); return p; });
  // the exhaust trail left behind as it climbs
  const tc = document.createElement("canvas"); tc.width = tc.height = 64; { const x = tc.getContext("2d")!, gr = x.createRadialGradient(32, 32, 2, 32, 32, 32); gr.addColorStop(0, "rgba(255,255,255,0.95)"); gr.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); }
  const trail = Array.from({ length: 60 }, () => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: canvasTex(tc), color: "#F4F1EC", transparent: true, depthWrite: false, opacity: 0 })); sp.userData.noClear = true; root.add(sp); return sp; });
  // the pale Moon high in the sky (11e)
  const mc = document.createElement("canvas"); mc.width = mc.height = 256; { const x = mc.getContext("2d")!; const g = x.createRadialGradient(118, 110, 10, 128, 128, 128); g.addColorStop(0, "rgba(250,250,246,0.95)"); g.addColorStop(0.92, "rgba(220,224,230,0.9)"); g.addColorStop(1, "rgba(220,224,230,0)"); x.fillStyle = g; x.beginPath(); x.arc(128, 128, 126, 0, Math.PI * 2); x.fill();
    for (let i = 0; i < 9; i++) { x.fillStyle = `rgba(150,156,170,${0.25 + rand(i) * 0.2})`; x.beginPath(); x.arc(70 + rand(i * 3) * 110, 70 + rand(i * 5) * 110, 12 + rand(i * 7) * 26, 0, Math.PI * 2); x.fill(); } }
  const moon = new THREE.Sprite(new THREE.SpriteMaterial({ map: canvasTex(mc), transparent: true, fog: false, depthWrite: false })); moon.scale.setScalar(70); moon.position.set(-160, 1300, -420); moon.userData.noClear = true; root.add(moon);

  // ---- the crew ----
  const chars = new THREE.Group(); chars.scale.setScalar(D_SCALE); root.add(chars);
  const CREW: [number, number][] = [[LUT_X + 6 + armLen - 3.9, 0.25], [LUT_X + 6 + armLen - 4.75, -0.15], [LUT_X + 6 + armLen - 5.6, 0.3]];
  const helmets = CREW.map(() => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.SphereGeometry(0.17, 24, 16), new THREE.MeshPhysicalMaterial({ color: "#E8F2FF", roughness: 0.05, transmission: 0.6, transparent: true, opacity: 0.35, metalness: 0 }));
    b.userData.noClear = true; g.add(b); mesh(new THREE.TorusGeometry(0.13, 0.025, 8, 24).rotateX(Math.PI / 2), std("#3A5A9A", 0.4, 0.5), [0, -0.14, 0], g).userData.noClear = true; root.add(g); return g; });

  // ---- timing ----
  const C1 = wf(130) - 4, C2 = wf(132) - 2, C3 = wf(133) - 2, C4 = wf(134) + 1;   // "three astronauts" · "launched" · "toward" · "the Moon."
  const IG = C2 + 2, LO = C2 + 14;                 // ignition on "launched", lift-off ≈ 0.4 s later
  const rise = (f: number) => (f < LO ? 0 : 0.5 * 0.2 * (f - LO) ** 2);

  return {
    frame: (f: number) => {
      // ---- the rocket and its fire ----
      const y = rise(f); rk.position.set(0, DECK + 0.3 + 5.5 + y, 0);
      const burn = f < IG ? 0 : Math.min(1, (f - IG) / 8);
      fl.forEach((x, i) => x.update(f + i * 3, burn * (0.85 + 0.15 * Math.min(1, y / 20))));
      vapour.forEach((v, i) => v.update(f - S0 + 40 + i * 9, f < LO + 10 ? 0.8 : 0));
      plumes.forEach((p, i) => { p.update(Math.max(0, f - IG + i * 2) * 4 + (f >= IG ? 12 : 0), f >= IG ? 1 : 0); p.g.scale.setScalar(1 + Math.max(0, f - IG) * 0.012); p.g.position.z = (i ? 1 : -1) * (42 + Math.max(0, f - IG) * 0.6); });
      column.update(Math.max(0, f - IG) * 3 + (f >= IG ? 8 : 0), f >= IG ? 1 : 0); fire.forEach((p) => p.update(Math.max(0, f - IG) * 4 + (f >= IG ? 10 : 0), f >= IG && f < IG + 30 ? 0.9 : 0));
      trail.forEach((sp, i) => { const born = LO + i * 0.8, age = f - born, m = sp.material as THREE.SpriteMaterial; if (age < 0) { m.opacity = 0; return; } const yb = rise(born) + DECK - 4;
        sp.position.set(Math.sin(i * 1.7) * (2 + age * 0.15), yb, Math.cos(i * 2.3) * (2 + age * 0.15)); sp.scale.setScalar(10 + age * 0.9); m.opacity = 0.8 * Math.max(0, 1 - age / 90); }); ground.update(Math.max(0, f - IG - 4) * 3, f >= IG + 4 ? 1 : 0);
      void base;
      // ---- the crew on the access arm (11b) ----
      const cast: Actor[] = [];
      const show = f >= C1 - 2 && f < C2;
      CREW.forEach(([x, z], i) => { const turn = 0.25 - i * 0.12, hips: V3 = [toD(x), toD(ARM_Y) + 1.21, toD(z)], L = (r: number, u: number, fw: number) => local(hips, turn, r, u, fw);
        const pose = stance({ at: [hips[0], hips[2]], turn, weight: i % 2 ? 1 : -1, open: 0.1, floor: toD(ARM_Y), handR: [0, 0, 0], handL: [0, 0, 0], handRAt: i === 1 ? L(0.3, 0.95, 0.4) : L(0.33, 0.25, 0.12), handLAt: L(-0.42, 0.42, 0.25),
          face: { ...(i === 1 ? { ...F.calm, mouth: "smile" as const, mouthScale: 0.9 } : F.godDetermined), blink: blinkAt(f, [C1 + 6 + i * 5]) }, head: { turn, tilt: 0 } });
        if (show) { cast.push({ m: ASTRO[i], pose }); const h = jointOf(pose, "handL", [0, ARM_Y + 1.5, 20]); helmets[i].visible = true; helmets[i].position.set(h[0] - 0.06, h[1] + 0.12, h[2] + 0.05); } else helmets[i].visible = false; });
      // ---- shots ----
      let cam: Cam;
      if (f < C1) { // 11a: a slow crane up the whole rocket, from the deck to the escape tower, the vapour drifting
        cam = move(f, S0, C1, { pos: [48, 6, 95], target: [-2, 30, 0], fov: 50 }, { pos: [42, 46, 82], target: [-4, 78, 0], fov: 50 }, (x) => 0.3 * x + 0.7 * easeInOut(x)); aimK([0, 60, 0], 80);
      } else if (f < C2) { // 11b: the crew on the access arm, 100 m up; a dolly along them
        const hs = cast.map((a) => headOf(a.pose, [0, ARM_Y + 1.5, 20])), mid: V3 = [(hs[0][0] + hs[2][0]) / 2, (hs[0][1] + hs[2][1]) / 2, (hs[0][2] + hs[2][2]) / 2];
        cam = move(f, C1, C2, faceShot(mid, { az: 0.72, el: 0.06, dist: 6.2, fx: 0.42, fy: 0.3, fov: 44 }), faceShot(mid, { az: 0.58, el: 0.04, dist: 5.7, fx: 0.42, fy: 0.3, fov: 44 }), (x) => 0.5 * x + 0.5 * easeOut(x)); aimK(mid, 10);
      } else if (f < C3) { // 11c: ignition, low at the edge of the pad: fire and smoke burst out of the trench
        cam = move(f, C2, C3, { pos: [70, 4, 70], target: [-2, 14, 8], fov: 50 }, { pos: [64, 6, 64], target: [-2, 18, 8], fov: 52 }, easeOut); aimK([0, 15, 0], 60);
      } else if (f < C4) { // 11d: it clears the tower in a sea of smoke; the camera rises fast from below with it
        const t = (f - C3) / (C4 - C3); cam = { pos: [95, 4 + 70 * easeIn(t), 120], target: [-2, 40 + y * 0.9, 0], fov: 52 }; aimK([0, 60 + y, 0], 90);
      } else { // 11e: straight up from under it: the flame fills the frame, the Moon high above
        const t = (f - C4) / (S1 - C4), p = rk.position; cam = { pos: [26, DECK + 12 + 10 * t, 30], target: [p.x * 0.5 - 40 * t, p.y + 10 + 60 * t, p.z - 30 * t], fov: 58 + 6 * t }; aimK([0, p.y, 0], 90);
      }
      return { cam, cast, light: K.dir, chars, shadow: "#3A4050", shadowStrength: 0.38, site: { color: "#FFF4E6", ambient: "#EEF2F8" } };
    },
  };
};
void easeIn; void rbox;
