// Colditz short · THE ROOF OF THE CASTLE at sunrise, winter: the ridge as a runway of planks, snow on the slates, chimneys, the onion tower, the valley with town and river far below.
// Views: 0 Bill and Jack on the ridge · 1 the runway down the ridge, nobody · 2, 3 checks. y = 0 is the top of the ridge, the ridge runs along z, the valley lies at -z.
import * as THREE from "three";
import type { Cam, Place, PlaceBuilder } from "../lib/stage";
import { act, type Who } from "../lib/play";
import { cam, contact } from "../lib/act";
import { E } from "../lib/chars";
import { BILL_YOUNG, JACK } from "../cast";
import { openAir } from "../../parker/lib/world";
import { snowfall } from "../../parker/lib/things";
import { Bag } from "../../mitchell/lib/bag";
import { rand, std } from "../../goddard/lib/set";
import { model, place as put } from "../../goddard/lib/assets";
import { worldUV } from "../../parker/lib/surface";
import { ropeCoil } from "../../violet/lib/dress";
import { castleKit, tower, wbox, wing } from "../lib/castle";
import { chimneySmoke, noise, scan, skyAt } from "../lib/land";
import { valley } from "../lib/valley";
import type { V3 } from "../../../kit/character/skeleton";
const PI = Math.PI, RH = 12.5, D = 13.5, S = RH / (D / 2), END = -12.5;
/** height of the planks */
export const DECK = 0.52;
export const roofPlace: PlaceBuilder = async (scene, gl): Promise<Place> => { const SUN: V3 = [0.8, 0.36, -0.12];
  const w = await openAir(scene, gl, { sky: "industrial_sunset_puresky", sunU: 0.6, skyOff: skyAt(0.79, 0.6, SUN), sun: SUN, sunCol: "#FFD9AE", sunK: 3.7, env: 0.75, hemi: ["#B4C4EE", "#A8A2B0", 1.0], haze: ["#D9C6C4", 0.0019], glow: 0.5, gain: 1.1, tint: "#FFF6F0", sea: null, size: 17, at: [0, 0, -5], map: 8192 });
  const k = await castleKit("winter", { close: true }), val = await valley("winter", k, { houses: 70, near: 30 }); val.g.position.set(-34, -5, -42); val.g.rotation.y = 0.68; scene.add(val.g); val.set(0);
  const len = 26, wg = wing(k, { at: [0, -(19 + RH) - 0.36, END + len / 2], ry: PI / 2, w: len, d: D, h: 19, r: RH, rows: 5, cols: 8, side: 3, gables: ["tri", "tri"], dorm: [6, 5, 7], chim: [], seed: 3, lit: 0.3 }); wg.traverse((o) => { o.userData.noClear = true; }); scene.add(wg);
  // soft snow lying on the ridge and in drifts along it
  const snowM = await scan("snow_02", { tint: "#FFFFFF", nor: 1.2, coat: { even: ["#EEF2FA", 0.55], k: 0.1, size: 1.4, col: "#8FA0BE" } }), wood = await scan("rough_wood", { tint: "#B59C82", nor: 1.6, coat: { k: 0.3, size: 0.8, top: { col: "#F1F5FC", k: 1, from: 0.98, to: 1.16, size: 1.1, rag: 0.36 } } }), wood2 = await scan("rough_wood", { tint: "#8E7862", nor: 1.6, coat: { k: 0.3, size: 0.8 } });
  { const g = new THREE.PlaneGeometry(0.9, len + 0.4, 30, 420).rotateX(-PI / 2).translate(0, 0, END + len / 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), th = 0.1 + 0.1 * noise(x * 1.1 + 3, z * 0.7) + 0.05 * noise(x * 3.1, z * 2.3), e = Math.min(1, Math.abs(x) / (0.27 + 0.16 * noise(z * 0.9 + (x > 0 ? 7 : 0), 2))), y = -Math.abs(x) * S; p.setY(i, y + 0.16 + 1.1 * th * (1 - e ** 3) - (e >= 1 ? 0.35 : 0)); } g.computeVertexNormals(); const m = new THREE.Mesh(worldUV(g, 1.3), snowM); m.castShadow = m.receiveShadow = true; m.name = "ridge snow"; m.userData.noClear = true; scene.add(m); }
  // the runway: trestles astride the ridge, long planks, a rail for the trolley, a pulley wheel at the end
  const b = new Bag(), W = 1.34, z0 = 3.1, z1 = END + 0.7; for (let z = z0 - 0.4; z > z1; z -= 1.55) { b.add(worldUV(new THREE.BoxGeometry(W + 0.1, 0.11, 0.13), 0.8), wood2, [0, DECK - 0.09, z]); for (const s of [-1, 1]) { const x = s * 0.48, a: V3 = [x, DECK - 0.12, z], c: V3 = [x + s * 0.16, -Math.abs(x + s * 0.16) * S + 0.02, z], L = Math.hypot(c[0] - a[0], c[1] - a[1]), g = worldUV(new THREE.BoxGeometry(0.1, L + 0.06, 0.1), 0.8); b.add(g, wood2, [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2, z], [0, 0, Math.atan2(c[0] - a[0], -(c[1] - a[1]))]); } b.add(worldUV(new THREE.BoxGeometry(1.4, 0.08, 0.06), 0.8), wood2, [0, 0.12, z + 0.09]); }
  for (let i = 0; i < 6; i++) { let z = z0 - 0.35 * rand(i * 3); const x = -W / 2 + ((i + 0.5) * W) / 6; while (z > z1 + 0.2) { const l = Math.min(z - z1, 2.6 + 0.9 * rand(i * 7 + z)); b.add(worldUV(new THREE.BoxGeometry(W / 6 - 0.012, 0.045, l - 0.012), 1.1), wood, [x, DECK - 0.0225 + 0.004 * (rand(i + z) - 0.5), z - l / 2]); z -= l; } } for (const s of [-1, 1]) b.add(worldUV(new THREE.BoxGeometry(0.07, 0.07, z0 - z1 - 0.1), 0.9), wood2, [s * 0.5, DECK + 0.035, (z0 + z1) / 2]);
  { const m = std("#4A4D55", 0.42, 0.8), g = new THREE.Group(), q = new Bag(); q.add(new THREE.TorusGeometry(0.24, 0.035, 14, 44), m); q.cyl(0.05, 0.05, 0.1, m, [0, 0, 0], [PI / 2, 0, 0], 20); for (let i = 0; i < 6; i++) q.bar([0, 0, 0], [0.23 * Math.cos((i * PI) / 3), 0.23 * Math.sin((i * PI) / 3), 0], 0.016, m, 8); g.add(q.build("wheel")); g.rotation.y = PI / 2; g.position.set(0, DECK + 0.34, z1 + 0.2); scene.add(g); for (const s of [-1, 1]) b.add(worldUV(new THREE.BoxGeometry(0.06, 0.52, 0.12), 0.6), wood2, [s * 0.09, DECK + 0.24, z1 + 0.2]); b.cyl(0.018, 0.018, 0.3, m, [0, DECK + 0.34, z1 + 0.2], [0, 0, PI / 2], 12); const rp = std("#C2A878", 0.95); b.bar([0, DECK + 0.58, z1 + 0.2], [0, DECK + 0.05, -2.6], 0.014, rp, 10); b.add(new THREE.TorusGeometry(0.06, 0.012, 10, 26).rotateX(PI / 2), m, [0, DECK + 0.05, -2.55]); }
  // chimneys on both slopes, snow on their heads
  const ch = (x: number, z: number, top: number, sd: number): V3 => { const y0 = -Math.abs(x) * S - 0.9, H = top - y0; wbox(b, 1.15, H, 0.85, [x, y0 + H / 2, z], k.brick, 1.7); wbox(b, 1.4, 0.2, 1.1, [x, top, z], k.stone, 1.6); wbox(b, 1.28, 0.14, 0.98, [x, top - 0.34, z], k.stone, 1.6); for (const q of [-0.27, 0.27]) { b.cyl(0.13, 0.16, 0.55, k.clay, [x + q, top + 0.34, z], [0, 0, 0], 20); } { const g = new THREE.SphereGeometry(0.5, 24, 10, 0, 2 * PI, 0, PI / 2).scale(1.36, 0.3, 1.05); b.add(g, snowM, [x, top + 0.09, z]); } void sd; return [x - 0.27, top + 0.62, z]; }; const tops = [ch(-1.55, -3.3, 1.7, 1), ch(2.0, -9.4, 1.5, 2), ch(-2.2, 3.0, 0.5, 3)]; const sm = tops.slice(0, 2).map((p, i) => chimneySmoke(p, { seed: i + 3, len: 9, r0: 0.32, op: 0.26, wind: [0.75, 0.6, -0.15], col: "#E9DCDC" })); for (const s of sm) scene.add(s.g);
  scene.add(b.build("runway")); const tw = tower(k, [-16, -34, -22], 3.1, 27, 5); scene.add(tw); scene.add(wing(k, { at: [-34, -40, -16], ry: 0.9, w: 24, d: 13, h: 20, r: 12, rows: 5, cols: 7, side: 3, gables: ["curved", "curved"], dorm: [5, 4], chim: [-5, 5], seed: 9, lit: 0.35 }));
  // small things on the planks
  const ct = contact(8), [suit, ham, buck] = await Promise.all([model("wooden_crate_02"), model("wooden_hammer_01"), model("wooden_bucket_01")]); scene.add(ct.g); put(scene, suit, [-0.3, DECK, 1.7], 0.35, 0.42); { const r = ropeCoil(0.12); r.position.set(0.4, DECK + 0.002, 1.25); scene.add(r); } void ham; void buck;
  const sn = snowfall(700, [12, 9, 22], [0, 2.5, -8], { wind: [0.55, -0.5, 0.1], r: 0.026, seed: 5 }); scene.add(sn.g);
  const V: ((f: number) => { c: Cam; who: Who[] })[] = [
    () => { const c = cam([4.45, 2.0, 3.75], [-0.2, 0.62, -0.15], 51); return { c, who: [act(c, 0, { m: BILL_YOUNG, x: 0.05, z: 0.56, y: DECK, g: 0.75, ex: E.joy, seed: 1, R: { b: [0.85, 0.95, 0.1] } }), act(c, 0, { m: JACK, x: 0.0, z: -0.62, y: DECK, g: 0.7, ex: E.awe, seed: 2 })] }; },
    () => ({ c: cam([0.2, 3.4, 5.2], [0, 0.4, -9], 50), who: [] }), () => ({ c: cam([-9, 5, 2], [0, -0.5, -5], 50), who: [] }), () => ({ c: cam([6, 3, 2.5], [-1, 0, -6], 50), who: [] })];
  return { frame: (f) => { const { c, who } = V[f % V.length](f); ct.set(who.map((p) => p.ft) as never); ct.put(-0.3, DECK, 1.7, 0.6, 0.5); ct.put(0.4, DECK, 1.25, 0.45, 0.45); sn.update(120, c.pos, 1.4); for (const s of sm) s.set(400); return { cam: c, cast: who.map((p) => p.a), light: [0.9, 0.5, 0.1], chars: w.chars, solid: true, shadow: "#4A5080", shadowStrength: 0.45, site: { color: "#FFE3C6", ambient: "#DDE0F2" }, minFace: 0 }; } }; };
