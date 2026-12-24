// DEV · THE PLANE ON SHOW (step 2): 0 front · 1 side · 2 three-quarter · 3 half built, as a skeleton · 4 from behind · 5 the clean copy of 2000 · 6.. close-ups for the check. Landscape sheets; people for the scale.
import * as THREE from "three";
import { D_SCALE, setEnv, type Cam, type Place, type PlaceBuilder } from "../lib/stage";
import { act, type Who } from "../lib/play";
import { cam, contact } from "../lib/act";
import { E } from "../lib/chars";
import { FULL, glider, horseStand, SPAN, stand, wingAt, type Cover } from "../lib/glider";
import { BILL_YOUNG, BUILDER, JACK, MUSCLE, PILOT } from "../cast";
import { hdr } from "../../goddard/lib/assets";
import { worldUV } from "../../parker/lib/surface";
import { scan } from "../lib/land";
import type { V3 } from "../../../kit/character/skeleton";
const PI = Math.PI, HALF: Cover = { wL: [0, 2.6], body: [0.46, -2.36], tail: false };
export const planePlace: PlaceBuilder = async (scene, gl): Promise<Place> => { setEnv(scene, gl, await hdr("brown_photostudio_01_1k"), { intensity: 0.42 }); scene.background = new THREE.Color("#C3CFDB"); scene.fog = new THREE.Fog("#C3CFDB", 15, 30);
  const fl = new THREE.Mesh(worldUV(new THREE.PlaneGeometry(60, 60).rotateX(-PI / 2), 2.4), await scan("old_planks_02", { tint: "#D8C6AE", nor: 1.2, coat: { even: ["#A8927A", 0.35], k: 0.22, size: 2.6, col: "#5A4A3A" } })); fl.receiveShadow = true; scene.add(fl);
  const sun = new THREE.DirectionalLight("#FFF0DA", 2.9); sun.position.set(-7, 12, 9); sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 2, far: 34 }); sun.shadow.radius = 4; sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.012; const rim = new THREE.DirectionalLight("#BFD4FF", 1.0); rim.position.set(8, 6, -9); scene.add(sun, sun.target, rim, new THREE.HemisphereLight("#E9F1FF", "#7A5E44", 0.75));
  const mk = (o: Parameters<typeof glider>[0], halfBuilt = false) => { const g = new THREE.Group(), p = glider(o); g.add(p.g); const h = (s: number) => wingAt(s, 0.42, 1)[1] - 0.004; for (const s of [3.25, -3.25]) { const t = stand(h(s), 0.5, s > 0 ? 1 : 2); t.position.set(s, 0, wingAt(s, 0.42, 1)[2]); g.add(t); } if (halfBuilt) { const a = horseStand(0.345, 0.7, 1); a.position.set(0, 0, -3.96); g.add(a); } else { const t = horseStand(0.338, 0.6, 2); t.position.set(0, 0, -3.96); g.add(t); } g.visible = false; scene.add(g); return { g, p }; };
  const A = mk({ cover: FULL, patches: true }), B = mk({ cover: HALF, loose: true }, true), Cc = mk({ cover: FULL, clean: true }), D = mk({ cover: {} }, true); const ct = contact(3); scene.add(ct.g); for (const [x, z, w, d] of [[3.25, 0, 0.9, 0.9], [-3.25, 0, 0.9, 0.9], [0, -3.96, 1, 0.8], [0, 0, 0.4, 0.8], [0, 0.6, 1.4, 3.4], [0, -2.2, 0.8, 3.6]] as const) ct.put(x, 0, z, w, d);
  const chars = new THREE.Group(); chars.scale.setScalar(D_SCALE); scene.add(chars); const dir = (az: number, el: number, d: number, t: V3, fov = 24): Cam => cam([t[0] + Math.sin(az) * Math.cos(el) * d, t[1] + Math.sin(el) * d, t[2] + Math.cos(az) * Math.cos(el) * d], t, fov);
  const V: { on: { g: THREE.Group }; c: Cam; who: (c: Cam) => Who[] }[] = [
    { on: A, c: dir(0, 0.17, 13.8, [0, 0.95, 0]), who: (c) => [act(c, 0, { m: BILL_YOUNG, x: -1.5, z: 2.9, g: 0.2, ex: E.smile, seed: 1 })] },
    { on: A, c: dir(PI / 2, 0.05, 11.6, [0, 1.0, -1.95]), who: (c) => [act(c, 0, { m: JACK, x: 0.4, z: -5.35, g: PI / 2, ex: E.warm, seed: 2 })] },
    { on: A, c: dir(0.72, 0.24, 14.0, [-0.25, 0.8, -0.3]), who: (c) => [act(c, 0, { m: BILL_YOUNG, x: -0.75, z: 2.9, g: 0.6, ex: E.smile, seed: 1 }), act(c, 0, { m: JACK, x: -2.05, z: 2.9, g: 0.5, ex: E.warm, seed: 2 })] },
    { on: B, c: dir(0.62, 0.28, 14.2, [-0.1, 0.8, -0.3]), who: (c) => [act(c, 0, { m: MUSCLE, x: -2.05, z: 2.9, g: 0.5, ex: E.firm, seed: 1 }), act(c, 0, { m: BILL_YOUNG, x: -0.75, z: 2.9, g: 0.6, ex: E.smile, seed: 2 })] },
    { on: A, c: dir(PI - 0.7, 0.3, 13.8, [0.25, 0.85, -0.7]), who: (c) => [act(c, 0, { m: JACK, x: -1.7, z: -4.6, g: PI - 0.5, ex: E.warm, seed: 2 })] },
    { on: Cc, c: dir(0.72, 0.24, 14.0, [-0.25, 0.8, -0.3]), who: (c) => [act(c, 0, { m: PILOT, x: -0.75, z: 2.9, g: 0.6, ex: E.warm, seed: 1 }), act(c, 0, { m: BUILDER, x: -2.05, z: 2.9, g: 0.5, ex: E.smile, seed: 2 })] },
    { on: A, c: dir(0.75, 0.42, 4.6, [0, 1.0, 1.0], 28), who: () => [] }, { on: D, c: dir(0.75, 0.42, 4.6, [0, 1.0, 0.9], 28), who: () => [] }, { on: A, c: dir(PI - 0.6, 0.35, 4.4, [0, 1.2, -3.7], 28), who: () => [] }, { on: D, c: dir(PI - 0.6, 0.35, 4.4, [0, 1.2, -3.7], 28), who: () => [] }, { on: B, c: dir(0.5, 0.5, 4.6, [2.7, 1.5, -0.3], 30), who: () => [] }, { on: A, c: dir(0.2, -0.04, 4.6, [1.7, 0.95, 0], 30), who: () => [] }, { on: A, c: dir(0.6, 0.6, 4.6, [3.7, 1.6, -0.3], 30), who: () => [] }, { on: Cc, c: dir(0.75, 0.42, 4.6, [0, 1.0, 1.0], 28), who: () => [] }, { on: D, c: dir(0.62, 0.3, 12.6, [-0.1, 0.86, -0.4]), who: () => [] }];
  return { frame: (f) => { const w = V[f % V.length]; for (const q of [A, B, Cc, D]) q.g.visible = q === (w.on as typeof A); const W = w.who(w.c); ct.set(W.map((p) => p.ft) as never); return { cam: w.c, cast: W.map((p) => p.a), light: [-0.5, 0.8, 0.7], chars, solid: true, shadow: "#3A3040", shadowStrength: 0.42, site: { color: "#FFF6E8", ambient: "#F6FAFF" }, minFace: 0 }; } }; };
void SPAN;
