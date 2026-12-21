// Goddard short · SET HELPERS shared by the places: rooms, windows with daylight, gears, light shafts, dust motes, papers.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { canvasTex } from "./paper";

export const rbox = (w: number, h: number, d: number, r = 0.02) => new RoundedBoxGeometry(w, h, d, 2, Math.min(r, Math.min(w, h, d) * 0.45));
export const std = (color: string, rough = 0.6, metal = 0, o: Partial<THREE.MeshStandardMaterialParameters> = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...o });
export const mesh = (g: THREE.BufferGeometry, m: THREE.Material, at: [number, number, number] = [0, 0, 0], parent?: THREE.Object3D, rot?: [number, number, number]) => {
  const o = new THREE.Mesh(g, m); o.position.set(...at); if (rot) o.rotation.set(...rot); o.castShadow = true; o.receiveShadow = true; parent?.add(o); return o;
};
export const rand = (s: number) => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

/** a toothed gear lying in the XY plane (axis z), radius r, n teeth, thickness t */
export const gearGeo = (r: number, n: number, t: number, hole = 0.25) => {
  const s = new THREE.Shape(), d = r * 0.12;
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * Math.PI * 2, a1 = ((i + 0.25) / n) * Math.PI * 2, a2 = ((i + 0.5) / n) * Math.PI * 2, a3 = ((i + 0.75) / n) * Math.PI * 2;
    const p = (a: number, rr: number) => [Math.cos(a) * rr, Math.sin(a) * rr] as [number, number];
    if (i === 0) s.moveTo(...p(a0, r - d)); s.lineTo(...p(a1, r + d * 0.2)); s.lineTo(...p(a2, r + d * 0.2)); s.lineTo(...p(a3, r - d)); s.lineTo(...p(((i + 1) / n) * Math.PI * 2, r - d));
  }
  const h = new THREE.Path(); h.absarc(0, 0, r * hole, 0, Math.PI * 2, true); s.holes.push(h);
  for (let k = 0; k < 5; k++) { const a = (k / 5) * Math.PI * 2, c = new THREE.Path(); c.absarc(Math.cos(a) * r * 0.58, Math.sin(a) * r * 0.58, r * 0.16, 0, Math.PI * 2, true); s.holes.push(c); }
  const g = new THREE.ExtrudeGeometry(s, { depth: t, bevelEnabled: true, bevelThickness: t * 0.15, bevelSize: r * 0.015, bevelSegments: 2, curveSegments: 6 }); g.translate(0, 0, -t / 2); return g;
};

/** a window opening glowing with daylight: frame, mullions, bright panes (emissive) */
export const daylightWindow = (w: number, h: number, o: { frame?: string; panes?: [number, number]; glow?: number; sky?: string; arch?: boolean } = {}) => {
  const g = new THREE.Group(), [nx, ny] = o.panes ?? [3, 4], fm = std(o.frame ?? "#3B3F45", 0.55, 0.3);
  const c = document.createElement("canvas"); c.width = 256; c.height = 512; const x = c.getContext("2d")!;
  const gr = x.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, o.sky ?? "#DDEFFF"); gr.addColorStop(1, "#FFF6E2"); x.fillStyle = gr; x.fillRect(0, 0, 256, 512);
  const pane = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: canvasTex(c), toneMapped: false, color: new THREE.Color(1, 1, 1).multiplyScalar(o.glow ?? 1.25) }));
  g.add(pane);
  const bar = 0.05;
  for (let i = 0; i <= nx; i++) mesh(new THREE.BoxGeometry(bar, h + bar, 0.084), fm, [-w / 2 + (w * i) / nx, 0, 0.032], g);   // 2 mm proud of the rails: no z-fight
  for (let j = 0; j <= ny; j++) mesh(new THREE.BoxGeometry(w + bar, bar, 0.08), fm, [0, -h / 2 + (h * j) / ny, 0.03], g);
  mesh(new THREE.BoxGeometry(w + 0.3, 0.12, 0.25), std("#6A5E52", 0.7), [0, -h / 2 - 0.06, 0.08], g);   // sill
  return g;
};

/** soft light shafts from a window: additive translucent slabs leaning in the light direction (with drifting dust) */
export const lightShaft = (w: number, h: number, len: number, color = "#FFE9B8", strength = 0.16) => {
  const c = document.createElement("canvas"); c.width = 64; c.height = 256; const x = c.getContext("2d")!;
  const g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.fillRect(0, 0, 64, 256);
  const side = x.createLinearGradient(0, 0, 64, 0); side.addColorStop(0, "rgba(0,0,0,1)"); side.addColorStop(0.2, "rgba(0,0,0,0)"); side.addColorStop(0.8, "rgba(0,0,0,0)"); side.addColorStop(1, "rgba(0,0,0,1)");
  x.globalCompositeOperation = "destination-out"; x.fillStyle = side; x.fillRect(0, 0, 64, 256);
  const t = canvasTex(c), m = new THREE.MeshBasicMaterial({ map: t, color, transparent: true, opacity: strength, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false });
  const grp = new THREE.Group();
  for (let i = 0; i < 3; i++) { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, len), m); p.position.set(0, -len / 2, (i - 1) * h * 0.3); p.rotation.y = (i - 1) * 0.5; grp.add(p); }
  return grp;
};

/** drifting dust motes inside a box (few, big, slow: known_errors "twinkling motes") */
export const motes = (n: number, box: [number, number, number], center: [number, number, number], seed = 1) => {
  const pos = new Float32Array(n * 3), geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const c = document.createElement("canvas"); c.width = c.height = 32; const x = c.getContext("2d")!; const gr = x.createRadialGradient(16, 16, 0, 16, 16, 16); gr.addColorStop(0, "rgba(255,250,235,1)"); gr.addColorStop(1, "rgba(255,250,235,0)"); x.fillStyle = gr; x.fillRect(0, 0, 32, 32);
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.025, map: canvasTex(c), transparent: true, opacity: 0.7, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }));
  const update = (f: number) => { for (let i = 0; i < n; i++) { const t = f / 30;
    pos[i * 3] = center[0] + (rand(seed + i) - 0.5) * box[0] + 0.15 * Math.sin(t * 0.3 + i);
    pos[i * 3 + 1] = center[1] + ((rand(seed + i * 2) + t * 0.01 * (0.5 + rand(i))) % 1 - 0.5) * box[1];
    pos[i * 3 + 2] = center[2] + (rand(seed + i * 3) - 0.5) * box[2] + 0.1 * Math.cos(t * 0.25 + i * 2); }
    geo.attributes.position.needsUpdate = true; };
  update(0); return { pts, update };
};

/** a stack of folded newspapers (top sheet can carry a page texture) */
export const paperStack = (n: number, w: number, d: number, sheet: THREE.Material, side: THREE.Material, seed = 1) => {
  const g = new THREE.Group(), h = 0.012;
  for (let i = 0; i < n; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [side, side, sheet, side, side, side]); m.position.set((rand(seed + i) - 0.5) * 0.04, h / 2 + i * h, (rand(seed * 3 + i) - 0.5) * 0.04); m.rotation.y = (rand(seed * 7 + i) - 0.5) * 0.12; m.castShadow = m.receiveShadow = true; g.add(m); }
  return g;
};

/** a room shell: floor, walls with a wainscot, ceiling (open towards +z if `open`) */
export const room = (o: { w: number; d: number; h: number; floor: THREE.Material; wall: THREE.Material; wainscot?: THREE.Material; wainH?: number; ceil?: THREE.Material; skip?: ("front" | "back" | "left" | "right")[] }) => {
  const g = new THREE.Group(), { w, d, h } = o;
  const fl = mesh(new THREE.PlaneGeometry(w, d), o.floor, [0, 0, 0], g, [-Math.PI / 2, 0, 0]); fl.castShadow = false;
  const walls: [string, [number, number, number], number, number][] = [["back", [0, h / 2, -d / 2], 0, w], ["front", [0, h / 2, d / 2], Math.PI, w], ["left", [-w / 2, h / 2, 0], Math.PI / 2, d], ["right", [w / 2, h / 2, 0], -Math.PI / 2, d]];
  for (const [name, p, ry, len] of walls) {
    if (o.skip?.includes(name as "back")) continue;
    const wm = mesh(new THREE.PlaneGeometry(len, h), o.wall, p, g, [0, ry, 0]); wm.castShadow = false;
    if (o.wainscot) { const wh = o.wainH ?? 1.0, n = new THREE.Vector3(Math.sin(ry), 0, Math.cos(ry));
      // side walls stop short of the corners: overlapping panels and rails there share faces and z-fight (QC ZFIGHT, PLAN §11h.2)
      const side = Math.abs(Math.sin(ry)) > 0.5, L = side ? len - 0.2 : len, L2 = side ? len - 0.2 : len;
      mesh(new THREE.BoxGeometry(L, wh, 0.04), o.wainscot, [p[0] + n.x * 0.02, wh / 2, p[2] + n.z * 0.02], g, [0, ry, 0]);
      mesh(new THREE.BoxGeometry(L2, 0.06, 0.08), o.wainscot, [p[0] + n.x * 0.04, wh + (side ? 0.002 : 0), p[2] + n.z * 0.04], g, [0, ry, 0]); }
  }
  if (o.ceil) { const c = mesh(new THREE.PlaneGeometry(w, d), o.ceil, [0, h, 0], g, [Math.PI / 2, 0, 0]); c.castShadow = false; }
  return g;
};

/** a wall chalkboard: wooden frame, slate with a chalk drawing, chalk tray with chalk and an eraser */
export const chalkBoard = (tex: THREE.Texture, w: number, h: number) => {
  const g = new THREE.Group(), wood = std("#6B4527", 0.55);
  const slate = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95, emissive: "#ffffff", emissiveMap: tex, emissiveIntensity: 0.22 }));
  slate.position.z = 0.03; slate.receiveShadow = true; g.add(slate);
  mesh(rbox(w + 0.16, h + 0.16, 0.05, 0.02), wood, [0, 0, 0], g);
  mesh(rbox(w + 0.1, 0.05, 0.12, 0.015), wood, [0, -h / 2 - 0.06, 0.07], g);
  for (let i = 0; i < 3; i++) mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.09, 8), std(["#F6F4EC", "#F2D7A0", "#BFE0F5"][i], 0.9), [-w * 0.3 + i * 0.12, -h / 2 - 0.02, 0.09], g, [0, 0, Math.PI / 2]);
  mesh(rbox(0.16, 0.04, 0.06, 0.01), std("#3C3A44", 0.9), [w * 0.3, -h / 2 - 0.015, 0.09], g);
  return g;
};

/** a 1920s typewriter: black body, three rows of round keys, platen with a sheet */
export const typewriter = (sheet?: THREE.Material) => {
  const g = new THREE.Group(), body = std("#16171B", 0.28, 0.35), chrome = std("#D7DADE", 0.25, 0.9), keyTop = std("#F3EFE4", 0.5);
  mesh(rbox(0.38, 0.1, 0.3, 0.03), body, [0, 0.05, 0], g);
  mesh(rbox(0.34, 0.12, 0.12, 0.03), body, [0, 0.14, -0.08], g, [-0.35, 0, 0]);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) { const k = mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.012, 12), keyTop, [-0.15 + i * 0.037 + r * 0.01, 0.105 + r * 0.02, 0.1 - r * 0.035], g); k.castShadow = false;
    mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.009, 12), chrome, [k.position.x, k.position.y - 0.005, k.position.z], g); }
  mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.44, 20), body, [0, 0.22, -0.13], g, [0, 0, Math.PI / 2]);
  for (const s of [-1, 1]) mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.03, 16), chrome, [s * 0.235, 0.22, -0.13], g, [0, 0, Math.PI / 2]);
  mesh(new THREE.BoxGeometry(0.06, 0.012, 0.012), chrome, [-0.26, 0.24, -0.11], g);
  if (sheet) { const p = mesh(new THREE.PlaneGeometry(0.21, 0.24), sheet, [0, 0.33, -0.15], g, [-0.25, 0, 0]); p.castShadow = true; }
  return g;
};
/** a candlestick telephone */
export const candlestickPhone = () => {
  const g = new THREE.Group(), m = std("#141416", 0.25, 0.4), br = std("#C29A4A", 0.3, 0.85);
  mesh(new THREE.CylinderGeometry(0.055, 0.07, 0.03, 24), m, [0, 0.015, 0], g);
  mesh(new THREE.CylinderGeometry(0.012, 0.016, 0.26, 12), m, [0, 0.16, 0], g);
  mesh(new THREE.CylinderGeometry(0.035, 0.02, 0.05, 20), m, [0, 0.3, 0.02], g, [0.9, 0, 0]);
  mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.06, 6), br, [0.02, 0.24, 0], g, [0, 0, 0.6]);
  const ear = mesh(new THREE.CylinderGeometry(0.018, 0.012, 0.09, 14), m, [0.045, 0.21, 0], g); ear.rotation.z = 0.05;
  return g;
};
/** a soft smoke wisp (rises and sways): sprites with a blob texture */
export const smoke = (n = 7) => {
  const c = document.createElement("canvas"); c.width = c.height = 64; const x = c.getContext("2d")!; const gr = x.createRadialGradient(32, 32, 2, 32, 32, 30); gr.addColorStop(0, "rgba(255,255,255,0.9)"); gr.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = gr; x.fillRect(0, 0, 64, 64);
  const t = canvasTex(c), g = new THREE.Group(), sp: THREE.Sprite[] = [];
  for (let i = 0; i < n; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, color: "#ECE8E4", transparent: true, depthWrite: false, opacity: 0.5 })); g.add(s); sp.push(s); }
  const update = (f: number) => sp.forEach((s, i) => { const u = (((f / 70 + i / n) % 1) + 1) % 1; s.position.set(0.03 * Math.sin(u * 7 + i) + u * 0.05, u * 0.45, 0.02 * Math.cos(u * 5 + i)); s.scale.setScalar(0.03 + u * 0.12); (s.material as THREE.SpriteMaterial).opacity = 0.45 * Math.min(1, u * 6) * (1 - u); });
  update(0); return { g, update };
};
/** a mug */
export const mug = (color: string) => { const g = new THREE.Group(), m = std(color, 0.35); mesh(new THREE.CylinderGeometry(0.045, 0.04, 0.1, 24, 1, true), m, [0, 0.05, 0], g); mesh(new THREE.CircleGeometry(0.04, 20), std("#3B2416", 0.2), [0, 0.085, 0], g, [-Math.PI / 2, 0, 0]);
  mesh(new THREE.CircleGeometry(0.04, 20), m, [0, 0.001, 0], g, [-Math.PI / 2, 0, 0]); mesh(new THREE.TorusGeometry(0.025, 0.007, 8, 16), m, [0.05, 0.05, 0], g); return g; };
/** a coat stand with hats on its hooks */
export const coatStand = (hat?: THREE.Object3D) => { const g = new THREE.Group(), w = std("#4A2E1C", 0.5);
  mesh(new THREE.CylinderGeometry(0.025, 0.03, 1.8, 12), w, [0, 0.9, 0], g); for (let i = 0; i < 3; i++) mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.4, 8), w, [Math.cos(i * 2.1) * 0.15, 0.06, Math.sin(i * 2.1) * 0.15], g, [Math.sin(i * 2.1) * 1.2, 0, -Math.cos(i * 2.1) * 1.2]);
  for (let i = 0; i < 4; i++) mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.18, 8), w, [Math.cos(i * 1.57) * 0.07, 1.68, Math.sin(i * 1.57) * 0.07], g, [Math.sin(i * 1.57) * 0.9, 0, -Math.cos(i * 1.57) * 0.9]);
  if (hat) { hat.position.set(0.1, 1.72, 0); g.add(hat); } return g; };
