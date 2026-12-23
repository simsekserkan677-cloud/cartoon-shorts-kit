// Violet short · THE QUAY SCENES: 5 (she joins the Titanic), 10 (anyone else would quit), 17 (back to the Olympic).
import * as THREE from "three";
import type { PlaceBuilder } from "../lib/stage";
import { half, liner } from "../lib/liner";
import * as C from "../lib/chars";
import { E, headAt, mix, ramp, type Who } from "../lib/acting";
import { fontsReady } from "../../goddard/lib/assets";
import { dayWorld } from "../lib/world";
import { film, pan, rel, type Cut, type Hull } from "../lib/film";
import { faceShot } from "../lib/shot";
import { lifebuoy, suitcase } from "../lib/dress";
import { EDGE, quay, QY } from "../lib/quay";
import { funnels } from "./ships";
import type { V3 } from "../../../kit/character/skeleton";
const HULL: Hull = [0, 0, 0, 130, 13.6, 0.1];
/** a suitcase hanging from the hand: the point the round hand holds */
/* az = where the lens stands: the broad side of the case faces it, a little in front of the skirt */ export const hold = (w: Who, s: THREE.Object3D, az: number, y = 0.62, f = 0, out = 0.5): V3 => { const n = rel(w, az, -out, -0.2), p: V3 = [n.x, (w.y ?? 0) + y + 0.012 * Math.sin(f / 4), n.z]; s.position.set(...p); s.rotation.set(0, az + 0.22, 0.03 * Math.sin(f / 4)); return p; };

/** 5 · 494–604: seven months later she joins the Titanic */
export const buildS05: PlaceBuilder = async (scene, gl) => { const w = await dayWorld(scene, gl, { sea: { k: 0.12, clear: 8 }, sun: [0.82, 0.56, 0.26] }); await fontsReady(); const t = liner("titanic"), q = await quay({ flags: true }), bag = suitcase("#8A5230", 0.42); scene.add(t.g, q.g, bag); const sm = funnels(w, t, { wind: 5 });
  const AZ = 1.42, vx = (f: number) => mix(76, 77.3, (f - 494) / 52), v1 = (f: number): Who => ({ m: C.VIOLET, x: vx(f), z: 23.4, y: QY, turn: 1.35, bodyCam: 0.3, ex: E.happy, walk: { per: 26, k: 0.7 }, seed: 1 }), b1 = (f: number): Who => { const a = v1(f), n = rel(a, AZ, 0.62, -0.1); return { ...a, handR: hold(a, bag, AZ, 0.63, f, 0.43), handL: [n.x, QY + 1.5 + 0.05 * Math.sin(f / 3), n.z] }; };
  // one old friend walks along and waves: she stays where the lens sees her, nobody stands behind anybody
  const azc = (f: number) => { const u = Math.min(1, Math.max(0, (f - 494) / 51)); return AZ + 0.06 - 0.12 * (0.65 * u + 0.35 * (1 - (1 - u) ** 3)); }, crowd = (f: number): Who[] => { const p = { x: vx(f), z: 23.4 }, a = azc(f) + 0.02; return [{ m: C.LAD, ...rel(p, a, 1.91, 4.5), y: QY + 0.075, turn: 1.2, arms: "rest", ex: E.warm, seed: 3, over: { hem: true }, walk: { per: 26, k: 0.6 } }, { m: C.GRANNY, ...rel(p, a, -1.27, 5.0), y: QY, turn: 1.3, arms: "wave", ex: E.warm, seed: 6, walk: { per: 30, k: 0.4 } }]; };
  const h1 = (f: number) => headAt({ ...v1(494), x: vx(f) }, [vx(f) + 3, QY + 1.5, 23.8]);
  const v2: Who = { m: C.VIOLET, x: 109.2, z: 24.3, y: QY, turn: 0.3, ex: E.warm, arms: "cheeks", seed: 1 }, h2 = headAt(v2, [109.3, QY + 1.2, 26.4]);
  const all = [t.g, q.g, bag], run = (f: number) => { sm.forEach((p) => p.update(f)); q.update(f); };
  const cuts: Cut[] = [{ f: 494, on: all, hulls: [HULL], sun: [12, [75, QY + 1, 23]], cam: (u, f) => faceShot(h1(f), { az: AZ + 0.06 - 0.12 * u, el: -0.03, ry: 0.092 + 0.006 * u, fx: 0.45, fy: 0.355, fov: 52 }), who: (f) => [b1(f), ...crowd(f)], run },
    { f: 546, on: [t.g, q.g], hulls: [HULL], sun: [9, [109, QY + 1, 26]], cam: pan(faceShot(h2, { az: 0.02, el: -0.17, ry: 0.098, fx: 0.42, fy: 0.475, fov: 66 }), faceShot(h2, { az: 0.03, el: -0.17, ry: 0.106, fx: 0.42, fy: 0.475, fov: 66 })), who: () => [v2], run }];
  return film(w, all, cuts, 605); };

/** 10 · 986–1067: everybody else would quit. Not Violet. */
export const buildS10: PlaceBuilder = async (scene, gl) => { const w = await dayWorld(scene, gl, { sky: "wasteland_clouds_puresky", sun: [0.86, 0.46, 0.24], turn: 2.4, sunCol: "#FFE2B4", sea: { k: 0.12, clear: 8 } }); await fontsReady(); const o = liner("olympic"), q = await quay(), s1 = suitcase("#3A4A6B", 0.4), s2 = suitcase("#6B4A2A", 0.42); scene.add(o.g, q.g, s1, s2); const sm = funnels(w, o, { wind: 5 });
  const AZ = 1.38, go = (f: number) => (f - 986) / 44, at = (f: number) => ({ x: 77.4 + 0.9 * go(f), z: 23.4 + 0.15 * go(f) }), man = (m: Who["m"], s: THREE.Object3D | null, r: number, back: number, o: Partial<Who>) => (f: number): Who => { const p: Who = { m, ...rel(at(f), AZ, r, back), y: QY, turn: 1.0, bodyCam: 0.3, ex: E.sad, walk: { per: 30, k: 0.6 }, lean: 0.14, ...o }; const n = rel(p, AZ, 0.3, -0.42); return s ? { ...p, handR: hold(p, s, AZ, 0.56, f, 0.46), handL: [n.x, QY + 1.05, n.z] } : p; };
  const a = man(C.STEWARD, s1, 0, 0, { seed: 1 }), b = man(C.SEAMAN, s2, 0.8, 1.7, { seed: 2 }), c = man(C.STOKER, null, -0.82, 2.9, { seed: 4, ex: E.worry });
  const v: Who = { m: C.VIOLET, x: 84, z: 23.4, y: QY, turn: 1.1, ex: E.dare, arms: "hips", seed: 1 }, h = headAt(v, [87, QY + 1.4, 24]), all = [o.g, q.g, s1, s2], run = (f: number) => { sm.forEach((p) => p.update(f)); q.update(f); };
  const ha = (f: number) => headAt({ ...a(986), ...at(f) }, [81, QY + 1.5, 24.1]);
  const cuts: Cut[] = [{ f: 986, on: all, hulls: [HULL], sun: [12, [76, QY + 1, 23]], cam: (u, f) => faceShot(ha(f), { az: AZ + 0.05 - 0.08 * u, el: 0.02, ry: 0.084 + 0.006 * u, fx: 0.4, fy: 0.37, fov: 54 }), who: (f) => [a(f), b(f), c(f)], run },
    { f: 1028, on: [o.g, q.g], hulls: [HULL], sun: [9, [83, QY + 1, 23]], k: 0.6, cam: pan(faceShot(h, { az: 1.42, el: -0.08, ry: 0.115, fx: 0.42, fy: 0.36, fov: 50 }), faceShot(h, { az: 1.28, el: -0.04, ry: 0.155, fx: 0.42, fy: 0.35, fov: 46 })), who: (f) => [{ ...v, ex: f < 1036 ? E.firm : E.dare, lean: 0.05 * ramp(f, 1036, 1060) }], run }];
  return film(w, all, cuts, 1068); };

/** 17 · 1711–1844: she goes back to the Olympic */
export const buildS17: PlaceBuilder = async (scene, gl) => { const w = await dayWorld(scene, gl, { sea: { k: 0.14, clear: 8 }, sun: [0.8, 0.52, 0.3], sunCol: "#FFE6BE" }); await fontsReady(); const o = liner("olympic"), q = await quay({ flags: true }), bag = suitcase("#8A5230", 0.42), kit = new THREE.Group(); for (const x of [2.4, 12]) { const l = lifebuoy("OLYMPIC"); l.position.set(x, 18.5 + 0.62, half(x, 13.1) - 0.29); l.rotation.y = Math.PI; kit.add(l); } scene.add(o.g, q.g, bag, kit); const sm = funnels(w, o, { wind: 5 });
  // up the gangway: 58, from z 22.6 (quay) to 14 (door)
  const G0 = EDGE + 5.4, G1 = 14, gy = (z: number) => QY + 0.13 + ((G0 - z) / (G0 - G1)) * 3.2, gz = (f: number) => mix(21.6, 19.4, (f - 1711) / 55), v1 = (f: number): Who => { const p: Who = { m: C.VIOLET, x: 58, z: gz(f), y: gy(gz(f)), turn: Math.PI - 0.7, bodyCam: 0.75, ex: E.happy, walk: { per: 26, k: 0.6 }, seed: 1 }; return { ...p, handR: hold(p, bag, 1.1, 0.56, f, 0.44), handL: [rel(p, 1.1, 0.66, -0.1).x, p.y! + 1.5 + 0.05 * Math.sin(f / 3), rel(p, 1.1, 0.66, -0.1).z] }; };
  const v2: Who = { m: C.VIOLET, x: 111.2, z: 22.6, y: QY, turn: 0.2, ex: E.happy, arms: "up", seed: 1 }, h2 = headAt(v2, [111.2, QY + 1.2, 24.6]), D = 18.5, v3: Who = { m: C.VIOLET, x: 8.4, z: 11.6, y: D, turn: 3.2, ex: E.dare, arms: "fists", seed: 1 }, bo: Who = { m: C.BOSUN, ...rel(v3, Math.PI + 0.2, 0.86, 1.6), y: D, turn: 2.9, ex: E.happy, arms: "belly", seed: 4 }, h3 = headAt(v3, [8, D + 1.5, 7]);
  const all = [o.g, q.g, bag, kit], run = (f: number) => { sm.forEach((p) => p.update(f)); q.update(f); };
  const cuts: Cut[] = [{ f: 1711, on: [o.g, q.g, bag], hulls: [HULL], sun: [9, [58, QY + 2.5, 20]], cam: (u, f) => { const p = headAt(v1(f), [61, QY + 3, 22]); return faceShot(p, { az: 1.16 - 0.12 * u, el: -0.04, ry: 0.09 + 0.006 * u, fx: 0.46, fy: 0.34, fov: 54 }); }, who: (f) => [v1(f)], run },
    { f: 1764, on: [o.g, q.g], hulls: [HULL], sun: [9, [110, QY + 1, 24]], cam: pan(faceShot(h2, { az: -0.02, el: -0.17, ry: 0.096, fx: 0.42, fy: 0.475, fov: 63 }), faceShot(h2, { az: 0.04, el: -0.17, ry: 0.104, fx: 0.42, fy: 0.475, fov: 63 })), who: () => [v2], run },
    { f: 1792, on: [o.g, kit], hulls: [HULL], sun: [9, [9, D + 1, 11]], cam: pan(faceShot(h3, { az: Math.PI + 0.22, el: 0.05, ry: 0.09, fx: 0.33, fy: 0.35, fov: 52 }), faceShot(h3, { az: Math.PI + 0.12, el: 0.02, ry: 0.1, fx: 0.34, fy: 0.35, fov: 48 })), who: () => [v3, bo], run }];
  return film(w, all, cuts, 1845); };
