// Colditz short · SCENES 5 and 6 (29.5-38.4 s): "In the attic, they hide a workshop behind a fake wall. Floorboards become wings. Bed sheets become skin, sealed with boiled porridge."
// 5a = test b (takes/tdoor.ts), frames 0-91, the plane still bare · 5b the wall seen edge-on: the guard listens on one side, everybody frozen on the other · 6a Muscle tears a board out of the floor ·
// 6b (in the room) Jack pulls the checked sheet from under a sleeping man · 6c Tubby: one spoon for the wing, one for himself.
import * as THREE from "three";
import { BILL_YOUNG, GUARD_TALL, JACK, MUSCLE, SLEEPER, TUBBY } from "../cast";
import { Bag } from "../../mitchell/lib/bag";
import { rand, std } from "../../goddard/lib/set";
import { model, place as put, sizeOf } from "../../goddard/lib/assets";
import { worldUV } from "../../parker/lib/surface";
import { cam } from "../lib/act";
import { E } from "../lib/chars";
import { cloth, type Cloth } from "../lib/drape";
import { bump, clamp, mix, mixV, ramp, tr } from "../lib/move";
import { act, glide } from "../lib/play";
import type { Film } from "../lib/scene";
import { under, type AtticFilm } from "../places/attic";
import { T } from "../timing";
import type { V3 } from "../../../kit/character/skeleton";
const PI = Math.PI, W0 = cam([-4.72, 1.32, 0], [0, 1.24, 0], 50, 2.74), W1 = cam([-4.55, 1.32, 0], [0, 1.26, 0], 50, 2.57);
const F0 = cam([0.3, 1.95, 0.85], [0.02, 0.84, -4.2], 50), F1 = cam([0.22, 1.9, 0.6], [0.02, 0.86, -4.2], 50), P0 = cam([-0.72, 1.74, -0.95], [-0.98, 0.94, -4.6], 48), P1 = cam([-0.76, 1.72, -1.15], [-0.98, 0.98, -4.6], 48);
let cap: THREE.Object3D, board: THREE.Object3D, gap: THREE.Object3D, pot: THREE.Object3D, goo: THREE.InstancedMesh, potY = 0;
/** the board in the floor: far end PV, length, direction */
const PV: V3 = [0.8, 0.02, -2.9], BL = 1.75, BD: V3 = [-0.965, 0, 0.262];
export const s56: AtticFilm = { set: async (k) => { // the cut end of the wall
    { const b = new Bag(), x = -1.98, h = under(1.98) + 0.1; b.add(worldUV(new THREE.BoxGeometry(0.05, h, 0.105).translate(x, h / 2, -0.05), 1.2), k.plas); for (const z of [0.012, -0.112]) b.add(worldUV(new THREE.BoxGeometry(0.06, h, 0.05).translate(x, h / 2, z), 1.0), k.beamM); cap = b.build("cut wall"); cap.traverse((o) => { o.userData.noClear = true; }); k.scene.add(cap); }
    // a loose floor board (its own origin at the far end) and the dark gap it leaves
    { const b = new Bag(); b.add(worldUV(new THREE.BoxGeometry(BL, 0.03, 0.17), 1.4), k.plank, [BL / 2, 0, 0]); for (const u of [0.06, BL - 0.1]) for (const z of [-0.05, 0.05]) b.cyl(0.004, 0.004, 0.05, k.iron, [u, -0.03, z], [0, 0, 0], 8); board = b.build("board"); k.scene.add(board); }
    { const g = new THREE.Group(), a = Math.atan2(-BD[2], BD[0]), m = new THREE.Mesh(new THREE.PlaneGeometry(BL + 0.02, 0.18).rotateX(-PI / 2), new THREE.MeshBasicMaterial({ color: "#120C0A" })); m.position.set(BL / 2, 0, 0); g.add(m); const b = new Bag(); for (const u of [0.3, 0.95, 1.55]) b.add(new THREE.BoxGeometry(0.13, 0.004, 0.176), std("#5E4632", 0.95), [u, 0.002, 0]); g.add(b.build("joists")); g.position.set(PV[0], 0.004, PV[2]); g.rotation.y = a; gap = g; k.scene.add(g); }
    // porridge: the big pot and the blobs on the cloth
    { const p = await model("brass_pot_01"); pot = new THREE.Group(); const q = p.clone(true), s = sizeOf(q); q.scale.setScalar(0.3 / Math.max(s.x, s.z)); pot.add(q); const z = sizeOf(pot); potY = z.y; const f = new THREE.Mesh(new THREE.SphereGeometry(0.115, 30, 12, 0, 2 * PI, 0, PI / 2).scale(1, 0.3, 1), std("#F0E4C8", 0.55)); f.position.y = z.y * 0.86; pot.add(f); k.scene.add(pot); void put; }
    { goo = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 18, 12), std("#F3E9D2", 0.45), 60); goo.name = "porridge"; goo.castShadow = goo.receiveShadow = true; k.scene.add(goo); } },
  view: (f, k) => { cap.visible = f >= T.s5b && f < T.s6a; board.visible = gap.visible = f >= T.s6a && f < T.s6b; pot.visible = goo.visible = f >= T.s6c;
    if (f < T.s5b) return { test: f - T.s5a };
    if (f < T.s6a) { const t = f - T.s5b, c = glide(ramp(t, -6, 34), W0, W1), ear = 0.012 * Math.sin(t / 5);
      const g = act(c, f, { m: GUARD_TALL, x: 0.25, z: 0.62, g: -1.25, seed: 1, ex: { ...E.doubt, gaze: [-0.75, 0] }, fwd: 0.02, sd: 0.1 + ear, look: -0.06, tilt: 0.07, L: { b: [0.52, 0.72, 0.42] }, R: { b: [0.3, 0.86, 0.45] }, props: [{ t: "lantern", hand: "L", swing: 0.06 * Math.sin(t / 7) }] });
      const b = act(c, f, { m: BILL_YOUNG, x: 0.1, z: -0.5, g: -1.55, seed: 2, alive: 0.15, ex: { ...E.scared, gaze: [0.75, 0] }, look: 0.05, up: -0.06, R: { b: [0.24, 0.92, 0.6] }, L: { b: [0.52, 0.8, 0.35] } });
      const m = act(c, f, { m: MUSCLE, x: 1.5, z: -1.2, g: -1.4, seed: 3, alive: 0.12, ex: { ...E.shock, gaze: [0.7, 0], mouth: "grit" }, look: 0.08, R: { b: [0.5, 0.9, 0.5] }, L: { b: [0.5, 0.62, 0.55] }, props: [{ t: "hammer", hand: "R", dir: [0.1, 1, 0] }] });
      return { c, who: [g, m, b], side: "both", plane: "bare", lamp: [g.L[0], g.L[1] - 0.12, g.L[2]], lampK: 9, lamps: 0.9, light: [-0.8, 0.5, 0.1], hemi: 0.5 }; }
    if (f < T.s6b) { const t = f - T.s6a, c = glide(ramp(t, -8, 56), F0, F1), a = tr(t, [0, 0.12], [8, 0.16], [12, 0.15], [20, 0.5], [30, 0.86], [40, 0.92], [49, 0.9]), pull = ramp(t, 10, 26), dir: V3 = [BD[0] * Math.cos(a), Math.sin(a), BD[2] * Math.cos(a)], at = (u: number, up = 0.0, z = 0): V3 => [PV[0] + dir[0] * u, PV[1] + 0.03 + dir[1] * u + up, PV[2] + dir[2] * u + z];
      board.position.set(PV[0], PV[1] + 0.012, PV[2]); { const X = new THREE.Vector3(...dir).normalize(), Z = new THREE.Vector3(0.262, 0, 0.965), Y = new THREE.Vector3().crossVectors(Z, X).normalize(); board.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z)); }
      const h1 = at(BL - 0.12, 0.01, 0.06), h2 = at(BL - 0.52, 0.01, 0.06);
      const m = act(c, f, { m: MUSCLE, x: mix(-0.5, -0.42, pull), z: -2.72, g: 0.55, seed: 5, ex: t < 24 ? E.effort : { ...E.proud }, fwd: mix(0.62, 0.06, pull), up: mix(-0.46, -0.04, pull), look: 0.08, tilt: 0.04, R: { m: h1 }, L: { m: h2 } });
      const j = act(c, f, { m: JACK, x: 0.52, z: -3.45, g: -0.35, seed: 2, ex: t < 18 ? { ...E.curious, gaze: [-0.6, 0.6] } : { ...E.joy, gaze: [-0.5, 0.1] }, up: -0.2, look: -0.05, R: { b: [0.3, 0.92, 0.5] }, L: { b: [0.62, 1.08 + 0.02 * Math.sin(t / 4), 0.1] }, });
      return { c, who: [j, m], side: "in", plane: "bare", hemi: 0.72, lamps: 1.1 }; }
    // 6c: the wing is covered now
    const t = f - T.s6c, c = glide(ramp(t, -8, 70), P0, P1), wing: V3 = [-1.44, 1.56, -4.33], eat = ramp(t, 27, 37), sm = Math.sin(t / 3.1) * (1 - eat);
    const tub = act(c, f, { m: TUBBY, x: -0.92, z: -3.92, g: -0.3 + 0.3 * eat, seed: 3, ex: t < 30 ? { ...E.focus, gaze: [-0.6, -0.3] } : t < 38 ? { ...E.joy } : { ...E.yum }, look: mix(-0.14, 0.02, eat), tilt: mix(0.05, -0.04, eat) + 0.02 * Math.sin(t / 3) * eat, R: { m: mixV([wing[0] + 0.05 * sm, wing[1] - 0.16 + 0.02 * sm, wing[2] + 0.2], [-1.26, 1.02, -3.6], eat) }, L: { b: [0.22, 0.42, 0.74] }, props: [{ t: "bowl", hand: "L", full: 0.8 }, { t: "spoon", hand: "R", load: t < 34, dir: t < 30 ? [-0.3, 0.9, -0.2] : [0.35, 0.9, 0.1] }] });
    pot.position.set(-1.5, 0, -3.5); void potY; const M = new THREE.Matrix4(), Q = new THREE.Quaternion(); for (let i = 0; i < 60; i++) { const on = clamp((t + 40 - i * 1.1) / 6), s = (0.006 + 0.022 * rand(i * 3) ** 2) * on, X = -1.75 + 1.1 * rand(i * 5); M.compose(new THREE.Vector3(X, 1.575 + 0.03 * rand(i), -4.49 - 0.141 * (X + 0.3) + 0.012 * rand(i * 7)), Q, new THREE.Vector3(s * (1 + 1.2 * rand(i * 9)), s * (0.7 + 0.8 * rand(i * 11)), s * 0.5)); goo.setMatrixAt(i, M); } goo.instanceMatrix.needsUpdate = true;
    return { c, who: [tub], side: "in", plane: "half", cloth: true, lamps: 1.05 }; } };
// ---- 6b in the room ----
let sheetC: Cloth, bed: THREE.Object3D, gone: THREE.Object3D[] = [];
const S0 = cam([0.32, 2.02, 3.3], [0.27, 0.7, -1.2], 47), S1 = cam([0.3, 1.98, 3.05], [0.27, 0.72, -1.2], 47), BED = { x: -0.22, z: -0.72, y: 0.52, l: 1.8, w: 0.82 };
export const s6b: Film<{ wood: THREE.Material; chk: THREE.Material }> = { set: async (scene, k) => { // the table makes room for the bed; the bed stands with its foot towards us
    const box = new THREE.Box3(), mid = new THREE.Vector3(); scene.children.forEach((o) => { if (o.name === "" && !(o as THREE.Mesh).isMesh && !o.children.length) return; box.setFromObject(o); if (box.isEmpty()) return; box.getCenter(mid); const s = box.getSize(new THREE.Vector3()); if (s.x < 1.6 && s.z < 1.6 && mid.x > -1.3 && mid.x < 0.75 && mid.z > 0.2 && mid.z < 2.6 && mid.y < 1.25) gone.push(o); }); gone.forEach((o) => { o.visible = false; });
    const b = new Bag(), { x, z, y, l, w } = BED, tick = std("#D9CFB8", 0.95), bx = (sx: number, sy: number, sz: number, X: number, Y: number, Z: number) => b.add(worldUV(new THREE.BoxGeometry(sx, sy, sz), 1.1), k.wood, [X, Y, Z]); for (const q of [-1, 1]) { const h = q < 0 ? 1.06 : 0.66; for (const r of [-1, 1]) bx(0.08, h, 0.08, x + r * (w / 2 + 0.01), h / 2, z + q * (l / 2 + 0.04)); bx(w, q < 0 ? 0.42 : 0.2, 0.045, x, q < 0 ? 0.8 : 0.5, z + q * (l / 2 + 0.04)); } for (const r of [-1, 1]) bx(0.04, 0.16, l, x + r * (w / 2 + 0.01), y - 0.17, z); for (let i = 0; i < 26; i++) b.add(worldUV(new THREE.CylinderGeometry(0.072, 0.072, w - 0.05, 12).rotateZ(PI / 2), 0.5), tick, [x, y - 0.075, z - l / 2 + 0.05 + (i * (l - 0.1)) / 25]); b.add(new THREE.SphereGeometry(0.2, 34, 24), std("#F4F0E4", 0.95), [x, y + 0.2, z - l / 2 + 0.19], [-0.9, 0, 0], [1.75, 0.6, 1.15]); bed = b.build("bed"); scene.add(bed); sheetC = cloth(k.chk, [1.9, 1.05], 0.5, 110, 60); scene.add(sheetC.m); },
  view: (f) => { const t = f - T.s6b, c = glide(ramp(t, -6, 42), S0, S1), pullK = tr(t, [0, 0], [6, 0.05], [12, 0.3], [18, 0.4], [26, 0.75], [36, 0.95]), jerk = bump(t, 7, 13) + bump(t, 20, 27), { x, z, y, w } = BED;
    const hop = 0.025 * jerk, D = 2, hipZ = z + 0.02, s = act(c, f, { m: SLEEPER, x: x - 0.02, z: hipZ, y: y - 0.62 + 0.14 + hop, g: 0.12, seed: 1, ex: t < 27 ? { ...E.snooze } : { ...E.sleepy }, up: -0.02, fwd: -0.95 + 0.04 * jerk, look: 0.04, tilt: 0.12 + 0.05 * jerk, feet: { R: { t: [D * (x - 0.13), D * (y + 0.1 + hop), D * (z + 0.72)], h: -0.25, p: -1.1 }, L: { t: [D * (x + 0.12), D * (y + 0.1 + hop), D * (z + 0.76)], h: 0.3, p: -1.1 } }, air: { R: true, L: true }, R: { b: [0.16, 0.5, 0.5] }, L: { b: [0.2, 0.38, 0.5] } });
    const jx = mix(0.6, 0.66, pullK), H: V3 = [jx - 0.2, 0.98 + 0.03 * jerk, mix(-0.02, 0.04, pullK)], j = act(c, f, { m: JACK, x: jx, z: -0.42, g: -0.5, seed: 2, ex: t < 20 ? { ...E.effort } : { ...E.joy }, up: -0.34, sd: -0.06 - 0.12 * jerk, fwd: -0.04 - 0.05 * jerk, look: -0.03, R: { m: [H[0] - 0.09, H[1] - 0.05, H[2]] }, L: { m: [H[0] + 0.09, H[1] + 0.05, H[2] - 0.02] } });
    // the sheet: flat under the sleeper, over the side of the bed, up into Jack's two hands
    const x0 = x - w / 2 + 0.03 + 0.42 * pullK, x1 = x + w / 2 - 0.01, zA = z - 0.35, zB = z + 0.8; sheetC.set((u, v) => { const zz = mix(zA, zB, v), n = Math.sin(v * 17 + u * 5) * 0.5 + Math.sin(v * 31 + 1) * 0.3; if (u < 0.5) { const X = mix(x0, x1, u / 0.5); return [X, y + 0.008 + 0.014 * Math.abs(Math.sin(X * 16 + v * 6)) * (0.4 + pullK) + 0.008 * n, zz]; } const q = (u - 0.5) / 0.5, h = mixV(j.L, j.R, v), e = q ** 1.3; return [mix(x1, h[0], q ** 0.9) + 0.02 * n * (1 - q), mix(y + 0.014, h[1], e) - 0.1 * Math.sin(PI * q) * (0.7 - 0.6 * jerk) + 0.02 * n * (1 - q * 0.6), mix(zz, h[2] + 0.03, q ** 0.9)]; });
    return { c, who: [s, j], put: [[x, 0, z, w * 1.5, 2.2]] }; } };
