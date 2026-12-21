// Goddard short · ROCKETS and their effects: the 1926 liquid-fuel rocket (motor on top, two feed pipes down to the tanks), its launch
// frame, the bigger finned rockets of the 1930s, a Saturn V-type moon rocket, flame, smoke and sparks.
import * as THREE from "three";
import { mesh, rbox, std, rand } from "./set";

const ink = () => new THREE.MeshBasicMaterial({ color: "#16100F", side: THREE.BackSide });
/** an inked mesh: the body plus a slightly bigger back-face hull, so the shape reads in the cartoon style */
export const inked = (g: THREE.BufferGeometry, m: THREE.Material, at: [number, number, number], parent: THREE.Object3D, rot?: [number, number, number], k = 1.06) => {
  const a = mesh(g, m, at, parent, rot), b = mesh(g, ink(), at, parent, rot); b.scale.setScalar(k); b.castShadow = false; return a; };

/** Goddard's real 1926 liquid-fuel rocket (≈ 3 m, PLAN §11i.3): NOT a cartoon rocket. An open frame of thin metal pipes: the small motor
 *  with its nozzle pointing down sits at the TOP; two long feed pipes, braced by cross rods, run down to the two plain metal tanks at the
 *  BOTTOM (liquid oxygen above, gasoline below), with a flat cone deflector over the tanks. Origin at the bottom of the tanks. */
export const rocket1926 = () => {
  const g = new THREE.Group(), steel = std("#B9BEC4", 0.3, 0.85), alu = std("#D3D6D9", 0.38, 0.75), copper = std("#B8743E", 0.3, 0.85), dark = std("#3A3E44", 0.4, 0.7), asb = std("#D8D2C4", 0.85);
  const rod = (a: THREE.Vector3, b: THREE.Vector3, r = 0.008, m: THREE.Material = steel) => { const d = b.clone().sub(a), L = d.length(), geo = new THREE.CylinderGeometry(r, r, L, 8);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize()), e = new THREE.Euler().setFromQuaternion(q);
    const mid = a.clone().add(b).multiplyScalar(0.5); inked(geo, m, [mid.x, mid.y, mid.z], g, [e.x, e.y, e.z], 1.35); };
  const V = (x: number, y: number, z = 0) => new THREE.Vector3(x, y, z);
  // the tanks at the bottom: gasoline (lower, bigger), liquid oxygen (upper), plain metal with seam rings
  inked(new THREE.CylinderGeometry(0.075, 0.075, 0.46, 28), alu, [0, 0.33, 0], g, undefined, 1.05);
  inked(new THREE.CylinderGeometry(0.065, 0.065, 0.3, 28), alu, [0, 0.8, 0], g, undefined, 1.05);
  for (const y of [0.11, 0.55, 0.66, 0.94]) inked(new THREE.TorusGeometry(y < 0.6 ? 0.076 : 0.066, 0.005, 6, 28).rotateX(Math.PI / 2), dark, [0, y, 0], g, undefined, 1.15);
  inked(new THREE.CylinderGeometry(0.028, 0.028, 0.12, 14), dark, [0, 0.605, 0], g, undefined, 1.15);   // the coupling between the tanks
  // the flat cone deflector over the tanks (shields them from the jet)
  inked(new THREE.ConeGeometry(0.13, 0.07, 28), asb, [0, 1.0, 0], g, undefined, 1.06);
  // the motor at the top: a small copper chamber, the nozzle pointing DOWN, igniter wires
  const top = 2.55;
  inked(new THREE.CylinderGeometry(0.045, 0.045, 0.12, 22), copper, [0, top, 0], g, undefined, 1.1);
  inked(new THREE.SphereGeometry(0.045, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), copper, [0, top + 0.06, 0], g, undefined, 1.1);
  inked(new THREE.CylinderGeometry(0.022, 0.06, 0.13, 22, 1, true), steel, [0, top - 0.125, 0], g, undefined, 1.1);
  // two long feed pipes from the tanks up to the motor, braced by cross rods: the pipe frame
  for (const s of [-1, 1]) { rod(V(s * 0.085, 1.0, 0), V(s * 0.085, top + 0.04, 0), 0.01); rod(V(s * 0.085, top + 0.04, 0), V(s * 0.04, top + 0.04, 0), 0.008);
    rod(V(s * 0.07, 0.72, 0), V(s * 0.085, 1.0, 0), 0.008); rod(V(0, 0.5, s * 0.07), V(0, 0.55, s * 0.12), 0.006, dark); }
  for (const y of [1.35, 1.8, 2.25]) rod(V(-0.085, y, 0), V(0.085, y, 0), 0.006);
  for (const [y0, y1] of [[1.35, 1.8], [1.8, 2.25]] as const) rod(V(-0.085, y0, 0), V(0.085, y1, 0), 0.005);
  rod(V(0.03, top - 0.2, 0.03), V(0.07, top - 0.45, 0.06), 0.003, dark);   // igniter wire
  g.userData.nozzle = new THREE.Vector3(0, top - 0.19, 0); return g;
};
/** the launch frame of pipes (≈ 3.4 m), open at the front */
export const launchFrame = () => {
  const g = new THREE.Group(), pipe = std("#5E6066", 0.45, 0.7);
  for (const [x, z] of [[-0.45, -0.35], [0.45, -0.35], [-0.45, 0.35], [0.45, 0.35]]) inked(new THREE.CylinderGeometry(0.02, 0.02, 3.4, 8), pipe, [x * 0.6, 1.7, z * 0.6], g, [z * 0.12, 0, -x * 0.12], 1.3);
  for (const y of [0.4, 1.6, 2.8]) { const r = 0.32 - y * 0.03; inked(new THREE.TorusGeometry(r, 0.012, 6, 4).rotateX(Math.PI / 2).rotateY(Math.PI / 4), pipe, [0, y, 0], g, undefined, 1.3); }
  mesh(rbox(1.0, 0.08, 1.0, 0.02), std("#6A4A30", 0.7), [0, 0.04, 0], g);
  return g;
};
/** a 1930s Roswell rocket: a long polished body, nose cone, four fins (height h, origin at the bottom) */
export const finRocket = (h = 4.5, body = "#D9DDE2", band = "#B23A2E") => {
  const g = new THREE.Group(), steel = std(body, 0.25, 0.8), r = h * 0.035;
  inked(new THREE.CylinderGeometry(r, r, h * 0.78, 28), steel, [0, h * 0.06 + h * 0.39, 0], g, undefined, 1.04);
  inked(new THREE.ConeGeometry(r, h * 0.16, 28), steel, [0, h * 0.06 + h * 0.78 + h * 0.08, 0], g, undefined, 1.05);
  inked(new THREE.CylinderGeometry(r * 1.01, r * 1.01, h * 0.05, 28), std(band, 0.4), [0, h * 0.55, 0], g, undefined, 1.04);
  inked(new THREE.CylinderGeometry(r * 0.7, r * 0.9, h * 0.06, 20), std("#3A3E44", 0.4, 0.7), [0, h * 0.03, 0], g);
  for (let i = 0; i < 4; i++) { const fin = new THREE.Shape(); fin.moveTo(0, 0); fin.lineTo(h * 0.12, -h * 0.02); fin.lineTo(h * 0.1, h * 0.12); fin.lineTo(0, h * 0.2); fin.closePath();
    const fg = new THREE.ExtrudeGeometry(fin, { depth: 0.015, bevelEnabled: false }); fg.translate(r * 0.9, h * 0.04, -0.0075);
    const a = inked(fg, std(band, 0.45), [0, 0, 0], g, [0, (i * Math.PI) / 2, 0], 1.02); void a; }
  g.userData.nozzle = new THREE.Vector3(0, 0, 0); return g;
};
/** a stylised Saturn V (≈ 110 m scaled to `h`): white stages with black roll patterns, the USA lettering, escape tower */
export const saturnV = (h = 110, usa?: THREE.Texture) => {
  const g = new THREE.Group(), s = h / 110, white = std("#F2F2EE", 0.45), black = std("#16161A", 0.5), r1 = 5 * s, r3 = 3.3 * s;
  const sec = (r0: number, r1b: number, len: number, y: number, m: THREE.Material) => inked(new THREE.CylinderGeometry(r1b, r0, len, 48), m, [0, y + len / 2, 0], g, undefined, 1.015);
  sec(r1, r1, 42 * s, 0, white);                                                     // S-IC
  for (let i = 0; i < 4; i++) { const p = mesh(new THREE.CylinderGeometry(r1 * 1.003, r1 * 1.003, 9 * s, 48, 1, true, (i * Math.PI) / 2, Math.PI / 4), black, [0, 33 * s, 0], g); p.castShadow = false; }
  for (let i = 0; i < 4; i++) { const p = mesh(new THREE.CylinderGeometry(r1 * 1.003, r1 * 1.003, 6 * s, 48, 1, true, (i * Math.PI) / 2 + Math.PI / 4, Math.PI / 4), black, [0, 3 * s, 0], g); p.castShadow = false; }
  sec(r1, r1, 25 * s, 42 * s, white); mesh(new THREE.CylinderGeometry(r1 * 1.004, r1 * 1.004, 2 * s, 48), black, [0, 43 * s, 0], g);   // S-II
  sec(r1, r3, 5 * s, 67 * s, white); sec(r3, r3, 18 * s, 72 * s, white);             // S-IVB
  for (let i = 0; i < 2; i++) { const p = mesh(new THREE.CylinderGeometry(r3 * 1.004, r3 * 1.004, 6 * s, 40, 1, true, i * Math.PI, Math.PI / 2), black, [0, 75 * s, 0], g); p.castShadow = false; }
  sec(r3, r3 * 0.85, 8 * s, 90 * s, white); sec(r3 * 0.85, 2 * s, 6 * s, 98 * s, std("#D8D8D4", 0.4));   // instrument unit + command module
  inked(new THREE.CylinderGeometry(0.15 * s, 0.4 * s, 6 * s, 8), std("#C83A2A", 0.5), [0, 107 * s, 0], g);  // escape tower
  for (let i = 0; i < 4; i++) { const fin = new THREE.Shape(); fin.moveTo(0, 0); fin.lineTo(3.5 * s, -1 * s); fin.lineTo(3 * s, 6 * s); fin.lineTo(0, 8 * s); fin.closePath();
    const fg = new THREE.ExtrudeGeometry(fin, { depth: 0.4 * s, bevelEnabled: false }); fg.translate(r1 * 0.95, 0, -0.2 * s); inked(fg, black, [0, 0, 0], g, [0, (i * Math.PI) / 2 + Math.PI / 4, 0], 1.02); }
  for (let i = 0; i < 5; i++) { const a = (i * Math.PI) / 2, rr = i === 4 ? 0 : r1 * 0.55; inked(new THREE.CylinderGeometry(0.9 * s, 1.9 * s, 5.5 * s, 20, 1, true), std("#2A2A2E", 0.5, 0.6), [Math.cos(a) * rr, -2.4 * s, Math.sin(a) * rr], g); }
  if (usa) { const p = new THREE.Mesh(new THREE.PlaneGeometry(3.2 * s, 14 * s), new THREE.MeshStandardMaterial({ map: usa, transparent: true, roughness: 0.5 })); p.position.set(0, 52 * s, r1 * 1.01); g.add(p); }
  g.userData.nozzle = new THREE.Vector3(0, -5 * s, 0); return g;
};

/** flame: layered additive cones that flicker; scale sets the size, `on` 0..1 */
export const flame = (len = 1, radius = 0.12, lightK = 1) => {
  // a teardrop jet: widest just below the nozzle, tapering to a point away from it (-y), three nested layers + a glow at the nozzle
  const g = new THREE.Group();
  const drop = (k: number) => { const pts: THREE.Vector2[] = []; for (let i = 0; i <= 16; i++) { const t = i / 16, r = radius * k * (t < 0.18 ? 0.65 + (t / 0.18) * 0.35 : Math.pow(Math.max(0, 1 - (t - 0.18) / 0.82), 0.8)); pts.push(new THREE.Vector2(Math.max(r, 0.0005), -t * len * k)); } return new THREE.LatheGeometry(pts, 24); };
  for (const [c, k, o] of [["#FFF8E6", 0.5, 1], ["#FFC24A", 0.78, 0.62], ["#FF7A2A", 1, 0.32]] as const) {
    const m = new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, blending: k < 0.6 ? THREE.AdditiveBlending : THREE.NormalBlending, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });   // coloured outer layers (normal) read on a bright sky too
    const cone = new THREE.Mesh(drop(k), m); cone.userData.noClear = true; cone.renderOrder = 8; g.add(cone); }
  const c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d")!; const gr = x.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, "rgba(255,240,200,1)"); gr.addColorStop(0.35, "rgba(255,170,60,0.6)"); gr.addColorStop(1, "rgba(255,120,30,0)"); x.fillStyle = gr; x.fillRect(0, 0, 64, 64);
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); glow.userData.noClear = true; glow.renderOrder = 9; glow.position.y = -len * 0.12; g.add(glow);
  const light = new THREE.PointLight("#FFB050", 0, len * 8, 1.5); g.add(light);
  const update = (f: number, on: number) => { g.visible = on > 0.01; g.children.forEach((ch, i) => { if (ch === light) return; if (ch === glow) { glow.scale.setScalar(on * radius * Math.min(7, 0.6 + 2.2 / Math.max(0.05, radius) * 0.1 * 7) * (1 + 0.1 * Math.sin(f * 2.7))); return; }
      const fl = 1 + 0.12 * Math.sin(f * 2.3 + i) + 0.08 * Math.sin(f * 5.1 + i * 2); ch.scale.set(on * (1 + 0.05 * Math.sin(f * 3 + i)), on * fl, on * (1 + 0.05 * Math.sin(f * 3 + i))); });
    light.intensity = on * 30 * len * lightK; };
  return { g, update };
};
/** billowing smoke: soft sprites that grow and drift (world units), emitted from the group origin */
export const smokeCloud = (n = 60, size = 1, spread = 1, color = "#E8E4DE") => {
  // a billowing puff: overlapping round lobes, lit from the top left (white) and shaded at the bottom right (grey), soft rim
  const c = document.createElement("canvas"); c.width = c.height = 256; const x = c.getContext("2d")!;
  const lobes: [number, number, number][] = [[128, 140, 70], [84, 150, 50], [172, 152, 52], [110, 100, 52], [160, 108, 46], [128, 180, 56], [70, 118, 36], [192, 124, 36]];
  x.filter = "blur(3px)";
  for (const [lx, ly, r] of lobes) { const gr = x.createRadialGradient(lx - r * 0.35, ly - r * 0.4, r * 0.1, lx, ly, r); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.65, "rgba(236,236,238,0.97)"); gr.addColorStop(1, "rgba(190,192,200,0.0)");
    x.fillStyle = gr; x.beginPath(); x.arc(lx, ly, r, 0, Math.PI * 2); x.fill(); }
  x.globalCompositeOperation = "source-atop"; { const sh = x.createLinearGradient(60, 60, 200, 220); sh.addColorStop(0, "rgba(255,255,255,0)"); sh.addColorStop(1, "rgba(120,124,138,0.35)"); x.fillStyle = sh; x.fillRect(0, 0, 256, 256); }
  x.globalCompositeOperation = "source-over"; x.filter = "none";
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; const g = new THREE.Group(), sp: THREE.Sprite[] = [];
  for (let i = 0; i < n; i++) { const m = new THREE.SpriteMaterial({ map: tex, color, transparent: true, depthWrite: false, opacity: 0, rotation: rand(i * 11) * 6.28 }); const s = new THREE.Sprite(m); s.userData.noClear = true; g.add(s); sp.push(s); }
  /** t: frames since ignition; on: emission strength */
  const update = (t: number, on = 1) => { sp.forEach((s, i) => { const born = i * (40 / n), age = t - born, life = 70;
      if (age < 0 || on <= 0) { (s.material as THREE.SpriteMaterial).opacity = 0; return; }
      const a = (age % life) / life, ang = rand(i) * Math.PI * 2, rr = spread * (0.3 + a * 2.2) * (0.6 + rand(i * 3) * 0.8);
      s.position.set(Math.cos(ang) * rr, size * (0.2 + a * 1.2) * (0.5 + rand(i * 5)), Math.sin(ang) * rr);
      const sc = size * (0.6 + a * 2.4) * (0.7 + rand(i * 7) * 0.6); s.scale.set(sc, sc, sc);
      (s.material as THREE.SpriteMaterial).opacity = on * Math.min(1, a * 6) * (1 - a) * 0.85; }); };
  return { g, update };
};
/** sparks: short bright streaks flying from the origin and falling (a grinder / a weld) */
export const sparks = (n = 70) => {
  const pos = new Float32Array(n * 6), geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const ln = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: "#FFE3A0", linewidth: 2, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
  ln.userData.noClear = true; ln.frustumCulled = false;
  const update = (f: number, on: number, dir: THREE.Vector3 = new THREE.Vector3(0, 0.4, 1)) => {
    for (let i = 0; i < n; i++) { const t = ((f * 0.9 + i * 7.3) % 14) / 14, a = rand(i) * Math.PI * 2, sp = 0.9 + rand(i * 3) * 1.4;
      const v = new THREE.Vector3(dir.x + Math.cos(a) * 0.8, dir.y + rand(i * 5) * 0.9, dir.z + Math.sin(a) * 0.8).normalize().multiplyScalar(sp * 0.45);
      const p = new THREE.Vector3(v.x * t, v.y * t - 1.6 * t * t * 0.5, v.z * t), q = new THREE.Vector3(v.x * (t - 0.06), v.y * (t - 0.06) - 1.6 * (t - 0.06) ** 2 * 0.5, v.z * (t - 0.06));
      const k = on > 0 ? 1 : 0; pos.set([p.x * k, p.y * k, p.z * k, q.x * k, q.y * k, q.z * k], i * 6); }
    geo.attributes.position.needsUpdate = true; ln.visible = on > 0; };
  const glow = new THREE.PointLight("#FFB760", 0, 3, 1.6); ln.add(glow);
  // bright heads on every streak, so the sparks read at any distance
  const c = document.createElement("canvas"); c.width = c.height = 32; const x = c.getContext("2d")!; const gr = x.createRadialGradient(16, 16, 0, 16, 16, 16); gr.addColorStop(0, "rgba(255,250,220,1)"); gr.addColorStop(0.4, "rgba(255,190,80,0.9)"); gr.addColorStop(1, "rgba(255,120,20,0)"); x.fillStyle = gr; x.fillRect(0, 0, 32, 32);
  const hp = new Float32Array(n * 3), hg = new THREE.BufferGeometry(); hg.setAttribute("position", new THREE.BufferAttribute(hp, 3));
  const heads = new THREE.Points(hg, new THREE.PointsMaterial({ size: 0.028, map: new THREE.CanvasTexture(c), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
  heads.userData.noClear = true; heads.frustumCulled = false; ln.add(heads);
  const syncHeads = () => { for (let i = 0; i < n; i++) hp.set([pos[i * 6], pos[i * 6 + 1], pos[i * 6 + 2]], i * 3); hg.attributes.position.needsUpdate = true; };
  return { g: ln, update: (f: number, on: number, dir?: THREE.Vector3) => { update(f, on, dir); syncHeads(); glow.intensity = on * (4 + 2 * Math.sin(f * 1.7)); } };
};
