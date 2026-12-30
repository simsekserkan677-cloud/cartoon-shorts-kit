// THE SMARTEST MAN IN THE WORLD, now with real volume: round white head, tousled blond hair, navy wool suit, white shirt, yellow tie, brown shoes, thin arms and legs, round hands.
// Metres. The feet stand on y = 0, he looks along +z. R = his right (x < 0 on the picture's left).
import * as THREE from "three"; import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js"; import { blob, body, clamp, ell, mix, patch, rng, rod, smin, smooth, tex, tube, twill, v3, wob, wrap, type P2, type V } from "./lib/geo";
const INK = "#22151A", PI = Math.PI;
export type Face = { /** 0 open … 1 shut */ lid: number; look: P2; /** lift of the right and the left brow, metres */ brow: P2; tiltBrow: number; /** 0 straight … 1 broad smirk */ smirk: number };
export const CALM: Face = { lid: 0.5, look: [0, 0.02], brow: [0.0, 0.012], tiltBrow: 0.1, smirk: 0.75 };
export type Pose = { /** hands and the way the elbows point */ R: V; L: V; eR?: V; eL?: V; fR?: V; fL?: V; /** toes out */ out?: number; head?: { yaw?: number; pitch?: number; roll?: number }; lean?: number; twist?: number; face?: Face };
const HIP = 0.55, NECK = 1.0, ARM = 0.222, LEGL = 0.245;
export const HEAD: V = [0.262, 0.25, 0.25]; const HC: V = [0, 1.235, 0.012];
/** half width and half depth of the jacket at the height y */
const jac = (y: number): P2 => { const K: [number, number, number][] = [[0.5, 0.176, 0.128], [0.56, 0.176, 0.129], [0.68, 0.163, 0.12], [0.8, 0.17, 0.125], [0.9, 0.174, 0.12], [0.955, 0.158, 0.106], [0.992, 0.118, 0.084], [1.02, 0.062, 0.06]]; let i = 0; while (i < K.length - 2 && y > K[i + 1][0]) i++; const a = K[Math.max(0, i - 1)], b = K[i], c = K[i + 1], d = K[Math.min(K.length - 1, i + 2)], t = clamp((y - b[0]) / (c[0] - b[0])); const h = (n: 1 | 2) => { const m0 = (c[n] - a[n]) / (c[0] - a[0] || 1) * (c[0] - b[0]), m1 = (d[n] - b[n]) / (d[0] - b[0] || 1) * (c[0] - b[0]), t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * b[n] + (t3 - 2 * t2 + t) * m0 + (-2 * t3 + 3 * t2) * c[n] + (t3 - t2) * m1; }; return [h(1), h(2)]; };
const EX = 2.5, front = (x: number, y: number) => { const [rx, rz] = jac(y); return rz * Math.pow(Math.max(0, 1 - Math.pow(Math.min(1, Math.abs(x) / rx), EX)), 1 / EX); };
const onHead = (x: number, y: number, off = 0): V => { const [a, b, c] = HEAD, q = Math.sqrt(Math.max(0, 1 - (x / a) ** 2 - (y / b) ** 2)), n = v3([x / a / a, y / b / b, q / c]).normalize(); return [x + n.x * off, y + n.y * off, q * c + n.z * off]; };
const skull = (d: THREE.Vector3): THREE.Vector3 => d.clone().normalize().multiply(v3(HEAD));

export class Man {
  root = new THREE.Group(); torso = new THREE.Group(); head = new THREE.Group(); limbs = new THREE.Group(); m; eyes: { lid: THREE.Group; low: THREE.Group; pupil: THREE.Group }[] = []; brows = new THREE.Group(); mouth = new THREE.Group(); over = 0;
  constructor() {
    const wool = twill("#101B40", "#1C2E5E", "#0A122C"), wool2 = twill("#15224C", "#22366A", "#0E1836"), P = (o: THREE.MeshPhysicalMaterialParameters) => new THREE.MeshPhysicalMaterial(o);
    const silk = tex(256, 256, (c) => { c.fillStyle = "#F0B91E"; c.fillRect(0, 0, 256, 256); c.strokeStyle = "#D7970C"; c.lineWidth = 26; for (let i = -3; i < 6; i++) { c.beginPath(); c.moveTo(i * 64, 256); c.lineTo(i * 64 + 256, 0); c.stroke(); } const r = rng(3); c.globalAlpha = 0.16; for (let i = 0; i < 900; i++) { c.fillStyle = r() > 0.5 ? "#FFF0A8" : "#8A5A00"; c.fillRect(r() * 256, r() * 256, 9, 1.4); } }, 13, 13);
    this.m = {
      skin: P({ color: "#F7F1EA", roughness: 0.52, sheen: 0.5, sheenColor: new THREE.Color("#FFD9C4"), sheenRoughness: 0.5, clearcoat: 0.12, clearcoatRoughness: 0.5 }),
      wool: P({ ...wool, bumpScale: 1.6, roughness: 0.86, sheen: 1, sheenColor: new THREE.Color("#3A5290"), sheenRoughness: 0.45 }), wool2: P({ ...wool2, bumpScale: 1.6, roughness: 0.84, sheen: 1, sheenColor: new THREE.Color("#425A9A"), sheenRoughness: 0.45 }),
      shirt: P({ color: "#F6F6F3", roughness: 0.72, sheen: 0.4 }), tie: P({ map: silk, roughness: 0.42, sheen: 0.6, sheenColor: new THREE.Color("#FFE89A"), clearcoat: 0.15 }),
      shoe: P({ color: "#6E3A1B", roughness: 0.34, clearcoat: 0.6, clearcoatRoughness: 0.22 }), sole: P({ color: "#2A1A12", roughness: 0.8 }), gold: P({ color: "#D9A640", metalness: 0.75, roughness: 0.32 }), eye: P({ color: "#FFFFFF", roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.05 }), pupil: P({ color: "#1B120F", roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.04 }), ink: new THREE.MeshStandardMaterial({ color: "#2A1719", roughness: 0.7 }), mouth: new THREE.MeshStandardMaterial({ color: "#3B1A1C", roughness: 0.6 }), shine: new THREE.MeshBasicMaterial({ color: "#FFFFFF" }),
      hair: P({ vertexColors: false, color: "#FFFFFF", map: tex(256, 64, (c) => { const g = c.createLinearGradient(0, 0, 256, 0); for (const [a, k] of [[0, "#A8690F"], [0.2, "#D79A22"], [0.45, "#F0BC45"], [0.6, "#DFA52C"], [0.85, "#B97A17"], [1, "#A8690F"]] as const) g.addColorStop(a, k); c.fillStyle = g; c.fillRect(0, 0, 256, 64); const r = rng(9); for (let i = 0; i < 95; i++) { c.globalAlpha = 0.22 + 0.3 * r(); c.fillStyle = r() > 0.52 ? "#FFDF85" : "#8A540C"; c.fillRect(r() * 256, 0, 0.8 + 2.2 * r(), 64); } }), roughness: 0.46, sheen: 0.5, sheenColor: new THREE.Color("#FFE9A6"), clearcoat: 0.2, clearcoatRoughness: 0.45 }),
      brow: P({ color: "#B47C24", roughness: 0.7 }),
    };
    this.suit(); this.face(); this.hair(); this.torso.add(this.head); this.root.add(this.torso, this.limbs);
  }
  private suit() {
    const { m, torso } = this, T = (g: THREE.BufferGeometry, k: THREE.Material, ink = 1) => { const o = body(g, k, INK, ink); torso.add(o); return o; };
    // the jacket: one surface with an open front edge below the buttons, soft folds at the waist
    const jacket = wrap((u, v) => { const a = u * 2 * PI, s = v < 0.06 ? 0 : (v - 0.06) / 0.94, y0 = 0.5 + s * 0.52, c = Math.cos(a), z = -Math.sin(a), cut = 0.022 * Math.exp(-((c / 0.2) ** 2)) * (z > 0 ? 1 : 0) * (1 - smooth(0.5, 0.6, y0)), y = y0 + cut, [rx, rz] = jac(y0), q = 1 / Math.pow(Math.abs(c) ** EX + Math.abs(z) ** EX, 1 / EX), side = Math.abs(c) ** 3, f = 1 + 0.02 * Math.sin((y0 - 0.66) * 88 + z * 3 + Math.sin(c * 5)) * Math.exp(-(((y0 - 0.71) / 0.09) ** 2)) * side + 0.012 * Math.sin(a * 5 + 1) * (1 - smooth(0.5, 0.64, y0)), k = v < 0.06 ? 0.86 + 0.14 * Math.sqrt(v / 0.06) : 1; return [c * q * rx * f * k, y + (v < 0.06 ? 0.018 * (1 - v / 0.06) : 0), z * q * rz * f * k]; }, 120, 90, [1.02, 0.55]);
    T(jacket, m.wool);
    const Q = (p: P2[], off: number, th: number, k: THREE.Material, o: Parameters<typeof patch>[4] = {}, ink = 0.8) => T(patch(p, front, off, th, o), k, ink), mir = (p: P2[], s: number): P2[] => s > 0 ? p : p.map(([x, y]): P2 => [-x, y]).reverse();
    Q([[-0.082, 0.985], [-0.03, 1.0], [0.03, 1.0], [0.082, 0.985], [0.066, 0.85], [0.005, 0.7], [-0.066, 0.85]], 0.0005, 0.004, m.shirt);
    // tie: knot, blade, a small dimple under the knot
    Q([[-0.017, 0.94], [0.017, 0.94], [0.036, 0.8], [0.004, 0.725], [-0.032, 0.8]], 0.005, 0.013, m.tie, { bev: 0.006 }); Q([[-0.026, 0.984], [0.026, 0.984], [0.017, 0.94], [-0.017, 0.94]], 0.009, 0.021, m.tie, { bev: 0.009 });
    for (const s of [-1, 1]) {
      Q(mir([[0.012, 0.99], [0.03, 1.012], [0.085, 1.0], [0.082, 0.95], [0.05, 0.93]], s), 0.006, 0.01, m.shirt, { bev: 0.004 });
      Q(mir([[0.076, 1.0], [0.112, 0.985], [0.128, 0.93], [0.106, 0.914], [0.122, 0.892], [0.07, 0.765], [0.004, 0.672], [0.0, 0.69], [0.052, 0.835], [0.068, 0.93]], s), 0.004, 0.0085, m.wool2, { bev: 0.004 });
      Q(mir([[0.062, 0.618], [0.13, 0.624], [0.128, 0.596], [0.062, 0.59]], s), 0.0005, 0.008, m.wool2, { bev: 0.004 });
    }
    Q([[0.104, 0.812], [0.146, 0.817], [0.145, 0.803], [0.104, 0.798]], 0.0005, 0.005, m.wool2, { bev: 0.002 }); Q([[0.109, 0.814], [0.118, 0.836], [0.125, 0.822], [0.133, 0.834], [0.141, 0.816]], 0.0002, 0.006, m.shirt, { bev: 0.003 });
    // the front edge of the jacket, a raised seam, and two buttons
    T(tube(Array.from({ length: 14 }, (_, i): V => { const y = 0.672 - i / 13 * 0.15, x = 0.002 + 0.014 * (i / 13) ** 3; return [x, y, front(x, y) + 0.0005]; }), () => 0.0028, { m: 10 }), m.wool2, 0.5);
    for (const y of [0.652, 0.585]) { const b = body(new THREE.CylinderGeometry(0.0125, 0.0135, 0.006, 32).rotateX(PI / 2), m.gold, INK, 0.7); b.position.set(-0.02, y, front(-0.02, y) + 0.004); torso.add(b); const r = body(new THREE.TorusGeometry(0.0098, 0.0021, 10, 32), m.gold, null); r.position.set(0, 0, 0.003); b.add(r); }
    T(tube([[0, 0.97, 0], [0, 1.06, 0.004]], () => 0.058, { n: 6 }), m.skin); T(tube([[0, 0.985, -0.002], [0, 1.022, 0]], () => 0.067, { n: 6, cap: [false, false] }), m.shirt);
    const hips = new THREE.SphereGeometry(1, 48, 32).scale(0.135, 0.05, 0.095).translate(0, 0.562, 0); T(hips, m.wool);
  }
  private face() {
    const { head, m } = this; head.position.set(...HC); const sk = new THREE.SphereGeometry(1, 96, 72); sk.scale(...HEAD); head.add(body(sk, m.skin, INK, 1.25));
    for (const s of [-1, 1]) {
      const g = new THREE.Group(), p = onHead(s * 0.083, -0.012, -0.012); g.position.set(...p); g.rotation.set(0.03, Math.asin(p[0] / HEAD[0]) * 0.72, 0); g.scale.set(0.047, 0.056, 0.03); head.add(g);
      g.add(body(new THREE.SphereGeometry(1, 48, 36), m.eye, INK, 0.9)); const pupil = new THREE.Group(); g.add(pupil); const pu = body(new THREE.SphereGeometry(1.03, 40, 24, 0, 2 * PI, 0, 0.72).rotateX(PI / 2), m.pupil, null); pu.castShadow = false; pupil.add(pu); const hi = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 12).translate(-0.24, 0.06, 1.0), m.shine); pupil.add(hi); const h2 = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 10).translate(0.2, -0.3, 0.97), m.shine); pupil.add(h2);
      const lid = new THREE.Group(), low = new THREE.Group(); lid.add(body(new THREE.SphereGeometry(1.12, 56, 24, 0, 2 * PI, 0, PI / 2), m.skin, INK, 0.6)); const rim = new THREE.Mesh(new THREE.TorusGeometry(1.12, 0.062, 12, 64).rotateX(PI / 2), m.ink); lid.add(rim); low.add(body(new THREE.SphereGeometry(1.09, 48, 20, 0, 2 * PI, PI * 0.5, PI / 2), m.skin, INK, 0.5)); g.add(lid, low); this.eyes.push({ lid, low, pupil });
    }
    head.add(this.brows, this.mouth);
  }
  expr(f: Face) {
    const { m, eyes, brows, mouth } = this; const drop = (g: THREE.Group) => { for (const c of [...g.children]) { g.remove(c); (c as THREE.Mesh).geometry.dispose(); } }; drop(brows); drop(mouth);
    eyes.forEach((e, i) => { const s = i ? 1 : -1; e.lid.rotation.set(mix(-1.05, 0.62, f.lid), 0, s * -0.07); e.low.rotation.set(0.72 - 0.12 * f.smirk, 0, 0); e.pupil.rotation.set(-f.look[1] * 0.9, f.look[0] * 0.9, 0); });
    for (const [i, s] of [-1, 1].entries()) { const pts = Array.from({ length: 9 }, (_, k): V => { const t = k / 8, x = s * mix(0.036, 0.14, t), y = 0.078 + f.brow[i] + 0.016 * Math.sin(t * PI * 0.9) - (t - 0.35) * f.tiltBrow * 0.02 - (t > 0.6 ? (t - 0.6) * 0.022 : 0); return onHead(x, y, 0.003); }); brows.add(body(tube(pts, (t) => 0.0108 * (0.55 + 0.6 * Math.sin(PI * (0.12 + 0.62 * t))) * (1 - 0.55 * t * t), { flat: 0.6, up: () => new THREE.Vector3(0, 0, 1), n: 36, m: 16 }), m.brow, "#4A2C0C", 0.6)); }
    const q = f.smirk, M = Array.from({ length: 15 }, (_, k): V => { const t = k / 14, x = mix(-0.062, 0.084, t), y = -0.118 + 0.03 * q * t ** 2.2 - 0.016 * Math.sin(PI * t) * (0.5 + q * 0.5) + 0.004 * (1 - t); return onHead(x, y, 0.0008); }); mouth.add(body(tube(M, (t) => 0.0042 * (0.45 + 0.75 * Math.sin(PI * clamp(t, 0.05, 0.96))), { m: 12, n: 60 }), m.mouth, null)); const [ex, ey] = [0.084, -0.118 + 0.03 * q]; mouth.add(body(tube(Array.from({ length: 8 }, (_, k): V => { const t = k / 7 - 0.5; return onHead(ex + 0.006 + 0.007 * Math.cos(t * 2.6), ey + 0.004 + t * 0.034, 0.0006); }), (t) => 0.003 * Math.sin(PI * clamp(t, 0.08, 0.92)), { m: 10 }), m.mouth, null));
  }
  /** tousled hair: a cap that follows the skull, over it three layers of locks that lie on each other */
  private hair() {
    const { head, m } = this, HI = "#6B4210", cr = v3([0.1, 1, -0.28]).normalize(), dir = (az: number, el: number) => v3([Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)]);
    /** where the hair ends, as an angle over the horizon of the head, for each way of looking (0 = forehead) */
    const line = (az: number) => { const a = Math.abs(((az + PI) % (2 * PI) + 2 * PI) % (2 * PI) - PI); return a < 0.75 ? mix(0.62, 0.52, a / 0.75) : a < 1.25 ? mix(0.52, -0.1, smooth(0.75, 1.25, a)) : a < 1.75 ? mix(-0.1, -0.16, (a - 1.25) / 0.5) : mix(-0.16, -0.62, smooth(1.75, 2.6, a)); };
    const cap = wrap((u, v) => { const az = -u * 2 * PI + PI / 2, l = line(az), el = mix(l + 0.03, PI / 2, v), p = skull(dir(az, el)), n = p.clone().normalize(); p.addScaledVector(n, -0.006 + 0.026 * Math.sin(clamp(v * 5) * PI / 2) + 0.003 * Math.sin(az * 23 + el * 4)); return [p.x, p.y, p.z]; }, 160, 40, [5, 0.4]); head.add(body(cap, m.hair, HI, 0.7));
    const r = rng(77), lock = (az0: number, el0: number, az1: number, el1: number, w: number, base: number, arc: number, lift: number, wave: number, ph: number, thick = 0.5) => {
      const a = dir(az0, el0), b = dir(az1, el1), ang = a.angleTo(b), N = 13, ways = Array.from({ length: N }, (_, i) => { const t = i / (N - 1), d = a.clone().multiplyScalar(Math.sin((1 - t) * ang)).addScaledVector(b, Math.sin(t * ang)).normalize(), side = b.clone().addScaledVector(d, -b.dot(d)); if (side.length() < 1e-3) side.copy(b).sub(a); const lat = new THREE.Vector3().crossVectors(d, side.normalize()), p = skull(d), n = d.clone(); return p.addScaledVector(n, base + arc * Math.sin(PI * Math.min(1, t * 1.08)) + lift * t ** 3).addScaledVector(lat, wave * Math.sin(ph + t * 5.2) * (0.35 + t)).toArray() as V; });
      const up = (t: number) => { const i = Math.min(N - 1, Math.round(t * (N - 1))); return v3(ways[i]).normalize(); };
      const g = tube(ways, (t, an) => w * (t < 0.3 ? mix(0.62, 1, smooth(0, 0.3, t)) : Math.pow(Math.max(0.0001, 1 - ((t - 0.3) / 0.7) ** 2.1), 0.8)) * (1 + 0.05 * Math.cos(an * 7)) + 0.0012, { flat: thick, up, n: 44, m: 28 }); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, (i % 29) / 28 * 2 + ph); all.push(g);
    }, all: THREE.BufferGeometry[] = [];
    // hem: sides and back, close to the head
    for (let i = 0; i < 34; i++) { const az = 1.0 + i / 33 * (2 * PI - 2), l = line(az); lock(az + 0.25 * (r() - 0.5) - 0.1, l + 0.62 + 0.12 * r(), az + (r() - 0.5) * 0.26, l - 0.03 - 0.1 * r(), 0.021 + 0.007 * r(), 0.008, 0.01, 0.004 + 0.012 * r(), 0.009, r() * 6); }
    // middle layer, combed away from the crown, with a wave
    for (let i = 0; i < 34; i++) { const az = 0.7 + i / 33 * (2 * PI - 1.4), l = line(az); lock(az + (r() - 0.5) * 0.5, 1.26, az + (r() - 0.5) * 0.45, Math.max(l + 0.34, 0.12) + 0.2 * r(), 0.024 + 0.009 * r(), 0.018, 0.016, 0.01 + 0.022 * r(), 0.014, r() * 6); }
    // fringe: swept over to one side; big and small tips in turn
    const F: [number, number, number, number, number, number][] = [[0.8, 1.0, 1.02, 0.4, 0.028, 0.6], [0.66, 1.08, 0.8, 0.47, 0.03, 2], [0.6, 1.16, 0.56, 0.53, 0.027, 1], [0.5, 1.2, 0.3, 0.47, 0.034, 2.4], [0.4, 1.24, 0.1, 0.56, 0.026, 3], [0.3, 1.24, -0.14, 0.46, 0.036, 0.4], [0.1, 1.22, -0.36, 0.55, 0.026, 1.6], [-0.05, 1.2, -0.58, 0.45, 0.034, 0.2], [-0.35, 1.12, -0.82, 0.42, 0.029, 2.8], [-0.6, 1.05, -1.04, 0.3, 0.028, 1.2]]; F.forEach(([a, b, c, d, w, p], i) => lock(a, b, c, d, w, 0.01 + 0.007 * (i % 2), 0.02, 0.008 + 0.014 * (i % 3), 0.017, p, 0.6));
    // top: locks that fall over each other, tips up here and there
    for (let i = 0; i < 24; i++) { const az = i / 24 * 2 * PI + 0.4 * r(); lock(Math.atan2(cr.x, cr.z) + 0.8 * (r() - 0.5), 1.12 + 0.26 * r(), az, 0.5 + 0.42 * r(), 0.024 + 0.01 * r(), 0.024, 0.02, 0.004 + 0.018 * r(), 0.018, r() * 6, 0.6); }
    for (const [a, b, c, d, l] of [[0.5, 1.35, -0.3, 0.95, 0.042], [2.4, 1.3, 1.5, 0.9, 0.05], [-1.2, 1.3, -1.9, 0.85, 0.045], [3, 1.3, 2.6, 0.8, 0.05]]) lock(a, b, c, d, 0.026, 0.045, 0.02, l, 0.012, a * 3, 0.6);
    head.add(body(mergeGeometries(all), m.hair, HI, 0.75));
  }
  pose(p: Pose) {
    const { limbs, m } = this; for (const c of [...limbs.children]) { limbs.remove(c); c.traverse((o) => (o as THREE.Mesh).geometry?.dispose()); } this.over = 0; const h = p.head ?? {}; this.head.rotation.set(h.pitch ?? 0, h.yaw ?? 0, h.roll ?? 0, "YXZ"); this.torso.position.y = HIP; this.torso.children.forEach((c) => { if (!c.userData.dn) { c.position.y -= HIP; c.userData.dn = 1; } }); this.torso.rotation.set(p.lean ?? 0, p.twist ?? 0, 0, "YXZ"); this.torso.updateMatrix(); this.expr(p.face ?? CALM);
    const bone = (s: THREE.Vector3, t: V, l: number, pole: V) => { const D = v3(t).sub(s), d0 = D.length(), d = Math.min(d0, l * 1.995), u = D.normalize(), q = v3(pole); q.addScaledVector(u, -q.dot(u)).normalize(); this.over = Math.max(this.over, d0 - l * 2); return { k: s.clone().addScaledVector(u, d / 2).addScaledVector(q, Math.sqrt(Math.max(0, l * l - d * d / 4))), e: s.clone().addScaledVector(u, d) }; };
    /** a smooth bend through the joint, never a corner */
    const limb = (s: THREE.Vector3, k: THREE.Vector3, e: THREE.Vector3): V[] => { const c = 0.34, a = k.clone().lerp(s, c), b = k.clone().lerp(e, c), o: V[] = [s.toArray() as V, s.clone().lerp(k, 0.4).toArray() as V]; for (let i = 0; i <= 6; i++) { const t = i / 6, x = 1 - t; o.push(a.clone().multiplyScalar(x * x).addScaledVector(k, 2 * x * t).addScaledVector(b, t * t).toArray() as V); } o.push(k.clone().lerp(e, 0.78).toArray() as V, e.toArray() as V); return o; };
    const fold = (t: number, a: number, at: number, w: number, amp: number) => amp * Math.exp(-(((t - at) / w) ** 2)) * Math.sin(t * 88 + 2.2 * Math.sin(a + 1));
    for (const s of [-1, 1]) {
      const sh = v3([s * 0.142, 0.93 - HIP, 0]).applyMatrix4(this.torso.matrix), hand = s < 0 ? p.R : p.L, B = bone(sh, hand, ARM, (s < 0 ? p.eR : p.eL) ?? [s, -0.2, -0.5]), w = B.e.clone().sub(B.k).normalize(), cuff = B.e.clone().addScaledVector(w, -0.066);
      limbs.add(body(tube(limb(sh, B.k, cuff), (t, a) => mix(0.041, 0.0295, smooth(0, 0.5, t)) + fold(t, a, 0.5, 0.13, 0.0016) + fold(t, a, 0.93, 0.07, 0.0009), { n: 90, m: 30, cap: [true, false] }), m.wool, INK)); const e1 = cuff.clone().addScaledVector(w, 0.001), ring = tube([e1.clone().addScaledVector(w, -0.012).toArray() as V, e1.toArray() as V], () => 0.0385, { n: 4, cap: [false, false], m: 30 }); void ring;
      limbs.add(body(tube([cuff.clone().addScaledVector(w, -0.02).toArray() as V, cuff.clone().addScaledVector(w, 0.014).toArray() as V], () => 0.0262, { n: 4, m: 28 }), m.shirt, INK, 0.8)); const bt = body(new THREE.SphereGeometry(0.0062, 16, 12), m.gold, INK, 0.4); bt.position.copy(cuff).addScaledVector(w, -0.022).add(new THREE.Vector3(s * 0.027, 0, 0.012)); limbs.add(bt);
      const ha = body(new THREE.SphereGeometry(0.057, 48, 36), m.skin, INK, 1.1); ha.position.copy(B.e); limbs.add(ha);
      const ft = (s < 0 ? p.fR : p.fL) ?? [s * 0.085, 0, 0], hp = new THREE.Vector3(s * 0.072, HIP + 0.005, 0), A = bone(hp, [ft[0], ft[1] + 0.085, ft[2]], LEGL, [s * 0.18, 0, 1]);
      limbs.add(body(tube(limb(hp, A.k, A.e.clone().add(new THREE.Vector3(0, -0.022, 0))), (t, a) => mix(0.05, 0.036, smooth(0, 0.6, t)) + fold(t, a, 0.5, 0.1, 0.0014) + fold(t, a, 0.92, 0.09, 0.0022), { n: 90, m: 32, cap: [true, false] }), m.wool, INK)); const shoe = this.shoe(s); shoe.position.set(...ft); shoe.rotation.y = s * (p.out ?? 0.32); limbs.add(shoe);
    }
  }
  private last?: THREE.BufferGeometry[]; private shoe(s: number) {
    const { m } = this; if (!this.last) { const U = (x: number, y: number, z: number) => smin(smin(ell(x, y, z, [0, 0.046, 0.105], [0.056, 0.042, 0.068]), ell(x, y, z, [0, 0.052, 0.0], [0.047, 0.05, 0.062]), 0.05), rod(x, y, z, [0, 0.06, 0], [0, 0.088, -0.004], 0.043, 0.039), 0.03), up = (x: number, y: number, z: number) => Math.max(U(x, y, z), 0.022 - y), so = (x: number, y: number, z: number) => Math.max(U(x, 0.04, z) - 0.006, Math.abs(y - 0.0125) - 0.0125); this.last = [blob(up, [-0.08, 0, -0.09], [0.08, 0.14, 0.2], 0.0042), blob(so, [-0.08, -0.012, -0.09], [0.08, 0.04, 0.2], 0.0042)]; }
    const g = new THREE.Group(); g.add(body(this.last[0].clone(), m.shoe, INK), body(this.last[1].clone(), m.sole, INK)); for (const i of [0, 1, 2]) { const z = 0.052 + i * 0.019, y = 0.093 - i * 0.0068; g.add(body(tube([[-0.021, y - 0.005, z], [0, y + 0.001, z], [0.021, y - 0.005, z]], () => 0.0036, { n: 12, m: 10 }), m.sole, null)); } void s; void wob; return g;
  }
}
