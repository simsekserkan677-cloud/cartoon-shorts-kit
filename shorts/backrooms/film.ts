// Backrooms, episode 1 · the silent 15 seconds: 7 shots, 450 frames.
import * as THREE from "three"; import { blob, hall, H, lampZ, LAMPS, W, type Hall } from "./hall"; import { room, Ripple, WX } from "./room"; import { U } from "./lib/card3d"; import { rng } from "./lib/pen"; import type { Expr, Pose } from "./lib/puppet"; import { Card, clamp, joints, keys, lerp, Man, ramp, RUN, runAt, Thing, type V } from "./lib/space";
export const SHOTS: { n: string; a: number; b: number }[] = [["01_run", 0, 62], ["02_chase", 62, 120], ["03_lean", 120, 208], ["04_out", 208, 240], ["05_rise", 240, 296], ["06_look", 296, 360], ["07_corner", 360, 450]].map(([n, a, b]) => ({ n: n as string, a: a as number, b: b as number }));
const X: Record<string, Expr> = {
  cool: { eye: "dot", brow: [1, 0, 3], mouth: "smirk", m: 1.3 }, push: { eye: "dot", brow: [2, 0, 1], mouth: "clench", m: 0.95, sweat: 1 }, back: { eye: "wide", brow: [-3, 2, 5], mouth: "o", m: 1, look: [0.9, -0.3], sweat: 1 }, sure: { eye: "dot", brow: [0, 1, 4], mouth: "grin", m: 1.05, sweat: 1 },
  smug: { eye: "happy", brow: [0, 1, 4], mouth: "smirk", m: 1.3 }, huh: { eye: "wide", brow: [-2, 2, 4], mouth: "o", m: 0.8, look: [0.9, 0.1] }, shock: { eye: "wide", brow: [-2, 2, 6], mouth: "gasp", m: 1.15 }, daze: { eye: "squint", brow: [-3, 2, 1], mouth: "wobble", m: 0.9 }, wake: { eye: "half", brow: [-1, 1, 2], mouth: "flat", m: 0.9 }, calm: { eye: "dot", brow: [0, 0, 1], mouth: "flat", m: 0.9 }, shut: { eye: "closed", brow: [0, 0, 1], mouth: "flat", m: 0.9 },
};
const e = (n: string, o: Partial<Expr> = {}): Expr => ({ ...X[n], ...o }), idle = { R: { h: [-40, -4] }, L: { h: [40, -4] } } as Pick<Pose, "R" | "L">;
export type Clip = { cam: THREE.PerspectiveCamera; scene: THREE.Scene; step: (f: number) => void; draw: () => void; man: Man; thing?: Thing };
const open = (cv: HTMLCanvasElement, fov: number) => { const r = new THREE.WebGLRenderer({ canvas: cv, antialias: true, preserveDrawingBuffer: true }); r.setSize(cv.width, cv.height, false); r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.05; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(fov, 9 / 16, 0.1, 80); scene.add(cam); return { r, scene, cam, draw: () => r.render(scene, cam) }; };
const aim = (c: THREE.PerspectiveCamera, p: number[], t: number[], roll = 0) => { c.position.set(p[0], p[1], p[2]); c.up.set(Math.sin(roll), Math.cos(roll), 0); c.lookAt(t[0], t[1], t[2]); c.updateMatrixWorld(true); };
/** a veil over the whole picture: cream light for the way into the memory; edge = only the rim */
const veil = (cam: THREE.PerspectiveCamera) => { const cv = document.createElement("canvas"); cv.width = 270; cv.height = 480; const c = cv.getContext("2d")!, t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthTest: false, depthWrite: false, toneMapped: false, fog: false })); m.renderOrder = 20; const h = 2 * 0.2 * Math.tan(cam.fov * Math.PI / 360); m.scale.set(h * cam.aspect * 1.01, h * 1.01, 1); m.position.z = -0.2; cam.add(m);
  return (all: number, edge: number) => { m.visible = all > 0.002 || edge > 0; c.clearRect(0, 0, 270, 480); c.save(); c.translate(135, 240); c.scale(0.62, 1); const g = c.createRadialGradient(0, 0, 175, 0, 0, 300); g.addColorStop(0, `rgba(255,240,212,${all})`); g.addColorStop(1, `rgba(255,240,212,${Math.min(1, all + edge)})`); c.fillStyle = g; c.fillRect(-300, -300, 600, 600); c.restore(); t.needsUpdate = true; }; };
const spots = (s: THREE.Scene, n: number, w = 0.34, d = 0.2, a = 0.6) => Array.from({ length: n }, () => blob(s, w, d, a));
const put = (b: THREE.Mesh, x: number, z: number, k: number, y = 0.006) => { b.position.set(x, y, z); b.scale.setScalar(Math.max(0.001, k)); b.visible = k > 0.02; };

// ---------- 0-4 s: the run. One movement for both shots: the man's place depends only on the frame of the film.
const manZ = (F: number) => -13.2 + F * RUN.V, manX = (F: number) => -0.26 + 0.05 * Math.sin(F * 0.05), GAP = 2.35, TN = 26, TS = 0.44;
const thingAt = (F: number) => { const duty = 2 * TS / (TN * RUN.V), ft = (ph: number): [number, number] => { const q = ((ph % 1) + 1) % 1; if (q < duty) return [TS - q / duty * 2 * TS, 0]; const s = (q - duty) / (1 - duty), T = -TN * RUN.V * (1 - duty), h = s * s * (3 - 2 * s); return [-TS + 2 * TS * h + T * (2 * s ** 3 - 3 * s * s + s), 0.3 * Math.sin(Math.PI * s) ** 1.3]; }, p = F / TN; return { R: ft(p), L: ft(p + 0.5), sw: Math.cos((p - duty / 2) * 2 * Math.PI) }; };
const lights = (h: Hall, F: number, z: number) => { for (let i = 0; i < LAMPS; i++) { const d = z - (lampZ(i) - 0.75), n = Math.floor(F / 2), fl = rng(n * 17 + i)(); let k = 1; if (d > 0) k = d > 0.62 ? 0 : fl > 0.5 ? 0.75 : 0.06; else if (d > -0.5) k = fl > 0.7 ? 0.45 : 1; h.set(i, k); } };
const run = (second: boolean) => async (cv: HTMLCanvasElement): Promise<Clip> => {
  const S = open(cv, second ? 50 : 54), { scene, cam } = S, h = hall(scene, [[-1, -4.4, -6.0], [1, -8.6, -10.6], [-1, -13, -14.8]]), a = second ? 62 : 0, man = new Man(scene), thing = new Thing(scene), b = spots(scene, 2), tb = spots(scene, 2, 0.4, 0.24), body = blob(scene, 0.7, 0.42, 0.5), v = veil(cam);
  const step = (f: number) => {
    const F = f + a, z = manZ(F), x = second ? 0.175 + 0.03 * Math.sin(F * 0.05) : manX(F), gap = second ? lerp(2.15, 1.7, f / 57) : GAP, q = f / (second ? 57 : 61), sway = 0.02 * Math.sin(F * 0.21), bob = 0.012 * Math.sin(F * 0.7);
    if (second) aim(cam, [lerp(-0.16, -0.06, q) + sway, lerp(1.12, 1.0, q) + bob, z + lerp(2.5, 2.22, q)], [lerp(-0.02, 0, q), lerp(1.34, 1.4, q), z - 0.4], -0.03); else aim(cam, [lerp(0.5, 0.22, q) + sway, lerp(0.62, 0.95, q) + bob, z + lerp(2.75, 2.45, q)], [lerp(0.02, -0.04, q), lerp(1.12, 1.16, q), z - 0.4], 0.025);
    lights(h, F, z - gap);
    const r = runAt(F), look = second ? ramp(f, 12, 18) * (1 - ramp(f, 32, 38)) : 0; man.place(x, 0, z, cam); const ex = second ? f > 15 && f < 35 ? e("back", { look: [-0.9, -0.3] }) : f >= 35 ? e("sure") : e("push") : F % 47 > 43 ? e("push", { eye: "closed" }) : e("push");
    man.pose({ e: ex, ...idle, hip: [0, r.hip / U], lean: r.roll * 0.6, turn: (second ? 0.05 : -0.12) - 0.6 * look, tilt: -r.roll - 0.05 * look, nod: 2.5 * Math.cos(F / RUN.N * 4 * Math.PI + 1.2), j: joints(man, cam, x, z, r.hip, { ...r }) });
    [0, 1].forEach((i) => put(b[i], x + r.ank[i][0], z + r.ank[i][2] + 0.03, 1 - r.low[i] * 3.4)); put(body, x, z, 0.95);
    const t = thingAt(F), tz = z - gap, tx = (second ? -0.47 : 0.42) + 0.05 * Math.sin(F * 0.11), sc = 1.045; thing.place(tx, 0, tz, cam); const on = (p: V): [number, number] => { const o = thing.on([tx + p[0], p[1], tz + p[2]], cam); return [o[0] / sc, o[1] / sc]; }, fo = (k: number, g: [number, number]): [number, number] => { const o = on([k * 0.12, g[1], g[0]]); return [o[0], -o[1]]; };
    thing.pose({ f: F * 2, shake: 1.5, bow: -7 + 3 * Math.sin(F * 0.24), tilt: 0.1 * Math.sin(F * 0.31), R: on([-0.34 - 0.05 * t.sw, 1.12 - 0.2 * t.sw, 0.25 - 0.4 * t.sw]), L: on([0.46, 1.12 + 0.2 * t.sw, 0.25 + 0.4 * t.sw]), fR: fo(-1, t.R), fL: fo(1, t.L), look: [second ? 0.5 : -0.6, 0.7] });
    [t.R, t.L].forEach((g, i) => put(tb[i], tx + (i ? 0.13 : -0.13), tz + g[0] + 0.03, 1 - g[1] * 2.8)); v(second ? ramp(f, 53, 58) : 0, 0);
  }; return { ...S, step, man, thing };
};

// ---------- 4-7 s: the bedroom: he leans on the wall, the wall turns to water, he falls through
const lean = async (cv: HTMLCanvasElement): Promise<Clip> => {
  const S = open(cv, 52), { scene, cam } = S, { rip } = room(scene), man = new Man(scene, true), b = spots(scene, 2), v = veil(cam); const glow = new THREE.PointLight(0xffd84a, 0, 2.4, 1.4); glow.position.set(WX - 0.16, 1.0, 0.1); scene.add(glow);
  const Z = 0, X0 = 0.36;
  const step = (f: number) => {
    const q = f / 87; aim(cam, [lerp(-0.62, -0.42, ramp(f, 0, 87)), lerp(1.22, 1.12, q), lerp(2.72, 2.2, q)], [lerp(0.24, 0.5, ramp(f, 0, 60)), lerp(1.02, 0.92, q), -0.3]);
    // 0-22 he lets himself sink against the wall · 22-42 proud · 42 the wall gives way · 50-76 through it
    const l = ramp(f, 2, 22), soft = ramp(f, 48, 60), fall = clamp((f - 57) / 36), g = fall * fall, x = X0 + 0.1 * soft + 1.15 * g, roll = -(0.1 * soft + 1.32 * g ** 0.8), fly = ramp(f, 55, 66);
    man.place(x, 0.42 * Math.sin(Math.PI * Math.min(1, g * 0.9)) * 0.5, Z, cam, roll, -0.2); const kick = Math.sin(f * 0.75), ex = f < 13 ? e("cool") : f < 48 ? e("smug") : f < 57 ? e("huh") : e("shock"), blink = f > 6 && f < 10;
    man.pose({ e: blink ? e("cool", { eye: "closed" }) : ex, hip: [lerp(0, 9, l), lerp(72, 70, l) - 1 * Math.sin(f * 0.2) * (1 - fly)], lean: lerp(0, 0.17, l) + 0.12 * fly, turn: lerp(0.1, -0.1, l) + 0.5 * (ramp(f, 46, 51) - ramp(f, 57, 62)), tilt: lerp(0, -0.12, l) - 0.1 * fly, nod: 1.2 * Math.sin(f * 0.2),
      R: { h: [lerp(-41, -34, l) - 24 * fly + 5 * kick * fly, lerp(-3, -24, l) - 62 * fly + 10 * kick * fly], b: 1 }, L: { h: [lerp(40, 56, l) - 4 * fly, lerp(-6, -76, l) + 4 * fly], b: 1 }, fR: [-22 - 12 * fly, (16 + 10 * kick) * fly, -1], fL: [lerp(21, 15, l) + 4 * fly, (20 - 12 * kick) * fly, 1], kR: 1, kL: -1 });
    rip.set(-Z, 1.0 - 1.3, f - 45, 0.032 * ramp(f, 45, 55)); glow.intensity = 3.2 * ramp(f, 48, 62); [-1, 1].forEach((k, i) => put(b[i], X0 + k * 0.13, Z + 0.03, 1 - fly)); v(1 - ramp(f, -3, 9), 0.55);
  }; return { ...S, step, man };
};
// ---------- 7-8 s: he drops out of the yellow wallpaper onto the wet carpet
const out = async (cv: HTMLCanvasElement): Promise<Clip> => {
  const S = open(cv, 58), { scene, cam } = S; hall(scene, [[1, -2.2, -3.8], [-1, -4.6, -6.2], [1, -8, -9.6]], { far: -46, fog: 0x8f7a38, thick: 0.045 }); const man = new Man(scene, true), body = blob(scene, 1.7, 0.6, 0.55);
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.93, 1, 72), new THREE.MeshBasicMaterial({ color: 0xfff0b0, transparent: true, depthWrite: false })), rings = [0, 1, 2].map(() => { const m = ring.clone(); m.material = (ring.material as THREE.MeshBasicMaterial).clone(); m.rotation.y = Math.PI / 2; m.position.set(-W / 2 + 0.012, 0.86, 0); scene.add(m); return m; });
  const r = rng(77), drops = Array.from({ length: 44 }, () => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.009 + r() * 0.014, 10, 8), new THREE.MeshStandardMaterial({ color: 0xeaf6fb, roughness: 0.05, transparent: true, opacity: 0.85 })); scene.add(m); return { m, x: r() > 0.25 ? -0.75 + r() * 0.95 : 1.0, vx: (r() - 0.5) * 0.05, vy: 0.035 + r() * 0.05, vz: (r() - 0.35) * 0.045 }; });
  const step = (f: number) => {
    const hit = 15, q = clamp((f + 3) / (hit + 3)), k = f < hit ? 0 : Math.exp(-(f - hit) * 0.28) * Math.cos((f - hit) * 0.9), knock = f < hit ? 0 : 0.018 * Math.exp(-(f - hit) * 0.3) * Math.sin((f - hit) * 1.9);
    aim(cam, [0.12, lerp(0.85, 0.55, f / 31) + knock, lerp(3.7, 3.5, f / 31)], [0.05, lerp(0.9, 0.7, ramp(f, 0, 24)) + knock, 0]);
    const x = lerp(-2.05, -0.86, q ** 0.9) + 0.03 * ramp(f, hit, 24), y = lerp(0.62, 0.365, q * q) - 0.06 * ramp(f, hit + 1, hit + 9) + (f >= hit ? 0.05 * Math.sin(clamp((f - hit) / 7) * Math.PI) : 0), fly = 1 - ramp(f, hit - 1, hit + 5), kick = Math.sin(f * 0.8);
    man.place(x, y, 0.1, cam, -lerp(0.85, 1.51, q) - 0.03 * k, 0.05); man.pose({ e: f < hit ? e("shock") : f < hit + 12 ? e("daze") : e("shut"), hip: [0, 70], turn: 0.05, tilt: 0.04 * k, R: { h: [lerp(-30, -52, fly), lerp(-20, -92, fly) + 6 * kick * fly] }, L: { h: [lerp(14, 38, fly), lerp(-34, -24, fly)] }, fR: [-20 - 8 * fly, 6 + 12 * fly + 8 * kick * fly, -1], fL: [15, 6 * fly - 6 * kick * fly, 1], kR: 1, kL: -1 });
    put(body, 0.02, 0.12, ramp(f, 5, hit)); rings.forEach((m, i) => { const t = f - i * 5, s = 0.2 + t * 0.055; m.visible = t > 0; m.scale.setScalar(s); (m.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 0.5 - t * 0.022); });
    drops.forEach((d) => { const t = f - hit, yy = 0.03 + d.vy * t - 0.0042 * t * t; d.m.visible = t > 0 && yy > 0.004; d.m.position.set(d.x + d.vx * t, yy, 0.25 + d.vz * t); });
  }; return { ...S, step, man };
};
// ---------- 8-10 s: up from the wet carpet
const FT: [V, V] = [[-0.115, 8 * U, 0], [0.115, 8 * U, 0]];
const rise = async (cv: HTMLCanvasElement): Promise<Clip> => {
  const S = open(cv, 52), { scene, cam } = S; hall(scene, [[1, -2.2, -3.8], [-1, -4.6, -6.2], [1, -8, -9.6]], { far: -46, fog: 0x8f7a38, thick: 0.045 }); const man = new Man(scene), b = spots(scene, 2), seat = blob(scene, 0.8, 0.5, 0.65), r = rng(5);
  const drops = Array.from({ length: 12 }, (_, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.009, 10, 8), new THREE.MeshStandardMaterial({ color: 0xe6dcae, roughness: 0.1 })); scene.add(m); return { m, x: (r() - 0.5) * 0.36, t: 8 + i * 3.4, z: r() * 0.1 }; });
  const step = (f: number) => {
    const u = ramp(f, 14, 40), hip = lerp(0.105, 0.47, u) + 0.004 * Math.sin(f * 0.2), back = lerp(-0.33, 0, ramp(f, 10, 34)), z = 0.1 + back, q = ramp(f, 0, 55), duck = Math.sin(clamp((f - 10) / 26) * Math.PI);
    aim(cam, [lerp(-0.42, -0.1, q), lerp(0.42, 0.95, q), lerp(1.95, 2.35, q)], [lerp(0.02, 0.02, q), lerp(0.66, 0.98, q), -0.2]);
    const hand = (k: number): V => { const [x, y, w] = keys(f, [0, 0.33, 0.09, -0.04], [8, 0.33, 0.09, -0.04], [17, 0.19, 0.36, 0.24], [27, 0.19, 0.42, 0.12], [42, 0.28, 0.5, 0.02]); return [k * x, y, w]; };
    man.place(0, 0, z, cam); const shake = f < 9 ? 0.09 * Math.sin(f * 1.5) * (1 - f / 9) : 0, ex = f < 5 ? e("shut") : f < 14 ? e("wake") : f < 17 ? e("shut") : f < 30 ? e("wake", { look: [0, 0.6] }) : f < 46 ? e("calm") : e("calm", { look: [-0.9, 0] });
    man.pose({ e: ex, ...idle, hip: [0, hip / U], turn: 0.1 - 0.55 * ramp(f, 40, 52), tilt: shake + 0.05 * duck, nod: 11 * duck, j: joints(man, cam, 0, z, hip, { ank: FT.map((p) => [p[0], p[1], p[2] - back]) as [V, V], toe: [-0.6, 0.6], hand: [hand(-1), hand(1)], knee: [[-0.35, 0.9, 0.7], [0.35, 0.9, 0.7]], elbow: [[-1, 0.1, -0.5], [1, 0.1, -0.5]], legsOver: hip < 0.33 }) });
    FT.forEach((p, i) => put(b[i], p[0], 0.13, 1)); put(seat, 0, z, 1.05 - 0.5 * u); drops.forEach((d) => { const t = f - d.t, y0 = hip + 0.02, y = y0 - 0.0055 * t * t; d.m.visible = t > 0 && y > 0.01; d.m.position.set(d.x, y, z + 0.06 + d.z); });
  }; return { ...S, step, man };
};
// ---------- 10-12 s: he looks round: yellow corridors without end
const look = async (cv: HTMLCanvasElement): Promise<Clip> => {
  const S = open(cv, 56), { scene, cam } = S; hall(scene, [[-1, -0.9, -2.6], [1, -2.2, -3.8], [-1, -4.6, -6.2], [1, -5.6, -7.2], [-1, -8.6, -10.4], [1, -10, -12]], { far: -46, fog: 0x8f7a38, thick: 0.04 }); const man = new Man(scene), b = spots(scene, 2);
  const step = (f: number) => {
    const q = ramp(f, -8, 72), a = lerp(0.4, -0.3, q), d = lerp(2.55, 2.85, q); aim(cam, [Math.sin(a) * d, lerp(1.35, 1.6, q), Math.cos(a) * d], [lerp(0.1, -0.05, q), lerp(1.16, 1.12, q), -0.3]);
    const [t] = keys(f, [0, -0.62], [14, -0.62], [32, 0.62], [46, 0.62], [60, 0.1]), tie = ramp(f, 14, 26) * (1 - ramp(f, 48, 60)), br = Math.sin(f * 0.17); man.place(0, 0, 0.1, cam);
    man.pose({ e: (f > 21 && f < 26) || (f > 50 && f < 54) ? e("shut") : e(f > 40 ? "cool" : "calm", { look: [clamp(t * 1.5, -1, 1), 0], ...(f > 40 ? { m: 0.9 } : {}) }), hip: [1.5 * Math.sin(f * 0.08), 72.5 + 0.5 * br], turn: t, tilt: 0.05 * t, nod: 0.8 * br, R: { h: [lerp(-42, -8, tie), lerp(-2, -50, tie) + 1.6 * Math.sin(f * 0.6) * tie], b: 1 }, L: { h: [41 + br, -5], b: 1 } });
    [-22, 22].forEach((x, i) => { const p = man.at(x, 0); put(b[i], p.x, p.z + 0.02, 1); });
  }; return { ...S, step, man };
};
// ---------- 12-15 s: the face at the corner; he looks at us and smiles
const corner = async (cv: HTMLCanvasElement): Promise<Clip> => {
  const S = open(cv, 50), { scene, cam } = S, h = hall(scene, [[1, -2.45, -4.2], [-1, -4.6, -6.2], [1, -8, -9.6]], { far: -46, fog: 0x8f7a38, thick: 0.045, stub: [0.47, -2.2] }), man = new Man(scene), thing = new Thing(scene, true, 5), b = spots(scene, 2), tb = spots(scene, 2, 0.4, 0.24);
  const step = (f: number) => {
    const q = f / 89; aim(cam, [lerp(-0.1, -0.15, q), 1.58, lerp(2.6, 2.36, ramp(f, -30, 100))], [lerp(-0.13, -0.15, q), lerp(1.42, 1.46, q), -0.6]);
    const br = Math.sin(f * 0.15), to = ramp(f, 44, 58), sm = f >= 58, x = -0.3; man.place(x, 0, 0.1, cam);
    man.pose({ e: f > 45 && f < 50 ? e("shut") : sm ? e("cool", { m: lerp(0.8, 1.3, ramp(f, 58, 72)) }) : e("calm", { look: [lerp(-0.9, 0, to), 0] }), hip: [1.2 * Math.sin(f * 0.07), 72.5 + 0.5 * br], turn: lerp(-0.5, 0.08, to), tilt: -0.05 * to, nod: 0.9 * br, R: { h: [-41, -3 + br], b: 1 }, L: { h: [40, -4 - br], b: 1 } }); [-0.14, 0.14].forEach((k, i) => put(b[i], x + k, 0.13, 1));
    const [s] = keys(f, [2, 0], [40, 0.72], [89, 1]), tx = lerp(1.4, 0.55, s), tz = -2.72; thing.place(tx, 0, tz, cam, 0, 0); const hx = lerp(0.9, 0.375, ramp(f, 4, 26));
    thing.pose({ f: f + 900, shake: 0.7, bow: lerp(-6, -16, s), tilt: 0.05 * Math.sin(f * 0.13), R: [(hx - tx) / U / 1.045, -1.42 / U / 1.045], L: [48, -92], look: [-0.7, 0.6] }); [-0.13, 0.13].forEach((k, i) => put(tb[i], tx + k, tz + 0.03, 1));
    const dip = (a: number) => ramp(f, a - 3, a) * (1 - ramp(f, a, a + 5)); h.set(2, 0.85 - 0.55 * Math.max(dip(9), dip(38))); h.set(3, 0.85 - 0.6 * ramp(f, 4, 40));
  }; return { ...S, step, man, thing };
};
const OPEN = [run(false), run(true), lean, out, rise, look, corner];
export const CLIPS = SHOTS.map((s, i) => ({ name: s.n, n: s.b - s.a, open: OPEN[i] }));
/** measured in every frame: arm or leg too short, head or hand over the edge of the picture */
export const check = (C: Clip, f: number) => {
  const L: [string, number, number][] = [], m = C.man, at = (c: Card, x: number, y: number) => { const p = c.at(x, y).project(C.cam); return [(p.x + 1) / 2, (1 - p.y) / 2]; }; if (m.reach > 0.012) L.push(["REACH", f, m.reach]); if (m.rep.over > 1.5) L.push(["REACH2D", f, m.rep.over]);
  const [hx, hy, a, b] = m.rep.head, gone = m.at(hx, hy).x; if (Math.abs(gone) < W / 2 - 0.2 && !(m.mesh.position.x > 0.4)) for (const [x, y] of [[-a - 7, 0], [a + 7, 0], [0, -b - 15], [0, b]]) { const [u, v] = at(m, hx + x, hy + y); if (u < 0.01 || u > 0.99 || v < 0.01 || v > 0.99) L.push(["HEAD_EDGE", f, u < 0.01 || u > 0.99 ? u : v]); }
  for (const p of m.rep.hands) for (const k of [-12, 12]) { const [u, v] = at(m, p[0] + k, p[1]); if (v < 1 && (u < 0.005 || u > 0.995) && !(m.mesh.position.x > 0.4)) L.push(["HAND_EDGE", f, u]); }
  if (C.thing) for (const p of [C.thing.p.R, C.thing.p.L]) for (const k of [-14, 14]) { const [u, v] = at(C.thing, (p[0] + k) * 1.045, p[1] * 1.045); if (v < 1 && (u < 0.005 || u > 0.995)) L.push(["THING_HAND_EDGE", f, u]); }
  return L;
}; void H; void Ripple;
