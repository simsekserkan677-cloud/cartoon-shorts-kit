// Mitchell short · REAL AEROPLANES in metres, nose = +x, y = 0 = centre line of the fuselage:
//  martin(): the Martin bomber of 1921 (twin-engine biplane, open cockpits, box fuselage, twin rudders; span 22 m)
//  b25(): the North American B-25 "Mitchell" (slab-sided fuselage, glazed nose, twin fins; "MITCHELL" painted on the nose)
//  zero(): a small Japanese carrier plane of 1941, only seen far away
import * as THREE from "three";
import { Bag } from "./bag";
import { std } from "../../goddard/lib/set";
import { canvasTex } from "../../goddard/lib/paper";
import { starTex } from "./planes";

/** skin between rounded-box cross-sections: [x, centre y, half height, half width, squareness 2 (ellipse) … 6 (box)] */
export type Sec = [number, number, number, number, number];
export const loft = (secs: Sec[], seg = 36, caps = true) => { const pos: number[] = [], uv: number[] = [], idx: number[] = [], pw = (v: number, e: number) => Math.sign(v) * Math.pow(Math.abs(v), e);
  secs.forEach(([x, cy, h, w, n], i) => { for (let k = 0; k <= seg; k++) { const a = (k / seg) * Math.PI * 2; pos.push(x, cy + h * pw(Math.sin(a), 2 / n), w * pw(Math.cos(a), 2 / n)); uv.push(i / (secs.length - 1), k / seg); } });
  const R = seg + 1; for (let i = 0; i < secs.length - 1; i++) for (let k = 0; k < seg; k++) { const a = i * R + k; idx.push(a, a + R, a + 1, a + 1, a + R, a + R + 1); }
  if (caps) for (const e of [0, secs.length - 1]) { const c = pos.length / 3; pos.push(secs[e][0], secs[e][1], 0); uv.push(0, 0); for (let k = 0; k < seg; k++) { const a = e * R + k; if (e === 0) idx.push(c, a, a + 1); else idx.push(c, a + 1, a); } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g; };
/** a wing half (side = ±1) from the root at z0 to the tip: chord c0 → c1, thickness t (fraction of the chord), dihedral in m, sweep in m */
export const wing = (side: number, z0: number, z1: number, c0: number, c1: number, t: number, dih = 0, sweep = 0) => { const prof: [number, number][] = [[0.5, 0], [0.44, 0.42], [0.25, 0.86], [0, 1], [-0.25, 0.68], [-0.5, 0.04], [-0.25, -0.3], [0.1, -0.42], [0.4, -0.3]], n = prof.length, st = 9, pos: number[] = [], idx: number[] = [];
  for (let i = 0; i <= st; i++) { const u = i / st, k = u > 0.86 ? Math.sqrt(Math.max(0.02, 1 - ((u - 0.86) / 0.14) ** 2 * 0.92)) : 1, c = (c0 + (c1 - c0) * u) * k; for (const [px, py] of prof) pos.push(px * c - sweep * u, dih * u + py * c * t * 0.6, side * (z0 + (z1 - z0) * u)); }
  for (let i = 0; i < st; i++) for (let k = 0; k < n; k++) { const a = i * n + k, b = i * n + ((k + 1) % n); if (side < 0) idx.push(a, a + n, b, b, a + n, b + n); else idx.push(a, b, a + n, b, b + n, a + n); }
  const c = pos.length / 3; pos.push(-sweep, dih, side * z1); for (let k = 0; k < n; k++) { const a = st * n + k, b = st * n + ((k + 1) % n); if (side < 0) idx.push(a, c, b); else idx.push(a, b, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); const f = g.toNonIndexed(); f.computeVertexNormals(); return f; };
/** a spinning propeller: blades (they blur when `blur` > 0) and a pale disc */
export const propeller = (r: number, blades: number, col: string, spinner = 0.16) => { const g = new THREE.Group(), b = new Bag(), m = std(col, 0.45), y = std("#F2C64B", 0.45); for (let i = 0; i < blades; i++) { const a = (i / blades) * Math.PI * 2; b.box(0.05, r * 0.92, 0.2, m, [0, Math.cos(a) * r * 0.48, Math.sin(a) * r * 0.48], [a, 0.0, 0], 0.02); b.box(0.052, r * 0.09, 0.19, y, [0, Math.cos(a) * r * 0.955, Math.sin(a) * r * 0.955], [a, 0, 0], 0.02); } b.add(new THREE.SphereGeometry(spinner, 20, 14), std("#8C939B", 0.3, 0.7), [0.03, 0, 0], [0, 0, 0], [1.4, 1, 1]);
  const blade = b.build("propeller"); g.add(blade); const c = document.createElement("canvas"); c.width = c.height = 256; const x = c.getContext("2d")!, gr = x.createRadialGradient(128, 128, 10, 128, 128, 126); gr.addColorStop(0, "rgba(60,50,40,0.35)"); gr.addColorStop(0.85, "rgba(80,70,60,0.22)"); gr.addColorStop(0.9, "rgba(242,198,75,0.4)"); gr.addColorStop(0.97, "rgba(242,198,75,0.35)"); gr.addColorStop(1, "rgba(0,0,0,0)"); x.fillStyle = gr; x.fillRect(0, 0, 256, 256);
  const disc = new THREE.Mesh(new THREE.CircleGeometry(r, 48), new THREE.MeshBasicMaterial({ map: canvasTex(c), transparent: true, side: THREE.DoubleSide, depthWrite: false })); disc.rotation.y = Math.PI / 2; disc.position.x = 0.05; g.add(disc);
  return { g, spin: (a: number, blur = 1) => { g.rotation.x = a; disc.visible = blur > 0.3; blade.traverse((o) => { const q = o as THREE.Mesh; if (q.isMesh) q.visible = true; }); } }; };
export type Plane = { g: THREE.Group; spin: (a: number, blur?: number) => void };
const roundel = (red = true) => new THREE.MeshStandardMaterial({ map: starTex(red), roughness: 0.6, alphaTest: 0.5, side: THREE.DoubleSide });
const noClear = (g: THREE.Object3D) => g.traverse((m) => { m.userData.noClear = true; m.userData.zTol = 0.0004; });

/** cockpit wells of the Martin bomber (x of the well's centre, y of the rim, plane space): 0 = nose, 1 = pilots */
export const MARTIN_WELL = [{ x: 5.15, rim: 0.62 }, { x: 2.75, rim: 0.86 }];
export function martin(num = "7"): Plane {
  const od = std("#7C7A48", 0.7), odD = std("#5E5C36", 0.75), dope = std("#D9C48A", 0.75), wood = std("#A06A36", 0.5), black = std("#26241F", 0.6), steel = std("#A9B0B6", 0.35, 0.7), leather = std("#5A3420", 0.6), b = new Bag();
  // fuselage: plywood box, open wells in the deck
  const W = 1.24, side = (x0: number, x1: number, y0: number, y1a: number, y1b: number, w0: number, w1: number, m: THREE.Material) => { for (const s of [-1, 1]) { const p = [[x0, y0, s * w0 / 2], [x1, y0, s * w1 / 2], [x1, y1b, s * w1 / 2], [x0, y1a, s * w0 / 2]], t = -s * 0.05, g = new THREE.BufferGeometry(), v: number[] = []; const Q = (a: number[], bb: number[], c: number[], d: number[]) => { for (const q of [a, bb, c, a, c, d]) v.push(...q); }; const I = p.map(([a, h, z]) => [a, h, z + t]);
      if (s > 0) { Q(p[0], p[1], p[2], p[3]); Q(I[1], I[0], I[3], I[2]); Q(p[3], p[2], I[2], I[3]); } else { Q(p[1], p[0], p[3], p[2]); Q(I[0], I[1], I[2], I[3]); Q(p[2], p[3], I[3], I[2]); } g.setAttribute("position", new THREE.Float32BufferAttribute(v, 3)); g.computeVertexNormals(); b.add(g, m); } };
  side(4.4, 5.9, -0.95, 0.62, 0.62, W, 1.1, od); side(2.0, 4.4, -0.95, 0.86, 0.62, W, W, od); side(-6.6, 2.0, -0.95, 0.4, 0.86, 0.5, W, od);
  b.add(loft([[5.9, -0.17, 0.78, 0.55, 5], [6.15, -0.2, 0.7, 0.5, 4], [6.38, -0.24, 0.52, 0.38, 3], [6.5, -0.28, 0.2, 0.15, 2]]), od); b.box(12.5, 0.06, 0.5, odD, [-0.35, -0.94, 0]); b.box(4.0, 0.061, W - 0.06, odD, [3.9, -0.93, 0]);
  b.box(0.92, 0.06, W - 0.04, odD, [4.02, 0.665, 0], [0, 0, 0.1]); b.box(0.2, 0.055, 1.08, odD, [5.82, 0.6, 0]); b.box(8.0, 0.06, 0.86, odD, [-1.98, 0.655, 0], [0, 0, 0.0565]);
  // padded leather rims, windscreens, the panel, seats
  for (const [x0, x1, y] of [[4.52, 5.72, 0.64], [2.2, 3.5, 0.86]] as const) { for (const s of [-1, 1]) b.bar([x0, y, s * (W / 2 - 0.045)], [x1, y - (y > 0.8 ? 0.13 : 0), s * (W / 2 - 0.06)], 0.05, leather, 12); b.bar([x0, y, -W / 2 + 0.05], [x0, y, W / 2 - 0.05], 0.05, leather, 12); }
  b.box(0.1, 1.0, 1.1, leather, [2.12, 0.1, 0], [0, 0, 0], 0.04); b.box(0.1, 1.0, 1.05, leather, [4.46, -0.1, 0], [0, 0, 0], 0.04);
  // wings: two dope-and-olive planes, struts, wires
  const yT = 1.95, yB = -0.75; for (const s of [-1, 1]) { b.add(wing(s, 0, 11, 2.35, 2.2, 0.07), od, [0.9, yT, 0]); b.add(wing(s, 0.55, 10.8, 2.35, 2.2, 0.07), od, [0.9, yB, 0]);
    for (const z of [2.2, 5.6, 9.2]) for (const x of [0.25, 1.6]) b.bar([x, yB + 0.05, s * z], [x, yT, s * z], 0.05, wood, 10); for (const x of [0.3, 1.5]) b.bar([x, 0.6, s * 0.55], [x, yT, s * 0.9], 0.045, wood, 10);
    for (const [z0, z1] of [[2.2, 5.6], [5.6, 9.2]] as const) for (const x of [0.25, 1.6]) { b.bar([x, yB, s * z0], [x, yT, s * z1], 0.012, steel, 5); b.bar([x, yT, s * z0], [x, yB, s * z1], 0.012, steel, 5); }
    // engines in nacelles between the wings, wheels below
    b.add(loft([[-0.8, 0.35, 0.12, 0.1, 2], [0.0, 0.4, 0.42, 0.36, 3], [1.4, 0.42, 0.52, 0.42, 4], [2.35, 0.42, 0.5, 0.4, 4]], 28), odD, [0, 0, s * 2.2]); b.box(0.05, 0.8, 0.64, steel, [2.38, 0.42, s * 2.2]); for (let i = 0; i < 7; i++) b.box(0.052, 0.72, 0.018, black, [2.39, 0.42, s * 2.2 - 0.24 + i * 0.08]); for (let i = 0; i < 5; i++) b.bar([0.3 + i * 0.32, 0.86, s * 2.2 + 0.18], [0.24 + i * 0.32, 1.1, s * 2.2 + 0.24], 0.045, black, 10);
    for (const x of [0.2, 1.6]) b.bar([x, yB, s * 2.2], [1.0, -2.0, s * 2.2], 0.05, wood, 8); b.add(new THREE.TorusGeometry(0.42, 0.12, 14, 30), black, [1.0, -2.05, s * 2.2]); b.cyl(0.36, 0.36, 0.1, dope, [1.0, -2.05, s * 2.2], [Math.PI / 2, 0, 0], 24);
    b.add(wing(s, 0, 2.6, 1.5, 1.2, 0.06), od, [-6.1, 0.45, 0]); b.box(1.25, 1.75, 0.07, od, [-6.35, 1.0, s * 1.5], [0, 0, 0], 0.03); for (const [k, c] of [[0, "#2B4A8C"], [1, "#F6F3EA"], [2, "#D23B30"]] as const) b.box(0.24, 1.7, 0.085, std(c, 0.7), [-7.08 - k * 0.24, 1.0, s * 1.5]); }
  const star = roundel(); for (const s of [-1, 1]) { b.cyl(0.85, 0.85, 0.006, star, [0.9, yT + 0.18, s * 8.4], [0, -Math.PI / 2, 0], 40); b.cyl(0.85, 0.85, 0.006, star, [0.9, yB - 0.1, s * 8.4], [0, -Math.PI / 2, 0], 40); }
  const c = document.createElement("canvas"); c.width = 512; c.height = 256; const x = c.getContext("2d")!; x.fillStyle = "#F6F3EA"; x.font = "210px Oswald"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(num, 256, 138); const nt = canvasTex(c); for (const s of [-1, 1]) { const p = new THREE.PlaneGeometry(1.7, 0.85); b.add(p, new THREE.MeshStandardMaterial({ map: nt, alphaTest: 0.4, roughness: 0.7 }), [3.35, -0.18, s * (W / 2 + 0.012)], [0, s > 0 ? 0 : Math.PI, 0]); }
  b.bar([-6.4, -0.95, 0], [-6.7, -1.75, 0], 0.05, wood, 8);
  const g = b.build("bomber"), props = [-1, 1].map((s) => { const p = propeller(1.45, 2, "#8A5A30"); p.g.position.set(2.62, 0.42, s * 2.2); g.add(p.g); return p; }); noClear(g);
  return { g, spin: (a, k) => props.forEach((p, i) => p.spin(a + i, k)) };
}

/** height of the fuselage centre above the ground when a B-25 stands on its wheels */
export const B25_Y = 2.35;
export function b25(name = "MITCHELL"): Plane {
  const od = std("#737A48", 0.55, 0.1), grey = std("#B4BABD", 0.5, 0.15), glass = std("#A9D3E8", 0.08, 0.25, { emissive: "#7FB6D2", emissiveIntensity: 0.18 }), frame = std("#4E5434", 0.6), black = std("#24262A", 0.6), steel = std("#B9C0C6", 0.3, 0.8), tire = std("#2A2A2E", 0.85), b = new Bag();
  b.add(loft([[-8.4, 0.55, 0.12, 0.1, 2], [-7.4, 0.5, 0.45, 0.4, 3], [-4.6, 0.25, 0.85, 0.66, 4], [-1.6, 0.05, 1.08, 0.72, 5], [2.4, 0, 1.08, 0.72, 5], [4.6, -0.08, 0.98, 0.7, 4.6], [5.7, -0.2, 0.84, 0.64, 4]], 48), od);
  b.add(loft([[5.7, -0.2, 0.838, 0.638, 4], [6.5, -0.28, 0.72, 0.56, 3.2], [7.1, -0.36, 0.5, 0.41, 2.6], [7.4, -0.42, 0.2, 0.18, 2]], 40), glass);
  for (const [x, h, w, y] of [[5.72, 0.86, 0.66, -0.2], [6.5, 0.735, 0.575, -0.28], [7.08, 0.52, 0.43, -0.355]] as const) { const t = loft([[x - 0.035, y, h, w, 3.6], [x + 0.035, y, h, w, 3.6]], 40); b.add(t, frame); } for (const a of [0.5, 1.2, 1.94, 2.64]) b.bar([5.75, -0.2 + 0.82 * Math.sin(a), 0.63 * Math.cos(a) * 1.02], [7.1, -0.35 + 0.5 * Math.sin(a), 0.42 * Math.cos(a)], 0.03, frame, 8);
  b.add(loft([[1.9, 0.98, 0.15, 0.5, 3], [2.5, 1.06, 0.5, 0.56, 3], [3.4, 1.0, 0.55, 0.56, 3], [4.3, 0.8, 0.18, 0.5, 3]], 32), glass); for (const [x, h] of [[2.45, 0.52], [2.95, 0.55], [3.45, 0.56], [3.9, 0.4]] as const) b.add(loft([[x - 0.03, 1.04 - (x > 3.6 ? 0.1 : 0), h, 0.575, 3], [x + 0.03, 1.04 - (x > 3.6 ? 0.1 : 0), h, 0.575, 3]], 32), frame);
  b.add(new THREE.SphereGeometry(0.55, 28, 18), glass, [-2.6, 1.1, 0]); b.bar([-2.7, 1.3, 0.12], [-4.0, 1.6, 0.12], 0.04, black, 8); b.bar([-2.7, 1.3, -0.12], [-4.0, 1.6, -0.12], 0.04, black, 8);
  for (const s of [-1, 1]) { b.add(wing(s, 0.5, 10.3, 3.0, 1.5, 0.15, 0.55, 0.25), od, [0.7, 0.05, 0]); b.cyl(1.05, 1.05, 0.006, roundel(false), [0.55, 0.62, s * 7.6], [0, -Math.PI / 2, 0], 40);
    b.add(loft([[-2.6, 0.1, 0.15, 0.12, 2], [-1.4, 0.08, 0.55, 0.45, 2.6], [0.8, 0, 0.78, 0.68, 2.4], [2.2, 0, 0.8, 0.74, 2.2], [2.9, 0, 0.7, 0.66, 2.1]], 36), od, [0.4, 0.05, s * 2.75]); b.cyl(0.62, 0.62, 0.12, black, [3.32, 0.05, s * 2.75], [0, 0, Math.PI / 2], 32); for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2; b.cyl(0.09, 0.09, 0.16, steel, [3.36, 0.05 + Math.cos(a) * 0.38, s * 2.75 + Math.sin(a) * 0.38], [0, 0, Math.PI / 2], 10); } b.add(new THREE.TorusGeometry(0.67, 0.055, 12, 40), frame, [3.32, 0.05, s * 2.75], [0, Math.PI / 2, 0]);
    b.bar([1.0, -0.6, s * 2.75], [1.0, -1.75, s * 2.75], 0.1, steel, 14); b.add(new THREE.TorusGeometry(0.42, 0.19, 16, 34), tire, [1.0, -B25_Y + 0.61, s * 2.75 + s * 0.02]); b.cyl(0.33, 0.33, 0.2, grey, [1.0, -B25_Y + 0.61, s * 2.77], [Math.PI / 2, 0, 0], 24);
    b.add(wing(s, 0, 3.3, 1.7, 1.4, 0.12), od, [-7.5, 0.72, 0]); b.add(loft([[-8.75, 1.15, 1.15, 0.05, 2.6], [-8.0, 1.2, 1.3, 0.09, 2.6], [-7.2, 1.0, 0.85, 0.09, 2.4], [-6.8, 0.85, 0.35, 0.04, 2]], 30), od, [0, 0, s * 3.25]); }
  b.bar([5.2, -0.95, 0], [5.2, -1.9, 0], 0.08, steel, 12); b.add(new THREE.TorusGeometry(0.3, 0.14, 14, 30), tire, [5.2, -B25_Y + 0.44, 0]); b.cyl(0.24, 0.24, 0.16, grey, [5.2, -B25_Y + 0.44, 0], [Math.PI / 2, 0, 0], 20);
  // the name on both sides of the nose, white with a dark edge (raised 1.5 cm off the slab side)
  const c = document.createElement("canvas"); c.width = 2048; c.height = 440; const x = c.getContext("2d")!; x.font = "360px Oswald"; x.textAlign = "center"; x.textBaseline = "middle"; x.lineJoin = "round"; x.lineWidth = 34; x.strokeStyle = "#23261A"; x.strokeText(name, 1024, 236, 1980); x.fillStyle = "#FFFDF4"; x.fillText(name, 1024, 236, 1980); const nt = canvasTex(c);
  for (const s of [-1, 1]) { const p = new THREE.PlaneGeometry(2.36, 0.507); b.add(p, new THREE.MeshStandardMaterial({ map: nt, alphaTest: 0.35, roughness: 0.6, emissive: "#ffffff", emissiveMap: nt, emissiveIntensity: 0.25 }), [4.46, 0.0, s * 0.722], [0, (s > 0 ? 0 : Math.PI) + s * 0.03, 0]); b.cyl(0.5, 0.5, 0.006, roundel(false), [-4.0, 0.22, s * 0.735], [Math.PI / 2, 0, 0], 36); }
  const g = b.build("b25"), props = [-1, 1].map((s) => { const p = propeller(1.7, 3, "#2A2C30", 0.18); p.g.position.set(3.62, 0.05, s * 2.75); g.add(p.g); return p; }); noClear(g);
  return { g, spin: (a, k) => props.forEach((p, i) => p.spin(a + i, k)) };
}

export function zero(): Plane { const w = std("#C9CFC6", 0.5, 0.1), red = std("#C8281E", 0.6), black = std("#22242A", 0.6), glass = std("#9CC6D8", 0.1, 0.3), b = new Bag();
  b.add(loft([[-4.5, 0.25, 0.06, 0.05, 2], [-3, 0.15, 0.4, 0.3, 2], [0, 0, 0.65, 0.5, 2], [2.6, 0, 0.62, 0.55, 2]], 24), w); b.add(loft([[2.6, 0, 0.62, 0.56, 2], [3.4, 0, 0.6, 0.55, 2], [3.6, 0, 0.42, 0.4, 2]], 24), black); b.add(loft([[-1.2, 0.55, 0.05, 0.1, 2], [0.2, 0.62, 0.42, 0.3, 2], [1.4, 0.55, 0.08, 0.2, 2]], 20), glass);
  for (const s of [-1, 1]) { b.add(wing(s, 0.2, 6, 2.4, 1.2, 0.12, 0.5), w, [0.8, -0.3, 0]); b.cyl(0.72, 0.72, 0.02, red, [0.8, 0.22, s * 4.2], [0, 0, 0], 26); b.cyl(0.72, 0.72, 0.02, red, [0.8, -0.16, s * 4.2], [0, 0, 0], 26); b.add(wing(s, 0, 2.2, 1.2, 0.8, 0.1), w, [-3.9, 0.3, 0]); b.cyl(0.4, 0.4, 0.02, red, [-2.2, 0.2, s * 0.36], [Math.PI / 2, 0, 0], 20); }
  b.add(loft([[-4.6, 1.0, 0.6, 0.04, 2.4], [-3.9, 0.95, 0.8, 0.06, 2.4], [-3.2, 0.6, 0.3, 0.03, 2]], 18), w); const g = b.build("zero"), p = propeller(1.45, 3, "#333333", 0.18); p.g.position.set(3.65, 0, 0); g.add(p.g); noClear(g); return { g, spin: p.spin }; }
