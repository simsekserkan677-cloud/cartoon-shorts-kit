// Mitchell short · THE BATTLESHIP: a German dreadnought of 1911 in real metres (167 × 28.5 m, the Helgoland class: six twin turrets in a
// hexagon, three funnels close together, two pole masts), light grey with teak decks. Bow = +x, y = 0 = waterline.
// The same model is the 1.3 m wooden-stand model on the Navy's table (scaled down) and the real target at sea.
import * as THREE from "three";
import { Bag } from "./bag";
import { std } from "../../goddard/lib/set";
import { canvasTex } from "../../goddard/lib/paper";

export const SHIP_L = 167, SHIP_B = 28.5;
const deckTex = () => { const c = document.createElement("canvas"); c.width = 1024; c.height = 256; const x = c.getContext("2d")!; x.fillStyle = "#C39A62"; x.fillRect(0, 0, 1024, 256);
  for (let j = 0; j < 32; j++) for (let i = 0; i < 9; i++) { const v = Math.sin(j * 91.7 + i * 37.3) * 0.5 + 0.5; x.fillStyle = `rgba(${v > 0.5 ? "255,226,170" : "96,58,24"},${0.05 + 0.13 * v})`; x.fillRect(i * 128 - (j % 3) * 42, j * 8, 126, 7); }
  x.fillStyle = "rgba(60,34,14,0.75)"; for (let j = 0; j <= 32; j++) x.fillRect(0, j * 8, 1024, 1.2); const t = canvasTex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(9, 5); return t; };
/** half breadth of the deck (0..1) along the ship, u = -1 stern … 1 bow */
const shape = (u: number) => (u > 0 ? Math.pow(Math.max(0, 1 - Math.pow(u, 2.3)), 0.72) : Math.pow(Math.max(0, 1 - Math.pow(-u, 4.2)), 0.6));
const deckY = (u: number) => 6.2 + 2.6 * Math.max(0, u) ** 2 + 0.4 * Math.max(0, -u) ** 2;
/** deck height (m) at x, for figures and cameras */
export const shipDeck = (x: number) => deckY(x / (SHIP_L / 2));

export type ShipOpts = { hull?: string; upper?: string; boot?: string; metal?: number; rails?: boolean; flag?: THREE.Material | null };
export function battleship(o: ShipOpts = {}) {
  const hullM = std(o.hull ?? "#8C98A4", 0.55, 0.15), up = std(o.upper ?? "#A9B4BE", 0.5, 0.12), dark = std("#5A646F", 0.5, 0.3), boot = std(o.boot ?? "#8E2F2A", 0.7), black = std("#23262B", 0.6, 0.2), brass = std("#C99A3E", 0.3, 0.8), white = std("#E8ECEF", 0.6), glass = std("#1D2A38", 0.15, 0.4);
  const teak = new THREE.MeshStandardMaterial({ map: deckTex(), roughness: 0.75 }), b = new Bag(), L2 = SHIP_L / 2, B2 = SHIP_B / 2;
  for (const m of [hullM, boot, black]) m.side = THREE.DoubleSide;
  // --- hull: lofted plates between the levels keel / boot top / main strake / deck, both sides
  const N = 72, us = Array.from({ length: N + 1 }, (_, i) => -Math.cos((i / N) * Math.PI));
  const lev: [number, (u: number) => number][] = [[-7, () => 0.62], [0.0, () => 0.93], [1.4, () => 0.965]];
  const strip = (y0: (u: number) => number, k0: number, y1: (u: number) => number, k1: number, m: THREE.Material) => { for (const s of [-1, 1]) { const pos: number[] = [], idx: number[] = [], uv: number[] = [];
      us.forEach((u, i) => { const rake0 = u > 0.9 ? (u - 0.9) * 10 * -0.01 * L2 * 0 : 0, h = shape(u) * B2; pos.push(u * L2 + rake0, y0(u), s * h * k0, u * L2, y1(u), s * h * k1); uv.push(i / N * 20, 0, i / N * 20, 1); });
      for (let i = 0; i < N; i++) { const a = i * 2; if (s > 0) idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); else idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); b.add(g, m); } };
  strip(() => lev[0][0], 0.62, () => 0, 0.93, boot); strip(() => 0, 0.93, () => 1.0, 0.955, black); strip(() => 1.0, 0.955, (u) => deckY(u), 1, hullM); strip((u) => deckY(u), 1, (u) => deckY(u) + 0.9, 1.0, hullM);   // low bulwark
  { const s = new THREE.Shape(); us.forEach((u, i) => (i ? s.lineTo(u * L2, shape(u) * B2 * 0.998) : s.moveTo(u * L2, 0))); [...us].reverse().forEach((u) => s.lineTo(u * L2, -shape(u) * B2 * 0.998));
    const g = new THREE.ShapeGeometry(s, 1); const p = g.attributes.position; const pos: number[] = [], uv: number[] = [], idx: number[] = [];   // deck as strips so it follows the sheer
    void p; us.forEach((u) => { const h = shape(u) * B2 * 0.998; pos.push(u * L2, deckY(u), -h, u * L2, deckY(u), h); uv.push((u * L2) / 18, -h / 9, (u * L2) / 18, h / 9); }); for (let i = 0; i < N; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    const d = new THREE.BufferGeometry(); d.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); d.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); d.setIndex(idx); d.computeVertexNormals(); b.add(d, teak); }
  // armour belt line, portholes, casemate guns, anchors
  for (const s of [-1, 1]) {
    for (let i = 0; i < 46; i++) { const u = -0.86 + (i / 45) * 1.7, h = shape(u) * B2; if (Math.abs(u) < 0.42 && i % 1 === 0) continue; b.cyl(0.42, 0.42, 0.3, black, [u * L2, deckY(u) - 2.2, s * (h * 0.985)], [Math.PI / 2, 0, 0], 10); }
    for (let i = 0; i < 7; i++) { const u = -0.36 + i * 0.12, h = shape(u) * B2; b.cyl(1.5, 1.5, 3, up, [u * L2, 3.7, s * (h * 0.94)], [0, 0, 0], 16); b.bar([u * L2, 3.8, s * h], [u * L2 + (u >= 0 ? 2.4 : -2.4), 4.1, s * (h + 5)], 0.28, dark, 10); }
    b.box(3, 2.2, 0.5, black, [L2 * 0.88, 6.2, s * shape(0.88) * B2 * 1.0], [0, s * 0.5, 0]); }
  // --- turrets: barbette, faceted gun house, two barrels with a slight elevation
  const turret = (x: number, z: number, y: number, ry: number) => { const s = new THREE.Shape(); [[-5.2, -3.6], [-3.4, -4.9], [3.0, -4.6], [5.4, -2.6], [5.4, 2.6], [3.0, 4.6], [-3.4, 4.9], [-5.2, 3.6]].forEach(([a, c], i) => (i ? s.lineTo(a, c) : s.moveTo(a, c)));
    const g = new THREE.ExtrudeGeometry(s, { depth: 3.0, bevelEnabled: true, bevelSize: 0.35, bevelThickness: 0.35, bevelSegments: 2 }); g.rotateX(-Math.PI / 2); const P = (px: number, py: number, pz: number): [number, number, number] => [x + Math.cos(ry) * px + Math.sin(ry) * pz, y + py, z - Math.sin(ry) * px + Math.cos(ry) * pz];
    b.cyl(5.0, 5.2, 2.6, up, [x, y + 1.0, z], [0, 0, 0], 32); b.add(g, up, [x, y + 2.5, z], [0, ry, 0]); b.box(2, 0.5, 5.6, dark, P(-1.5, 6.1, 0), [0, ry, 0]);
    for (const k of [-1.5, 1.5]) { b.bar(P(4.6, 4.0, k), P(9.0, 4.25, k), 0.72, dark, 14); b.bar(P(9.0, 4.25, k), P(16.5, 4.7, k), 0.46, dark, 14); b.bar(P(16.2, 4.68, k), P(16.9, 4.72, k), 0.58, dark, 14); } };
  turret(52, 0, shipDeck(52), 0); turret(-54, 0, shipDeck(-54), Math.PI);
  for (const s of [-1, 1]) { turret(25, s * 8.4, shipDeck(25), s * -0.12); turret(-26, s * 8.4, shipDeck(-26), Math.PI + s * 0.12); }
  // --- superstructure: conning tower and bridge, funnels, boats, searchlights, masts
  const D = 6.2;
  b.box(40, 3.2, 9, up, [0, D + 1.6, 0], [0, 0, 0], 0.8); b.box(41, 0.35, 10.6, teak, [0, D + 3.4, 0]);
  b.cyl(3.6, 3.8, 6, up, [38, D + 3, 0], [0, 0, 0], 24); b.cyl(4.2, 4.2, 0.5, dark, [38, D + 6.2, 0], [0, 0, 0], 24); b.box(8, 3, 13, up, [33, D + 5, 0], [0, 0, 0], 0.5); b.box(8.6, 0.35, 15, dark, [33, D + 6.6, 0]); b.box(5, 2.4, 8, up, [32.5, D + 8, 0], [0, 0, 0], 0.4); b.box(5.8, 0.3, 9, dark, [32.5, D + 9.4, 0]);
  for (let i = 0; i < 7; i++) b.box(0.2, 0.9, 0.95, glass, [35.05, D + 8.3, -3.2 + i * 1.07]);
  b.box(9, 3.2, 10, up, [-34, D + 5, 0], [0, 0, 0], 0.5); b.box(9.6, 0.3, 11.4, dark, [-34, D + 6.75, 0]);
  for (const x of [13, 2, -9]) { b.cyl(2.7, 2.9, 15, up, [x, D + 10.5, 0], [0, 0, 0], 28); b.cyl(3.05, 3.05, 0.9, dark, [x, D + 15.2, 0], [0, 0, 0], 28); b.cyl(2.85, 2.85, 1.7, black, [x, D + 17.4, 0], [0, 0, 0], 28); b.cyl(3.3, 3.5, 1.2, dark, [x, D + 4.2, 0], [0, 0, 0], 28);
    for (const s of [-1, 1]) { b.bar([x, D + 14, s * 2.8], [x + 6, D + 4, s * 6], 0.06, black); b.bar([x, D + 14, s * 2.8], [x - 5, D + 4, s * 6], 0.06, black); b.bar([x - 3.05, D + 4, s * 0.4], [x - 2.98, D + 17, s * 0.4], 0.07, dark); } }
  for (const [x, h] of [[27.5, 40], [-23, 36]] as const) { b.cyl(0.35, 0.7, h, up, [x, D + h / 2 + 2, 0], [0, 0, 0], 14); b.cyl(1.7, 1.2, 1.8, up, [x, D + h * 0.62, 0], [0, 0, 0], 18); b.cyl(1.9, 1.9, 0.2, dark, [x, D + h * 0.62 + 1.0, 0], [0, 0, 0], 18); b.bar([x, D + h * 0.86, -7], [x, D + h * 0.86, 7], 0.2, up); b.bar([x, D + h * 0.73, -5], [x, D + h * 0.73, 5], 0.2, up);
    for (const s of [-1, 1]) { for (const k of [-6, 3]) b.bar([x, D + h * 0.6, 0], [x + k, D + 3.4, s * 6], 0.06, black); b.bar([x, D + h * 0.86, s * 6.5], [x, D + h * 0.99, 0], 0.05, black); } b.cyl(1.9, 1.9, 0.25, dark, [x, D + 14, 0], [0, 0, 0], 18); b.cyl(1.0, 1.0, 1.2, white, [x + 1.2, D + 14.9, 0], [0, 0, Math.PI / 2], 18); }
  b.bar([27.5, D + 40.5, 0], [-23, D + 37, 0], 0.05, black); b.bar([27.5, D + 38, 0], [L2 - 2, deckY(0.98) + 1, 0], 0.05, black); b.bar([-23, D + 34, 0], [-L2 + 3, deckY(-0.96) + 1, 0], 0.05, black);
  for (const s of [-1, 1]) for (const [x, len] of [[8, 9], [-3, 9], [-14, 8]] as const) { const g = new THREE.SphereGeometry(1, 18, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2); b.add(g, white, [x, D + 5.4, s * 6.4], [0, 0, 0], [len / 2, 1.5, 1.25]); b.add(new THREE.CylinderGeometry(1, 1, 0.12, 20), teak, [x, D + 5.35, s * 6.4], [0, 0, 0], [len / 2 * 0.97, 1, 1.2]); for (const k of [-3, 3]) { b.bar([x + k, D + 3.4, s * 5.2], [x + k, D + 7.4, s * 5.4], 0.13, dark); b.bar([x + k, D + 7.4, s * 5.4], [x + k, D + 7.0, s * 7.2], 0.13, dark); } }
  for (const s of [-1, 1]) { b.bar([-14, D + 3.4, s * 4], [-14, D + 13, s * 4.6], 0.35, up, 10); b.bar([-14, D + 5, s * 4], [-4, D + 13, s * 9], 0.2, up, 8); }
  for (const u of [0.92, 0.82, -0.9]) { b.cyl(0.7, 0.8, 1.3, dark, [u * L2, deckY(u) + 0.65, 2], [0, 0, 0], 14); b.cyl(0.7, 0.8, 1.3, dark, [u * L2, deckY(u) + 0.65, -2], [0, 0, 0], 14); }
  b.cyl(1.4, 1.4, 0.9, brass, [L2 * 0.76, deckY(0.76) + 0.45, 0], [0, 0, 0], 20);
  // rails along the deck edge
  if (o.rails !== false) for (const s of [-1, 1]) { let prev: [number, number, number] | null = null; for (let i = 1; i < 60; i++) { const u = -0.97 + (i / 60) * 1.94, p: [number, number, number] = [u * L2, deckY(u) + 0.9, s * shape(u) * B2 * 0.99]; b.bar(p, [p[0], p[1] + 1.1, p[2]], 0.05, white, 5); if (prev) { b.bar([prev[0], prev[1] + 1.1, prev[2]], [p[0], p[1] + 1.1, p[2]], 0.05, white, 5); b.bar([prev[0], prev[1] + 0.55, prev[2]], [p[0], p[1] + 0.55, p[2]], 0.035, white, 5); } prev = p; } }
  b.bar([-L2 + 1.5, deckY(-0.98), 0], [-L2 - 1.5, deckY(-0.98) + 9, 0], 0.16, white); b.bar([L2 - 1.5, deckY(0.98), 0], [L2 - 0.5, deckY(0.98) + 6, 0], 0.13, white);
  return b.build("battleship");
}
