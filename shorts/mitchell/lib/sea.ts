// Mitchell short · THE SEA: a big ocean plane with moving waves, foam caps and sky reflections, water spouts, smoke columns, gulls.
import * as THREE from "three";
import { canvasTex } from "../../goddard/lib/paper";
import { rand } from "../../goddard/lib/set";

/** ocean at y = 0. k = wave size (1 = open sea, 0.4 = harbour) */
export function ocean(o: { deep?: string; light?: string; k?: number; foam?: number; size?: number } = {}) {
  const u = { uT: { value: 0 }, uK: { value: o.k ?? 1 }, uDeep: { value: new THREE.Color(o.deep ?? "#0E4F7A") }, uLight: { value: new THREE.Color(o.light ?? "#2FA3B8") }, uFoam: { value: o.foam ?? 1 }, uOff: { value: new THREE.Vector2() } };
  const m = new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.22, metalness: 0.0, envMapIntensity: 0.9 });
  m.onBeforeCompile = (s) => { Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vSea; uniform vec2 uOff;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvSea = (modelMatrix * vec4(position, 1.0)).xyz;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 vSea; uniform vec2 uOff; uniform float uT, uK, uFoam; uniform vec3 uDeep, uLight;
float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x), mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x), f.y); }
float seaH(vec2 p, float d){ float t = uT, h = 0.0; p = (p + uOff) / uK;
  h += 0.55*sin(dot(p, vec2(0.21,0.12)) + t*1.1 + 1.4*vn(p*0.05));
  h += 0.34*sin(dot(p, vec2(-0.16,0.33)) + t*1.5 + 2.0*vn(p*0.09+3.0));
  float a = 1.0/(1.0 + d*0.012); h += a*0.7*(1.0-abs(2.0*vn(p*0.42 + vec2(t*0.35, t*0.22))-1.0));
  float b = 1.0/(1.0 + d*0.05); h += b*0.42*(1.0-abs(2.0*vn(p*1.25 - vec2(t*0.5, -t*0.4))-1.0)); h += b*b*0.16*vn(p*4.2 + vec2(t*0.9, t*0.6)); return h*uK; }`)
      .replace("#include <color_fragment>", `#include <color_fragment>
float sd = length(cameraPosition - vSea), sh = seaH(vSea.xz, sd)/uK; float crest = smoothstep(0.35, 1.45, sh);
diffuseColor.rgb = mix(uDeep, uLight, crest*0.85); float fn = vn(vSea.xz*1.7/uK + uT*0.3)*0.6 + vn(vSea.xz*5.0/uK)*0.4;
float foamA = smoothstep(1.32, 1.62, sh + fn*0.45) * uFoam; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.94,0.98,1.0), foamA*0.9);`)
      .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
{ float e = 0.06 + sd*0.0035; float h0 = seaH(vSea.xz, sd), hx = seaH(vSea.xz+vec2(e,0.0), sd), hz = seaH(vSea.xz+vec2(0.0,e), sd); float amp = 0.62/(1.0+sd*0.0022);
vec3 wn = normalize(vec3(-(hx-h0)/e*amp, 1.0, -(hz-h0)/e*amp)); normal = normalize((viewMatrix * vec4(wn, 0.0)).xyz); }`); };
  const g = new THREE.PlaneGeometry(o.size ?? 9000, o.size ?? 9000, 40, 40); g.rotateX(-Math.PI / 2); const me = new THREE.Mesh(g, m); me.receiveShadow = true; me.name = "sea"; me.renderOrder = 6;   // hulls cut through it on purpose
  return { mesh: me, /** ox, oz: how far the water has slid under the camera (m) */ update: (f: number, ox = 0, oz = 0) => { u.uT.value = f / 30; u.uOff.value.set(ox, oz); } };
}
let puff: THREE.Texture | null = null;
/** a lumpy cloud ball with a lit top and a shaded belly */
const puffTex = () => { if (puff) return puff; const c = document.createElement("canvas"); c.width = c.height = 256; const x = c.getContext("2d")!; for (let i = 0; i < 46; i++) { const a = rand(i) * 6.28, d = Math.sqrt(rand(i * 3.1)) * 74, r = 26 + 26 * rand(i * 7.7), px = 128 + Math.cos(a) * d, py = 128 + Math.sin(a) * d, g = x.createRadialGradient(px - r * 0.25, py - r * 0.35, 0, px, py, r), v = Math.round(225 + 30 * (1 - py / 256) - 45 * (py / 256)); g.addColorStop(0, `rgba(${v},${v},${v},0.85)`); g.addColorStop(0.6, `rgba(${v - 14},${v - 14},${v - 10},0.55)`); g.addColorStop(1, `rgba(${v - 24},${v - 24},${v - 18},0)`); x.fillStyle = g; x.beginPath(); x.arc(px, py, r, 0, 7); x.fill(); } return (puff = canvasTex(c)); };
const puffs = (n: number, col: string, op: number) => { const g = new THREE.Group(), sp: THREE.Sprite[] = []; for (let i = 0; i < n; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: puffTex(), color: col, transparent: true, depthWrite: false, toneMapped: false, opacity: op, rotation: rand(i * 5.3) * 6.28 })); s.renderOrder = 2;   /* before the painted faces and caps (5, 6) */ g.add(s); sp.push(s); } return { g, sp }; };
/** a bomb's water spout: t = seconds since the hit; height H metres */
export function spout(H = 60, seed = 1) { const n = 34, { g, sp } = puffs(n, "#F7FCFF", 0.95);
  return { g, update: (t: number) => { g.visible = t > 0 && t < 3.4; if (!g.visible) return; sp.forEach((s, i) => { const k = rand(i + seed * 3), base = i < 12, a = rand(i * 2.3 + seed) * 6.28, m = s.material as THREE.SpriteMaterial;
      if (base) { const r = H * 0.1 + H * 0.34 * (1 - Math.exp(-t * 1.6)) * (0.6 + 0.4 * k); s.position.set(Math.cos(a) * r, H * 0.05 * (1 + k), Math.sin(a) * r); s.scale.setScalar(H * (0.16 + 0.1 * k)); m.opacity = 0.85 * Math.min(1, t * 6) * Math.max(0, 1 - t / 3.3); return; }
      const u = (i - 12) / (n - 13), up = Math.max(0, 1 - Math.pow((t - 0.95) / (1.0 + 0.9 * (1 - u)), 2)) * (t < 0.95 ? 1 : 1), rise = t < 0.95 ? Math.sin((t / 0.95) * Math.PI / 2) : up; const y = H * u * rise; s.position.set(Math.cos(a) * H * 0.05 * (0.3 + u * u * 2.1), Math.max(0, y), Math.sin(a) * H * 0.05 * (0.3 + u * u * 2.1)); s.scale.setScalar(H * (0.13 + 0.12 * u + 0.05 * k) * (0.5 + 0.5 * Math.min(1, t * 3))); m.opacity = 0.95 * Math.min(1, t * 8) * Math.max(0, 1 - Math.max(0, t - 1.5) / 1.8); }); } }; }
/** a smoke column rising from its origin and leaning with the wind; H metres high */
export function smokeColumn(H = 80, col = "#4A4850", seed = 1, n = 30, wind: [number, number] = [0.45, 0]) { const { g, sp } = puffs(n, col, 0.85);
  return { g, update: (f: number, k = 1) => { g.visible = k > 0.01; sp.forEach((s, i) => { const u = (((f / 210 + i / n) % 1) + 1) % 1, a = i * 2.4 + seed, w = H * 0.045 * (1 + 2.2 * u); s.position.set(Math.cos(a) * w * 0.7 + wind[0] * H * u * u, H * u, Math.sin(a) * w * 0.7 + wind[1] * H * u * u); s.scale.setScalar(H * (0.09 + 0.3 * u) * (0.85 + 0.3 * rand(i + seed))); (s.material as THREE.SpriteMaterial).opacity = 0.9 * k * Math.min(1, u * 9) * Math.pow(1 - u, 0.7); }); } }; }
/** a flat foam ring (for a hull or a sinking place) */
export function foamPatch(w: number, d: number, hole = 0.55, seed = 2) { const c = document.createElement("canvas"); c.width = c.height = 512; const x = c.getContext("2d")!; for (let i = 0; i < 1500; i++) { const a = rand(i + seed) * 6.28, r = hole + (1 - hole) * Math.pow(rand(i * 3.3 + seed), 1.8), px = 256 + Math.cos(a) * r * 235, py = 256 + Math.sin(a) * r * 235, q = 3 + 12 * rand(i * 1.7) * (1.2 - r); x.fillStyle = `rgba(255,255,255,${0.12 + 0.4 * rand(i * 9.1)})`; x.beginPath(); x.ellipse(px, py, q * 1.6, q, a, 0, 7); x.fill(); }
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: canvasTex(c), transparent: true, depthWrite: false, opacity: 0.9, color: "#F2FAFF" })); m.rotation.x = -Math.PI / 2; m.position.y = 0.15; m.renderOrder = 1; return m; }
/** gulls: small white wings flapping on slow circles */
export function gulls(n: number, c: [number, number, number], R: number, s = 1) { const g = new THREE.Group(), w = new THREE.MeshStandardMaterial({ color: "#FFFFFF", side: THREE.DoubleSide, roughness: 0.8 }), dk = new THREE.MeshStandardMaterial({ color: "#6E7680", side: THREE.DoubleSide }), it: { b: THREE.Group; l: THREE.Object3D; r: THREE.Object3D }[] = [];
  for (let i = 0; i < n; i++) { const b = new THREE.Group(), body = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 8), w); body.scale.set(2.4, 0.8, 0.8); b.add(body); const mk = (sd: number) => { const h = new THREE.Group(), a = new THREE.BufferGeometry(); a.setAttribute("position", new THREE.Float32BufferAttribute([0.12, 0, 0, -0.1, 0, 0, -0.02, 0.08, sd * 0.36, 0.12, 0, 0, -0.02, 0.08, sd * 0.36, 0.12, 0.08, sd * 0.34], 3)); a.computeVertexNormals(); const q = new THREE.BufferGeometry(); q.setAttribute("position", new THREE.Float32BufferAttribute([0.12, 0.08, sd * 0.34, -0.02, 0.08, sd * 0.36, -0.1, 0.0, sd * 0.72], 3)); q.computeVertexNormals(); h.add(new THREE.Mesh(a, w), new THREE.Mesh(q, dk)); b.add(h); return h; }; const l = mk(-1), r = mk(1); b.scale.setScalar(s); g.add(b); it.push({ b, l, r }); }
  g.traverse((o) => { o.userData.noClear = true; }); return { g, update: (f: number) => it.forEach(({ b, l, r }, i) => { const a = f / (70 + 9 * i) + i * 2.1, rr = R * (0.5 + 0.5 * rand(i + 4)); b.position.set(c[0] + Math.cos(a) * rr, c[1] + 1.2 * Math.sin(a * 1.7 + i) + i * 0.4, c[2] + Math.sin(a) * rr); b.rotation.y = -a - Math.PI / 2; const fl = 0.55 * Math.sin(f / 3.2 + i * 1.9); l.rotation.x = fl; r.rotation.x = -fl; }) }; }
