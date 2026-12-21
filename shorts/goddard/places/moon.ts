// SCENE 13 · TRANQUILITY BASE, JULY 1969: "Forty-nine years too late."
// The Moon: grey dust with boot prints, rocks and small craters, the lunar module's gold-foil descent stage on its legs, the flag on its
// pole with the top rod, a seismometer box, the black sky full of stars and the blue Earth hanging above the horizon. A slow pull back
// and rise from the boot prints by the flag to the whole landing site under the Earth.
import * as THREE from "three";
import { model, pbr, place } from "../lib/assets";
import { keyLight, move, type Place, type Cam } from "../lib/stage";
import { canvasTex, earthMap, spaceSky } from "../lib/paper";
import { mesh, rbox, std, rand } from "../lib/set";
import { SCENES } from "../timing";

const [S0, S1] = SCENES.moon;

/** the US flag cloth, with a few folds painted in */
const flagTex = () => { const c = document.createElement("canvas"); c.width = 760; c.height = 400; const x = c.getContext("2d")!;
  for (let i = 0; i < 13; i++) { x.fillStyle = i % 2 ? "#F4F4F0" : "#B22234"; x.fillRect(0, (i * 400) / 13, 760, 400 / 13 + 0.5); }
  x.fillStyle = "#3C3B6E"; x.fillRect(0, 0, 304, 215); x.fillStyle = "#F4F4F0";
  for (let r = 0; r < 9; r++) for (let k = 0; k < (r % 2 ? 5 : 6); k++) { const px = 25 + k * 50 + (r % 2 ? 25 : 0), py = 14 + r * 23; x.beginPath(); for (let a = 0; a < 10; a++) { const rr = a % 2 ? 4 : 9, an = -Math.PI / 2 + (a * Math.PI) / 5; x.lineTo(px + Math.cos(an) * rr, py + Math.sin(an) * rr); } x.fill(); }
  for (let i = 0; i < 6; i++) { const g = x.createLinearGradient(i * 130, 0, i * 130 + 130, 0); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(0.5, "rgba(0,0,0,0.12)"); g.addColorStop(1, "rgba(255,255,255,0.08)"); x.fillStyle = g; x.fillRect(i * 130, 0, 130, 400); }
  return canvasTex(c); };
/** boot prints: a transparent decal of two lines of ribbed prints */
const printsTex = () => { const c = document.createElement("canvas"); c.width = 512; c.height = 1024; const x = c.getContext("2d")!;
  for (let i = 0; i < 14; i++) for (const side of [-1, 1]) { const px = 256 + side * 40 + Math.sin(i * 0.7) * 60, py = 60 + i * 68 + (side > 0 ? 34 : 0);
    x.save(); x.translate(px, py); x.rotate(Math.sin(i * 0.7) * 0.3); x.fillStyle = "rgba(40,40,44,0.55)"; x.beginPath(); x.ellipse(0, 0, 16, 30, 0, 0, Math.PI * 2); x.fill();
    x.strokeStyle = "rgba(200,200,204,0.35)"; x.lineWidth = 2.5; for (let k = -24; k < 26; k += 7) { x.beginPath(); x.moveTo(-14, k); x.lineTo(14, k); x.stroke(); } x.restore(); }
  return canvasTex(c); };

export const buildMoon = async (scene: THREE.Scene, gl: THREE.WebGLRenderer): Promise<Place> => {
  const root = new THREE.Group(); scene.add(root);
  scene.background = canvasTex(spaceSky()); scene.background.mapping = THREE.EquirectangularReflectionMapping; scene.environment = null; scene.backgroundIntensity = 0.45;
  gl.toneMappingExposure = 1.05;
  const dust = await pbr("moon_dusted_02", { rep: 3, w: 300, h: 300, tint: "#C8C6C2" });
  const K = keyLight(scene, { dir: [0.55, 0.42, 0.72], color: "#FFFFFF", intensity: 3.4, size: 12 }); K.aim([0, 0, -2]);
  scene.add(new THREE.HemisphereLight("#9098B0", "#7A7876", 0.6));
  // the ground: rolling dust with low rises far away
  { const geo = new THREE.PlaneGeometry(300, 300, 150, 150), p = geo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), r = Math.hypot(x, y), k = Math.min(1, Math.max(0, (r - 14) / 40));
      p.setZ(i, k * (1.6 * Math.sin(x * 0.05 + 2) * Math.cos(y * 0.045) + 0.8 * Math.sin(x * 0.13 - y * 0.09)) + 0.05 * Math.sin(x * 1.3) * Math.cos(y * 1.7)); }
    geo.computeVertexNormals(); mesh(geo, dust, [0, 0, 0], root, [-Math.PI / 2, 0, 0]).castShadow = false; }
  // small craters: dark-rimmed shallow bowls (rings of dust, a darker floor), transparent decals
  { const c = document.createElement("canvas"); c.width = c.height = 256; const x = c.getContext("2d")!; const g = x.createRadialGradient(128, 128, 20, 128, 128, 128); g.addColorStop(0, "rgba(60,60,64,0.45)"); g.addColorStop(0.7, "rgba(80,80,84,0.25)"); g.addColorStop(0.82, "rgba(200,200,198,0.18)"); g.addColorStop(1, "rgba(235,235,232,0)"); x.fillStyle = g; x.fillRect(0, 0, 256, 256);
    const t = canvasTex(c); for (let i = 0; i < 26; i++) { const r = 0.8 + rand(i) * 4, a = rand(i * 3) * Math.PI * 2, d = 6 + rand(i * 5) * 60; const m = mesh(new THREE.PlaneGeometry(r * 2, r * 2), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false }), [Math.cos(a) * d, 0.02 + i * 0.0005, Math.sin(a) * d - 8], root, [-Math.PI / 2, 0, 0]); m.userData.noClear = true; } }
  // rocks
  for (let i = 0; i < 40; i++) { const id = `moon_rock_0${1 + (i % 5)}`, m = await model(id), a = rand(i * 7) * Math.PI * 2, d = 2.5 + rand(i * 11) * 35; if (Math.abs(Math.cos(a) * d) < 2.5 && Math.sin(a) * d > -1 && Math.sin(a) * d < 9) continue;
    place(root, m, [Math.cos(a) * d, 0, Math.sin(a) * d - 4], rand(i) * 6, 0.25 + rand(i * 13) * (i % 7 === 0 ? 1.6 : 0.6)); }
  // boot prints, from the LM to the flag and around
  { const t = printsTex(); for (const [x, z, yaw, L] of [[0.4, 0.8, 0.3, 6], [-1.6, -1.2, 1.2, 5], [1.8, -2.2, -0.6, 4.5], [-0.6, 2.4, -0.2, 3]] as [number, number, number, number][]) {
      const m = mesh(new THREE.PlaneGeometry(0.9, L), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false }), [x, 0.03, z], root, [-Math.PI / 2, 0, yaw]); m.userData.noClear = true; } }
  // the lunar module descent stage: gold foil octagon, four legs with pads, the ladder; the ascent stage has gone? no: it is still there
  const lm = new THREE.Group(); lm.position.set(-3.2, 0, -5.5); lm.rotation.y = 0.5; root.add(lm);
  const gold = std("#D9A83A", 0.25, 0.9), foil = std("#C08A2A", 0.4, 0.8), grey = std("#B8B8B4", 0.5, 0.4), dark = std("#2A2A2E", 0.5, 0.3);
  mesh(new THREE.CylinderGeometry(2.1, 2.1, 1.7, 8), gold, [0, 1.85, 0], lm);
  for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4 + Math.PI / 8; mesh(new THREE.BoxGeometry(0.06, 1.72, 1.6), foil, [Math.cos(a) * 1.96, 1.85, Math.sin(a) * 1.96], lm, [0, -a, 0]); }
  for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 2 + Math.PI / 4, ox = Math.cos(a), oz = Math.sin(a);
    mesh(new THREE.CylinderGeometry(0.07, 0.07, 2.9, 8), grey, [ox * 2.9, 1.25, oz * 2.9], lm, [oz * 0.62, 0, -ox * 0.62]);
    mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.2, 8), grey, [ox * 2.4, 1.7, oz * 2.4], lm, [oz * 1.1, 0, -ox * 1.1]);
    mesh(new THREE.CylinderGeometry(0.45, 0.5, 0.12, 20), grey, [ox * 3.85, 0.06, oz * 3.85], lm); }
  // the ascent stage on top (grey, angular, with the windows)
  mesh(rbox(2.6, 1.9, 2.2, 0.15), std("#C8C8C2", 0.45, 0.4), [0, 3.65, 0], lm); mesh(rbox(1.4, 0.9, 1.0, 0.1), std("#9A9A96", 0.5, 0.4), [0, 4.9, -0.3], lm);
  for (const s of [-1, 1]) { const tri = new THREE.Shape(); tri.moveTo(0, 0); tri.lineTo(s * 0.34, 0.06); tri.lineTo(s * 0.06, 0.26); tri.closePath(); mesh(new THREE.ShapeGeometry(tri), dark, [s * 0.12, 3.95, 1.111], lm); }
  mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.06, 16), std("#E0E0DC", 0.4, 0.6), [1.0, 5.3, 0.2], lm, [0.6, 0, 0]);   // antenna dish
  for (let i = 0; i < 9; i++) mesh(new THREE.BoxGeometry(0.5, 0.04, 0.06), grey, [1.9, 0.4 + i * 0.16, 1.9], lm, [0, -Math.PI / 4, 0]);   // the ladder rungs
  // the flag: pole, top rod, cloth
  const FLAG: [number, number] = [1.6, -0.6];
  mesh(new THREE.CylinderGeometry(0.02, 0.02, 2.4, 10), std("#E8E8E6", 0.3, 0.7), [FLAG[0], 1.2, FLAG[1]], root);
  mesh(new THREE.CylinderGeometry(0.015, 0.015, 1.0, 10), std("#E8E8E6", 0.3, 0.7), [FLAG[0] + 0.5, 2.32, FLAG[1]], root, [0, 0, Math.PI / 2]);
  { const geo = new THREE.PlaneGeometry(0.95, 0.5, 24, 6), p = geo.attributes.position as THREE.BufferAttribute; for (let i = 0; i < p.count; i++) { const u = p.getX(i) + 0.475; p.setZ(i, 0.03 * Math.sin(u * 14) * u + 0.02 * Math.sin(p.getY(i) * 9)); } geo.computeVertexNormals();
    const fl = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: flagTex(), roughness: 0.7, side: THREE.DoubleSide })); fl.position.set(FLAG[0] + 0.5, 2.06, FLAG[1]); fl.castShadow = true; root.add(fl); }
  // the seismometer and the laser reflector
  mesh(rbox(0.6, 0.35, 0.5, 0.03), std("#D9A83A", 0.3, 0.9), [-0.9, 0.18, 1.2], root); for (const s of [-1, 1]) mesh(new THREE.BoxGeometry(0.9, 0.02, 0.5), std("#2A3A6A", 0.25, 0.6), [-0.9 + s * 0.75, 0.35, 1.2], root, [0, 0, s * 0.25]);
  mesh(rbox(0.6, 0.06, 0.45, 0.02), std("#9A9A98", 0.3, 0.7), [1.9, 0.32, 0.3], root, [-0.4, 0.3, 0]); for (const x of [1.7, 2.1]) mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.3, 6), grey, [x, 0.15, 0.32], root);
  // the Earth above the horizon: a lit half, a thin atmosphere rim
  const earth = new THREE.Mesh(new THREE.SphereGeometry(9, 64, 48), new THREE.MeshStandardMaterial({ map: canvasTex(earthMap()), roughness: 0.7, emissive: "#0A1430", emissiveIntensity: 0.3 }));
  earth.position.set(-30, 40, -120); earth.rotation.set(0.3, 2.2, 0.2); earth.userData.noClear = true; earth.castShadow = false; root.add(earth);
  const rim = new THREE.Mesh(new THREE.SphereGeometry(9.5, 48, 32), new THREE.MeshBasicMaterial({ color: "#6AA8FF", transparent: true, opacity: 0.22, side: THREE.BackSide, blending: THREE.AdditiveBlending, depthWrite: false })); rim.position.copy(earth.position); rim.userData.noClear = true; root.add(rim);
  const eLight = new THREE.DirectionalLight("#FFFFFF", 2.2); eLight.position.set(earth.position.x - 60, earth.position.y + 10, earth.position.z + 40); eLight.target = earth; root.add(eLight);

  return {
    frame: (f: number) => {
      earth.rotation.y = 2.2 + (f - S0) * 0.001;
      // a slow pull back and rise: from low by the flag and the prints to the whole site under the Earth
      const cam: Cam = move(f, S0, S1, { pos: [3.2, 1.0, 1.9], target: [1.2, 1.9, -1.6], fov: 50 }, { pos: [5.4, 2.4, 7.6], target: [-2.0, 5.2, -6], fov: 54 }, (x) => 0.55 * x + 0.45 * (1 - (1 - x) ** 2));
      return { cam, cast: [], light: K.dir, chars: new THREE.Group() };
    },
  };
};
