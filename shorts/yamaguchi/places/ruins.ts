// Yamaguchi short · PLACE 3: the ruined city. A wide empty street with tram rails between heaps, burnt-out concrete shells, leaning poles, thin smoke; cold ashen light, a pale sun. Metres; the street runs along z.
import * as THREE from "three";
import { openAir, type Air, type World } from "../../parker/lib/world";
import { fireSmoke } from "../lib/smoke";
import { coat, plant, scan, tree } from "../../colditz/lib/land";
import { japanKit } from "../lib/japan";
import { banks, pole, sstep, strung, veil, type Spot } from "../lib/nature";
import { debris, frame, shell, sootMark, stoneLantern } from "../lib/rubble";
import { fbm, lines, noise, rand, splat, terrain, tile, Yard } from "../lib/yard";
import type { Place, PlaceBuilder } from "../lib/stage";
import { shown, type Look, type Site } from "../lib/view";
import type { V3 } from "../../../kit/character/skeleton";
export const ASH: Air = { sky: "mud_road_puresky", sunU: 0.25, sun: [0.62, 0.5, -0.35], sunCol: "#FFF0D8", sunK: 2.2, env: 0.95, hemi: ["#C6D0DC", "#6E6A68", 0.7], haze: ["#B4BAC2", 0.0066], glow: 0, gain: 0.86, tint: "#D4DCE8", sea: null };
export const SITE_R: Site = { light: [0.5, 0.65, 0.5], site: { color: "#E9ECEF", ambient: "#DDE3EA" }, shadow: "#2E3038", shadowStrength: 0.4 };
export const ruinY = (x: number, z: number): number => { const a = Math.abs(x + 0.7 * Math.sin(z * 0.05)), n = 0.04 * (noise(x * 1.3, z * 1.3) - 0.5), e = sstep(3.9, 7.5, a), big = fbm(x * 0.16 + 3, z * 0.13 + 7, 4); return n + e * (0.25 + 2.3 * Math.max(0, big - 0.34) * 1.5 + 0.35 * (noise(x * 0.9, z * 0.9) - 0.4)) * (1 - 0.3 * sstep(30, 60, a)); };
export const ruinSet = async (scene: THREE.Scene, gl: THREE.WebGLRenderer): Promise<{ w: World; tick: (f: number) => void }> => { const w = await openAir(scene, gl, ASH), k = await japanKit({ soot: 1 }), y = new Yard(), far = new Yard();
  const mat = await splat([{ id: "concrete_debris", size: 2.4, tint: "#C4C2BE" }, { id: "rubble", size: 2.6, tint: "#B4AEA8" }, { id: "burned_ground_01", size: 2.4, tint: "#B8B2AC", even: ["#6E6A66", 0.3] }, { id: "gravel_ground_01", size: 2.2, tint: "#B8B4AE", even: ["#A09C96", 0.4] }], { drift: 0.32, size: 6 });
  scene.add(terrain([...lines(-90, 90, 0, 0.16, 0.035)], lines(-170, 12, 2, 0.16, 0.03), ruinY, (x, z, h) => { const a = Math.abs(x + 0.7 * Math.sin(z * 0.05)), st = 1 - sstep(3.3, 5.0, a + 1.2 * (noise(x * 0.7, z * 0.7) - 0.5)); return [st, (1 - st) * sstep(0.3, 0.9, h), (1 - st) * (1 - sstep(0.2, 0.8, h)) + 0.5 * st * sstep(0.6, 0.8, noise(x * 0.35 + 9, z * 0.3)), st * sstep(0.45, 0.7, noise(x * 0.5, z * 0.4 + 4))]; }, mat));
  coat(k.conc, { k: 0.34, size: 5, streak: 0.55, col: "#3E3A38", lo: 0.2, loK: 0.45, loH: 2.2 }); const soot = sootMark(), rust = tile(new THREE.MeshStandardMaterial({ color: "#54433A", roughness: 0.9, metalness: 0.2 }), 1), rail = new THREE.MeshStandardMaterial({ color: "#8A8684", roughness: 0.35, metalness: 0.8 });
  // tram rails in the street, one of them bent up at a place
  for (const x of [-1.55, -0.45, 0.85, 1.95]) for (let i = 0; i < 40; i++) { const z = 9 - i * 4, b = (t: number): V3 => [x - 0.7 * Math.sin(t * 0.05), ruinY(x, t) + 0.012, t]; y.beam(b(z), b(z - 4), 0.065, 0.03, rail); }
  // heaps of the houses that stood here
  scene.add(debris(k, (i, r) => { const near = (i + r) % 5 < 3, z = near ? 6 - 24 * rand(i * 1.7 + r) : 4 - 75 * rand(i * 2.3 + r * 3), s = i % 2 ? 1 : -1, x = s * (3.7 + (near ? 7 : 16) * rand(i * 3.7 + r * 5) ** 1.25); return [x, z]; }, ruinY)); scene.add(debris(k, (i, r) => { const z = 5 - 40 * rand(i * 1.9 + r * 7), x = (rand(i * 4.1 + r) - 0.5) * 8; return Math.abs(x) < 1.9 && z > -9 ? null : rand(i * 7.3 + r) > 0.92 || Math.abs(x) > 3.2 ? [x, z] : null; }, ruinY, 0.35));
  // concrete shells left standing
  const sh = (x: number, z: number, ry: number, o: Omit<Parameters<typeof shell>[2], "soot" | "bar">, b = y) => b.at([x, Math.min(ruinY(x, z), 0.9) - 0.4, z], ry, () => shell(b, k, { ...o, soot, bar: rust })); sh(13.6, -17, -0.12, { w: 13, d: 9, floors: 3, bays: 5, seed: 3 }); sh(-15.5, -36, 0.1, { w: 15, d: 11, floors: 4, bays: 6, seed: 7 }); sh(17, -58, 0.05, { w: 18, d: 12, floors: 2, bays: 7, seed: 12 }); sh(-22, -78, 0.2, { w: 16, d: 12, floors: 5, bays: 5, seed: 21 }, far); sh(14, -108, -0.1, { w: 20, d: 12, floors: 4, bays: 7, seed: 31 }, far); sh(-10, -140, 0.1, { w: 18, d: 12, floors: 3, bays: 6, seed: 35 }, far);
  y.at([-9.4, ruinY(-9.4, -15) - 0.2, -15.5], 0.12, () => frame(y, rust, 6.4, 10, 3.9, 4)); // iron frame of a workshop
  { const c = (x: number, z: number, h: number, lean: number, b: Yard) => b.at([x, 0, z], [0, 0, lean], () => { b.cyl(0.62, 1.0, h, k.conc, [0, h / 2, 0], [0, 0, 0], 26); b.cyl(0.72, 0.72, 0.4, k.conc, [0, h - 0.3, 0], [0, 0, 0], 26); }); c(9.2, -44, 19, 0.02, y); c(-31, -62, 23, -0.03, y); c(30, -90, 26, 0.02, far); }
  // the gate posts and the lantern of a garden still stand; a water tap; a hand cart wheel; an iron pot
  for (const x of [4.75, 6.75]) y.box(0.42, 1.75, 0.42, k.stone, [x, ruinY(x, -3.4) + 0.6, -3.4], [0, 0.05, x > 6 ? 0.05 : 0], 0.02); for (let i = 0; i < 3; i++) y.box(2.1, 0.16, 0.42, k.stone, [5.75, 0.08 + ruinY(5.75, -3) * 0.35 + i * 0.15, -3.1 - i * 0.4], [0, 0.02, 0], 0.02); stoneLantern(y, k.stone, [-5.3, ruinY(-5.3, -5.4) - 0.12, -5.4], 1.05, 0.3);
  { const p: V3 = [3.9, ruinY(3.9, 0.6), 0.6]; y.at([p[0] + 0.3, p[1] + 0.32, p[2] - 1.0], [1.15, 0.4, 0.2], () => { y.add(new THREE.TorusGeometry(0.42, 0.03, 10, 40), rust); for (let i = 0; i < 8; i++) y.bar([0, 0, 0], [0.42 * Math.cos((i * Math.PI) / 4), 0.42 * Math.sin((i * Math.PI) / 4), 0], 0.014, rust, 6); y.cyl(0.06, 0.06, 0.14, rust, [0, 0, 0], [Math.PI / 2, 0, 0], 14); }); y.bar([-4.55, -0.1, -1.2], [-4.62, 0.95, -1.2], 0.022, rust, 10); y.bar([-4.62, 0.94, -1.2], [-4.4, 0.98, -1.12], 0.018, rust, 10); y.bar([-4.4, 0.98, -1.12], [-4.39, 0.86, -1.11], 0.016, rust, 10); }
  // poles: some lean, some broken off, wires hang
  { const tl: V3[] = [[0.02, 0, 0.09], [0, 0, -0.34], [0.06, 0, 0.05], [-0.1, 0, 0.2], [0, 0, -0.06], [0, 0, 0.12]], P = tl.map((t, i) => pole(y, k, [-4.4 - 0.7 * Math.sin((-9 - i * 17) * 0.05), 0, -9 - i * 17], 0, i === 3 ? 4.1 : 7, { tilt: t, arms: i === 3 ? 0 : 2 })); scene.add(...[strung([P[0], P[1], P[2]], ASH.sun, { sag: 1.5, cut: (i, j) => (i + j) % 3 !== 0, col: "#2E2C2C" }), strung([P[4], P[5]], ASH.sun, { sag: 1.2, cut: (_, j) => j % 2 === 0, col: "#2E2C2C" })].map((g) => { g.traverse((m) => { m.renderOrder = 2; }); /* before the smoke that lies behind them */ return g; })); }
  scene.add(y.build("ruins"), far.build("far ruins"));
  { const bark = await scan("bark_brown_02", { tint: "#4A4542", nor: 1.6 }), L = (x: number, z: number, s: number, r: number): Spot => [x, ruinY(x, z) - 0.15, z, s, r]; plant(scene, tree(5, { h: 5.2, depth: 5, leaves: 0 }), bark, null, [L(-7.4, -9.5, 0.9, 1), L(8.6, -30, 1.1, 3), L(-13, -24, 1, 5)]); plant(scene, tree(17, { h: 6.2, depth: 5, leaves: 0 }), bark, null, [L(10.6, -8.6, 0.85, 2), L(-9, -52, 1.2, 4), L(6.8, -74, 1.2, 0.5)]); }
  scene.add(veil(ASH.haze![0], { top: 0.7, k: 0.95 }));
  const dust = banks([[-10, 1.6, -20, 15], [11, 1.4, -26, 17], [0, 1.6, -42, 26], [-20, 3, -56, 34], [20, 3, -70, 40], [0, 4, -95, 60]], { col: "#C2C6CC", op: 0.42, seed: 5 }); scene.add(dust.g);
  w.fx.mirror.on = false;
  // thin smoke over the heaps: wide on the ground, spreading upwards, never a column
  const sm = ([[-5.5, -74, 5.2, 23, 3, 5.5], [16, -98, 7, 30, 4, 5.5], [-34, -120, 10, 44, 5, 5.5], [4, -260, 60, 34, 7, 2.2]] as const).map(([x, z, a, h, seed, dn]) => { const p = fireSmoke({ a, h, seed, dens: dn, lean: 0.3, spread: 1.3, cell: Math.min(16, a * 0.95), col: "#8E8F92", haze: ASH.haze![0], far: 0.12 - z / 700, sun: ASH.sun, sunCol: "#D0CECC", sky: "#868C94", ground: "#4A4A4E", rise: 1.4, steps: 44 }); p.at(x, 0, z); scene.add(p.g); return p; });
  return { w, tick: (f) => { dust.tick(f); sm.forEach((s) => s.update(f)); } }; };
export const buildRuins = (view: (f: number) => Look): PlaceBuilder => async (scene, gl): Promise<Place> => { const s = await ruinSet(scene, gl); return shown(scene, s.w.chars, SITE_R, view, { aim: s.w.aim, tick: s.tick, ground: ruinY }); };
