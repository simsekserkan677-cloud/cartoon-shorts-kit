// Hodges short · PAINT: the soft painted light of the kit with a thin rim light from behind and the person's own soft shadow on the clothes (shade.ts).
import * as THREE from "three";
import { SHADOW, shUniforms } from "./shade";
export const rgb = (h: string) => { const c = parseInt(h.slice(1), 16); return new THREE.Vector3(((c >> 16) & 255) / 255, ((c >> 8) & 255) / 255, (c & 255) / 255); };
export const VERT = `
varying vec3 vN; varying vec3 vV; varying vec2 vUv; varying vec3 vW; varying vec3 vP; varying vec3 vNo;
void main(){ vUv = uv; vP = position; vNo = normal; vec4 wp = modelMatrix * vec4(position, 1.0); vW = wp.xyz; vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - wp.xyz); gl_Position = projectionMatrix * viewMatrix * wp; }`;
const FRAG = `
uniform vec3 uColor; uniform sampler2D uMap; uniform float uUseMap; uniform vec3 uShade; uniform float uBright; uniform float uRim; uniform float uSheen; uniform float uPaint; uniform vec3 uLight; uniform vec3 uRimC;
uniform vec3 uLightColor; uniform vec3 uAmbient; uniform vec3 uPLP[2]; uniform vec3 uPLC[2]; uniform float uPLF[2]; uniform float uPLR[2];
uniform float uBump; ${SHADOW}
varying vec3 vN; varying vec3 vV; varying vec2 vUv; varying vec3 vW; varying vec3 vP; varying vec3 vNo;
void main(){
  vec3 base = uUseMap > 0.5 ? texture2D(uMap, vUv).rgb : uColor;
  vec3 N = normalize(vN); if (!gl_FrontFacing) N = -N;
  // relief: seams, buttons, ribs and folds that are painted on the cloth also catch the light
  if (uBump > 0.0 && uUseMap > 0.5) { vec2 ux = dFdx(vUv), uy = dFdy(vUv); if (abs(ux.x) + abs(uy.x) < 0.2) { const vec3 W3 = vec3(0.34); float h0 = dot(base, W3); vec2 dh = vec2(dot(texture2D(uMap, vUv + ux).rgb, W3) - h0, dot(texture2D(uMap, vUv + uy).rgb, W3) - h0); vec3 px = dFdx(vW), py = dFdy(vW); vec3 R1 = cross(py, N), R2 = cross(N, px); float det = dot(px, R1); vec3 gr = sign(det) * (dh.x * R1 + dh.y * R2) * uBump; float gl = length(gr) / max(abs(det), 1e-9); gr *= min(1.0, 0.55 / max(gl, 1e-4)); N = normalize(abs(det) * N - gr); } } vec3 L = normalize(uLight), V = normalize(vV);
  float pulse = uPaint * (0.16 * sin(vUv.x * 18.85 + vUv.y * 7.0) * sin(vUv.y * 11.0 + 1.3) + 0.07 * sin(vUv.x * 31.42 + 2.0 + vUv.y * 4.0)), nl = dot(N, L) + pulse;
  float s = smoothstep(0.38, -0.7, nl); s = max(s, uPaint * 0.8 * smoothstep(0.0, -0.24, nl));
  // arm, chin, lapel and brim throw a real soft shadow (shade.ts)
  float occ = ownShadow(vW, N) * smoothstep(-0.25, 0.2, nl); s = max(s, 0.92 * occ);
  vec3 c = base * mix(vec3(1.0), uShade, s); c += uBright * smoothstep(0.15, 1.0, nl) * (1.0 - occ);
  float fres = pow(1.0 - max(dot(N, V), 0.0), 2.6); c += uRim * fres * max(nl, 0.0);
  c += uRimC * pow(1.0 - max(dot(N, V), 0.0), 2.0) * smoothstep(0.05, 0.75, -dot(N, vec3(L.x, 0.0, L.z) * 1.1) + 0.25 * N.y) * (0.35 + 0.65 * base);   // light from behind on the shadow side
  float h2 = dot(N, normalize(L + V)); c += uSheen * pow(max(h2, 0.0), 26.0);
  c *= mix(uAmbient, uLightColor, smoothstep(-0.15, 0.55, nl) * (1.0 - 0.6 * occ));
  for (int i = 0; i < 2; i++) { if (uPLF[i] > 0.0) { vec3 d = uPLP[i] - vW; float r = length(d), at = 1.0 - smoothstep(0.0, uPLR[i], r); c += base * uPLC[i] * (uPLF[i] * at * at * smoothstep(-0.25, 0.7, dot(N, d / max(r, 1e-4)))); } }
  gl_FragColor = vec4(c, 1.0); }`;
export interface PaintOpts { color?: string; map?: THREE.Texture; shade?: [number, number, number]; bright?: number; rim?: number; sheen?: number; /** relief of the painted cloth (m) */ bump?: number; paint?: number; back?: number; light: [number, number, number]; side?: THREE.Side }
export function paintMat(o: PaintOpts): THREE.ShaderMaterial { return new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, side: o.side ?? THREE.FrontSide, uniforms: {
  uColor: { value: rgb(o.color ?? "#ffffff") }, uMap: { value: o.map ?? null }, uUseMap: { value: o.map ? 1 : 0 }, uShade: { value: new THREE.Vector3(...(o.shade ?? [0.74, 0.67, 0.8])) }, uBright: { value: o.bright ?? 0.05 }, uRim: { value: o.rim ?? 0.14 }, uSheen: { value: o.sheen ?? 0 }, uPaint: { value: o.paint ?? 0.25 }, uBump: { value: o.bump ?? 0 }, uLight: { value: new THREE.Vector3(...o.light) }, uRimC: { value: new THREE.Vector3(1, 0.93, 0.82).multiplyScalar(o.back ?? 0.5) },
  uLightColor: { value: new THREE.Vector3(1, 1, 1) }, uAmbient: { value: new THREE.Vector3(1, 1, 1) }, uPLP: { value: [new THREE.Vector3(), new THREE.Vector3()] }, uPLC: { value: [new THREE.Vector3(), new THREE.Vector3()] }, uPLF: { value: [0, 0] }, uPLR: { value: [1, 1] }, ...shUniforms() } }); }
