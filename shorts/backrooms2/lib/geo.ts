// Backrooms 2 · real volume: swept tubes, smooth blobs (signed distance → mesh), raised patches of cloth on a body, a thin clean outline.
import * as THREE from "three"; import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js"; import { TessellateModifier } from "three/examples/jsm/modifiers/TessellateModifier.js";
export type V = [number, number, number]; export type P2 = [number, number];
export const v3 = (p: V) => new THREE.Vector3(...p), clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a: number, b: number, q: number) => a + (b - a) * q, smooth = (a: number, b: number, x: number) => { const q = clamp((x - a) / (b - a)); return q * q * (3 - 2 * q); };
export const rng = (s: number) => () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
/** cheap smooth noise in space, -1..1 */
export const wob = (x: number, y: number, z: number) => (Math.sin(x * 1.7 + 2.1 * Math.sin(y * 1.3 + z)) + Math.sin(y * 2.3 + 1.7 * Math.sin(z * 1.9 + x * 0.7)) + Math.sin(z * 2.9 + 1.3 * Math.sin(x * 2.1 + y))) / 3;

// ---------------------------------------------------------------- outline
/** half the width of the outline, as a part of the picture height (0.0011 = about 2 px at 1920) */
export const INK = { value: 0.0011 };
const hullMat = new Map<string, THREE.MeshBasicMaterial>();
export const hull = (color: string, k: number) => { const id = color + k; let m = hullMat.get(id); if (!m) { m = new THREE.MeshBasicMaterial({ color, side: THREE.BackSide }); m.onBeforeCompile = (s) => { s.uniforms.uInk = INK; s.vertexShader = "uniform float uInk;\n" + s.vertexShader.replace("#include <project_vertex>", `vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0); mvPosition.xyz += normalize(normalMatrix * normal) * uInk * ${k.toFixed(3)} * 2.0 * -mvPosition.z / projectionMatrix[1][1]; gl_Position = projectionMatrix * mvPosition;`); }; m.customProgramCacheKey = () => "ink" + k; hullMat.set(id, m); } return m; };
/** a mesh that throws and takes shadows, with its thin outline */
export const body = (g: THREE.BufferGeometry, m: THREE.Material, ink: string | null = "#1C1218", k = 1) => { const o = new THREE.Mesh(g, m); o.castShadow = o.receiveShadow = true; if (ink) { const h = new THREE.Mesh(g, hull(ink, k)); h.userData.ink = true; o.add(h); } return o; };

// ---------------------------------------------------------------- tube
/** a tube along points; r(t, a) = its half width at the length t (0..1) and the angle a; closed round at both ends. flat < 1 presses it along `up`. uv in metres */
export const tube = (pts: V[], r: (t: number, a: number) => number, o: { n?: number; m?: number; flat?: number; up?: (t: number) => THREE.Vector3; cap?: [boolean, boolean] } = {}) => {
  const c = new THREE.CatmullRomCurve3(pts.map(v3), false, "centripetal"), n = o.n ?? 40, m = o.m ?? 24, L = c.getLength(), pos: number[] = [], uv: number[] = [], ix: number[] = []; let N = new THREE.Vector3(), last: THREE.Vector3 | null = null;
  const ring = (p: THREE.Vector3, T: THREE.Vector3, t: number, k: number, s: number) => { if (o.up) { N = o.up(t).clone(); } else if (!last) { N.set(0, 0, 1); if (Math.abs(T.z) > 0.9) N.set(0, 1, 0); } N.addScaledVector(T, -N.dot(T)).normalize(); last = N; const B = new THREE.Vector3().crossVectors(T, N); for (let j = 0; j <= m; j++) { const a = j / m * Math.PI * 2, q = r(t, a) * k, x = Math.cos(a) * q, y = Math.sin(a) * q * (o.flat ?? 1); pos.push(p.x + B.x * x + N.x * y, p.y + B.y * x + N.y * y, p.z + B.z * x + N.z * y); uv.push(j / m * r(0.5, 0) * 6.28, s); } };
  const cap = o.cap ?? [true, true], E = 6; let rows = 0;
  const p0 = c.getPoint(0), t0 = c.getTangent(0), p1 = c.getPoint(1), t1 = c.getTangent(1), f = o.flat ?? 1;
  if (cap[0]) for (let i = 0; i < E; i++) { const a = i / E * Math.PI / 2; ring(p0.clone().addScaledVector(t0, -Math.cos(a) * r(0, 0) * f), t0, 0, Math.max(0.001, Math.sin(a)), -Math.cos(a) * r(0, 0)); rows++; }
  for (let i = 0; i <= n; i++) { const t = i / n; ring(c.getPoint(t), c.getTangent(t), t, 1, t * L); rows++; }
  if (cap[1]) for (let i = E - 1; i >= 0; i--) { const a = i / E * Math.PI / 2; ring(p1.clone().addScaledVector(t1, Math.cos(a) * r(1, 0) * f), t1, 1, Math.max(0.001, Math.sin(a)), L + Math.cos(a) * r(1, 0)); rows++; }
  for (let i = 0; i < rows - 1; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j, b = a + m + 1; ix.push(a, b, a + 1, b, b + 1, a + 1); }
  return closed(grid(pos, uv, ix), m + 1, rows);
};
const grid = (pos: number[], uv: number[], ix: number[]) => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); return g; };
/** the seam of a ring: first and last column get the same normal */
const closed = (g: THREE.BufferGeometry, w: number, rows: number) => { const n = g.attributes.normal; for (let i = 0; i < rows; i++) { const a = i * w, b = a + w - 1, x = n.getX(a) + n.getX(b), y = n.getY(a) + n.getY(b), z = n.getZ(a) + n.getZ(b), l = Math.hypot(x, y, z) || 1; n.setXYZ(a, x / l, y / l, z / l); n.setXYZ(b, x / l, y / l, z / l); } return g; };
/** a surface from a function of (u, v) 0..1; u runs round and closes */
export const wrap = (f: (u: number, v: number) => V, nu: number, nv: number, sc: P2 = [1, 1]) => { const pos: number[] = [], uv: number[] = [], ix: number[] = []; for (let i = 0; i <= nv; i++) for (let j = 0; j <= nu; j++) { pos.push(...f(j / nu, i / nv)); uv.push(j / nu * sc[0], i / nv * sc[1]); } for (let i = 0; i < nv; i++) for (let j = 0; j < nu; j++) { const a = i * (nu + 1) + j, b = a + nu + 1; ix.push(a, a + 1, b, b, a + 1, b + 1); } return closed(grid(pos, uv, ix), nu + 1, nv + 1); };

// ---------------------------------------------------------------- patch of cloth on a body
/** a flat outline (seen from the front) laid over the body: z = the body's front there + off; th = thickness, round edge */
export const patch = (pts: P2[], front: (x: number, y: number) => number, off: number, th: number, o: { edge?: number; soft?: boolean; bev?: number } = {}) => {
  const s = new THREE.Shape(); if (o.soft) s.setFromPoints(new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, 0)), true, "centripetal").getPoints(pts.length * 8).map((p) => new THREE.Vector2(p.x, p.y))); else s.setFromPoints(pts.map((p) => new THREE.Vector2(...p)));
  const b = o.bev ?? th * 0.5; let g: THREE.BufferGeometry = new THREE.ExtrudeGeometry(s, { depth: Math.max(0.0002, th - b), bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: 3, curveSegments: 4 });
  g = new TessellateModifier(o.edge ?? 0.014, 7).modify(g); const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) + front(p.getX(i), p.getY(i)) + off);
  g.deleteAttribute("normal"); g.deleteAttribute("uv"); g = mergeVertices(g, 1e-5); const q = g.attributes.position, uv = new Float32Array(q.count * 2); for (let i = 0; i < q.count; i++) { uv[i * 2] = q.getX(i); uv[i * 2 + 1] = q.getY(i); } g.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); g.computeVertexNormals(); return g;
};

// ---------------------------------------------------------------- blobs
export const smin = (a: number, b: number, k: number) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; }, smax = (a: number, b: number, k: number) => -smin(-a, -b, k);
export const ell = (x: number, y: number, z: number, c: V, r: V) => { const X = (x - c[0]) / r[0], Y = (y - c[1]) / r[1], Z = (z - c[2]) / r[2], k0 = Math.hypot(X, Y, Z), k1 = Math.hypot(X / r[0], Y / r[1], Z / r[2]); return k1 < 1e-9 ? -Math.min(...r) : k0 * (k0 - 1) / k1; };
export const rod = (x: number, y: number, z: number, a: V, b: V, ra: number, rb: number) => { const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], t = clamp(((x - a[0]) * dx + (y - a[1]) * dy + (z - a[2]) * dz) / (dx * dx + dy * dy + dz * dz)); return Math.hypot(x - a[0] - dx * t, y - a[1] - dy * t, z - a[2] - dz * t) - mix(ra, rb, t); };
/** surface nets: the zero level of f inside the box lo..hi, cells of the size h; paint = colour of a point */
export const blob = (f: (x: number, y: number, z: number) => number, lo: V, hi: V, h: number, paint?: (x: number, y: number, z: number) => THREE.Color) => {
  const nx = Math.ceil((hi[0] - lo[0]) / h) + 1, ny = Math.ceil((hi[1] - lo[1]) / h) + 1, nz = Math.ceil((hi[2] - lo[2]) / h) + 1, F = new Float32Array(nx * ny * nz), id = (i: number, j: number, k: number) => i + nx * (j + ny * k);
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) F[id(i, j, k)] = f(lo[0] + i * h, lo[1] + j * h, lo[2] + k * h);
  const V = new Int32Array(nx * ny * nz).fill(-1), pos: number[] = [], ix: number[] = [];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) { let n = 0, x = 0, y = 0, z = 0; const q = (a: number, b: number, c: number) => F[id(i + a, j + b, k + c)], e = (a: V, b: V) => { const p = q(...a), r = q(...b); if (p < 0 !== r < 0) { const t = p / (p - r); x += mix(a[0], b[0], t); y += mix(a[1], b[1], t); z += mix(a[2], b[2], t); n++; } };
    for (const [a, b] of EDGES) e(a, b); if (n) { V[id(i, j, k)] = pos.length / 3; pos.push(lo[0] + (i + x / n) * h, lo[1] + (j + y / n) * h, lo[2] + (k + z / n) * h); } }
  const quad = (a: number, b: number, c: number, d: number, s: boolean) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; if (s) ix.push(a, b, c, a, c, d); else ix.push(a, c, b, a, d, c); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const a = F[id(i, j, k)] < 0; if (a !== F[id(i + 1, j, k)] < 0) quad(V[id(i, j - 1, k - 1)], V[id(i, j, k - 1)], V[id(i, j, k)], V[id(i, j - 1, k)], a); if (a !== F[id(i, j + 1, k)] < 0) quad(V[id(i - 1, j, k - 1)], V[id(i - 1, j, k)], V[id(i, j, k)], V[id(i, j, k - 1)], a); if (a !== F[id(i, j, k + 1)] < 0) quad(V[id(i - 1, j - 1, k)], V[id(i, j - 1, k)], V[id(i, j, k)], V[id(i - 1, j, k)], a); }
  const N = new Float32Array(pos.length), uv = new Float32Array(pos.length / 3 * 2), col = paint ? new Float32Array(pos.length) : null, d = h * 0.5; for (let i = 0; i < pos.length; i += 3) { const x = pos[i], y = pos[i + 1], z = pos[i + 2], a = f(x + d, y, z) - f(x - d, y, z), b = f(x, y + d, z) - f(x, y - d, z), c = f(x, y, z + d) - f(x, y, z - d), l = Math.hypot(a, b, c) || 1; N[i] = a / l; N[i + 1] = b / l; N[i + 2] = c / l; uv[i / 3 * 2] = x + z; uv[i / 3 * 2 + 1] = y + z * 0.3; if (col) paint!(x, y, z).toArray(col, i); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.BufferAttribute(N, 3)); g.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); if (col) g.setAttribute("color", new THREE.BufferAttribute(col, 3)); g.setIndex(ix); return g;
};
const EDGES: [V, V][] = []; for (const a of [0, 1]) for (const b of [0, 1]) EDGES.push([[0, a, b], [1, a, b]], [[a, 0, b], [a, 1, b]], [[a, b, 0], [a, b, 1]]);

// ---------------------------------------------------------------- painted surfaces
export const tex = (w: number, h: number, draw: (c: CanvasRenderingContext2D) => void, rx = 1, ry = 1, color = true) => { const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d")!); const t = new THREE.CanvasTexture(cv); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 16; if (color) t.colorSpace = THREE.SRGBColorSpace; return t; };
/** woven wool: diagonal twill, single lighter and darker threads. uv in metres; one tile = 9 cm */
export const twill = (base: string, lite: string, deep: string) => { const N = 512, draw = (bump: boolean) => (c: CanvasRenderingContext2D) => { c.fillStyle = bump ? "#808080" : base; c.fillRect(0, 0, N, N); const r = rng(5); for (let i = 0; i < 64; i++) for (let j = 0; j < 64; j++) { const q = (i + j) % 4, v = r(); c.globalAlpha = bump ? 1 : 0.3 + 0.35 * v; c.fillStyle = bump ? (q < 2 ? "#D8D8D8" : "#3A3A3A") : q < 2 ? lite : deep; c.fillRect(i * 8, j * 8, 8, 8); } c.globalAlpha = bump ? 0.1 : 0.05; for (let i = 0; i < 260; i++) { c.fillStyle = r() > 0.5 ? (bump ? "#FFFFFF" : lite) : (bump ? "#000000" : deep); if (r() > 0.5) c.fillRect(0, Math.floor(r() * 64) * 8, N, 8); else c.fillRect(Math.floor(r() * 64) * 8, 0, 8, N); } c.globalAlpha = 1; }; return { map: tex(N, N, draw(false), 11, 11), bumpMap: tex(N, N, draw(true), 11, 11, false) }; };
