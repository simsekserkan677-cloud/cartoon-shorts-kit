// Mitchell short · AEROPLANES. toyBiplane: the red wooden toy of the meeting-room scenes (metres, nose = +x, wheels on y = 0).
import * as THREE from "three";
import { Bag } from "./bag";
import { std } from "../../goddard/lib/set";
import { canvasTex } from "../../goddard/lib/paper";

/** US Army star of 1921: white star with a red centre on a blue disc */
export const starTex = (red = true) => { const c = document.createElement("canvas"); c.width = c.height = 256; const x = c.getContext("2d")!; x.fillStyle = "#1F3F86"; x.beginPath(); x.arc(128, 128, 126, 0, 7); x.fill(); x.fillStyle = "#FFFFFF"; x.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 46 : 120; x.lineTo(128 + Math.cos(a) * r, 128 + Math.sin(a) * r); } x.fill(); if (red) { x.fillStyle = "#D23B30"; x.beginPath(); x.arc(128, 128, 36, 0, 7); x.fill(); } return canvasTex(c); };

/** wing: a rounded plank with a soft aerofoil; span along z, chord along x */
const wingGeo = (span: number, chord: number, t: number) => { const s = new THREE.Shape(), r = chord * 0.48, h = span / 2; s.moveTo(-chord / 2, -h + r); s.quadraticCurveTo(-chord / 2, -h, 0, -h); s.quadraticCurveTo(chord / 2, -h, chord / 2, -h + r * 0.8); s.lineTo(chord / 2, h - r * 0.8); s.quadraticCurveTo(chord / 2, h, 0, h); s.quadraticCurveTo(-chord / 2, h, -chord / 2, h - r); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: t * 0.4, bevelEnabled: true, bevelSize: t * 0.35, bevelThickness: t * 0.3, bevelSegments: 4, curveSegments: 12 }); g.translate(0, 0, -t * 0.2); g.rotateX(Math.PI / 2); return g; };

export function toyBiplane() {
  const red = std("#E2372B", 0.32), cream = std("#FFF1D0", 0.4), wood = std("#C98F4E", 0.45), steel = std("#C9CED6", 0.25, 0.85), black = std("#26242A", 0.6), yel = std("#F7C23C", 0.35), b = new Bag(), star = new THREE.MeshStandardMaterial({ map: starTex(), roughness: 0.4, transparent: false, alphaTest: 0.5 });
  const Y = 0.105;
  const prof: [number, number][] = [[0.0, -0.2], [0.012, -0.198], [0.02, -0.15], [0.034, -0.02], [0.04, 0.05], [0.042, 0.11], [0.038, 0.135], [0.0, 0.137]];
  b.add(new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(r, y)), 28), red, [0, Y, 0], [0, 0, -Math.PI / 2]);
  b.cyl(0.0425, 0.0425, 0.02, cream, [0.085, Y, 0], [0, 0, Math.PI / 2], 28); b.cyl(0.0405, 0.0405, 0.014, cream, [0.03, Y, 0], [0, 0, Math.PI / 2], 28);
  for (let i = 0; i < 7; i++) { const a = (i / 7) * Math.PI * 2; b.cyl(0.0075, 0.0075, 0.02, steel, [0.139, Y + Math.cos(a) * 0.024, Math.sin(a) * 0.024], [0, 0, Math.PI / 2], 10); }
  b.add(wingGeo(0.4, 0.085, 0.012), red, [0.045, Y + 0.078, 0]); b.add(wingGeo(0.36, 0.078, 0.012), red, [0.035, Y - 0.028, 0]);
  for (const s of [-1, 1]) { b.box(0.088, 0.004, 0.02, cream, [0.045, Y + 0.0862, s * 0.085]);
    for (const [z, k] of [[0.145, 0], [0.05, 0]] as const) for (const x of [0.012, 0.066]) b.bar([x + k, Y - 0.024, s * z], [x + 0.006, Y + 0.074, s * z], 0.0032, wood, 8);
    b.bar([0.012, Y - 0.02, s * 0.145], [0.07, Y + 0.072, s * 0.05], 0.0011, steel, 5); b.bar([0.066, Y - 0.02, s * 0.05], [0.02, Y + 0.072, s * 0.145], 0.0011, steel, 5);
    b.cyl(0.03, 0.03, 0.002, star, [0.045, Y + 0.0885, s * 0.15], [0, -Math.PI / 2, 0], 28);
    b.bar([0.07, Y - 0.03, s * 0.025], [0.08, 0.028, s * 0.052], 0.0032, wood, 8); b.bar([0.04, Y - 0.03, s * 0.025], [0.08, 0.028, s * 0.052], 0.0032, wood, 8);
    b.cyl(0.028, 0.028, 0.012, black, [0.08, 0.028, s * 0.06], [Math.PI / 2, 0, 0], 24); b.cyl(0.015, 0.015, 0.0145, yel, [0.08, 0.028, s * 0.06], [Math.PI / 2, 0, 0], 20); }
  b.bar([0.08, 0.028, -0.055], [0.08, 0.028, 0.055], 0.003, steel, 8);
  b.add(wingGeo(0.15, 0.055, 0.008), red, [-0.17, Y + 0.008, 0]); b.box(0.022, 0.005, 0.15, cream, [-0.196, Y + 0.0092, 0]);
  { const s = new THREE.Shape(); s.moveTo(0.028, 0); s.quadraticCurveTo(0.02, 0.05, -0.012, 0.066); s.quadraticCurveTo(-0.042, 0.06, -0.038, 0); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: 0.005, bevelEnabled: true, bevelSize: 0.002, bevelThickness: 0.002, bevelSegments: 2 }); b.add(g, red, [-0.175, Y + 0.008, -0.0025]);
    for (const [k, c] of [[0, "#2B4A8C"], [1, "#FFFFFF"], [2, "#E2372B"]] as const) b.box(0.009, 0.05, 0.0104, std(c, 0.4), [-0.19 - k * 0.0088, Y + 0.036, 0]); }
  b.cyl(0.017, 0.02, 0.01, black, [-0.02, Y + 0.036, 0], [0, 0, 0], 20); b.box(0.004, 0.018, 0.026, steel, [0.004, Y + 0.046, 0], [0, 0, 0.3]);
  const g = b.build("toyplane"), prop = new Bag(); prop.box(0.006, 0.15, 0.016, wood, [0, 0, 0], [0, 0.35, 0], 0.003).cyl(0.012, 0.0, 0.03, yel, [0.012, 0, 0], [0, 0, -Math.PI / 2], 18); const pg = prop.build("toyplane"); pg.position.set(0.152, Y, 0); g.add(pg);
  g.traverse((m) => { m.userData.noClear = false; });
  return { g, prop: pg };
}

/** the tiny wooden admiral the chief puts on the model's deck (0.1 m tall) */
export function tinyAdmiral() { const b = new Bag(), navy = std("#2B4C8E", 0.35), white = std("#FFFFFF", 0.4), gold = std("#FFD34D", 0.3, 0.5), ink = std("#26181E", 0.6);
  b.add(new THREE.CapsuleGeometry(0.017, 0.022, 8, 20), navy, [0, 0.028, 0]); for (const y of [0.024, 0.033]) for (const z of [-0.006, 0.006]) b.add(new THREE.SphereGeometry(0.0022, 8, 6), gold, [0.0168, y, z]);
  b.add(new THREE.SphereGeometry(0.0205, 24, 16), white, [0, 0.066, 0]); b.cyl(0.0265, 0.021, 0.012, white, [0, 0.088, 0], [0, 0, 0], 24); b.cyl(0.0208, 0.0208, 0.007, navy, [0, 0.0795, 0], [0, 0, 0], 24); b.cyl(0.0215, 0.0215, 0.0022, gold, [0, 0.0795, 0], [0, 0, 0], 24); b.cyl(0.016, 0.016, 0.0022, ink, [0.012, 0.0762, 0], [0, 0, -0.25], 20);
  for (const z of [-0.0075, 0.0075]) b.add(new THREE.SphereGeometry(0.0026, 8, 6), ink, [0.0192, 0.0665, z]); b.add(new THREE.SphereGeometry(0.004, 10, 6), std("#DDE1EA", 0.5), [0.0196, 0.0595, 0], [0, 0, 0], [0.6, 0.6, 2]);
  return b.build("tinyadmiral"); }
