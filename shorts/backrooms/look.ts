// Step 1: the close pictures of the hero and the shadow, and both in full for the size.
import * as THREE from "three"; import { drawShadow, GENIUS, type Shadow } from "./cast"; import { blob, hall, lampZ, LAMPS } from "./hall"; import { cardMesh } from "./lib/card3d"; import { person, type Expr, type Pose } from "./lib/puppet";
const COOL: Expr = { eye: "dot", brow: [1, 0, 3], mouth: "smirk", m: 1.3 };
const stand: Pose = { e: { ...COOL }, R: { h: [-44, -2], b: 1 }, L: { h: [36, -24], b: 1 }, turn: 0.16, tilt: -0.04 };
const three = (o: { hero?: [number, number, Pose]; sh?: [number, number, Shadow]; cam: [number, number, number]; at: [number, number, number]; fov: number; dark: (i: number) => number }) => async (cv: HTMLCanvasElement) => {
  const r = new THREE.WebGLRenderer({ canvas: cv, antialias: true, preserveDrawingBuffer: true }); r.setSize(cv.width, cv.height, false); r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.05;
  const s = new THREE.Scene(), h = hall(s); for (let i = 0; i < LAMPS; i++) h.set(i, o.dark(i)); const c = new THREE.PerspectiveCamera(o.fov, 9 / 16, 0.1, 60); c.position.set(...o.cam); c.lookAt(...o.at);
  const put = (m: THREE.Mesh, x: number, z: number, feet: number[]) => { m.position.set(x, 0, z); m.rotation.y = Math.atan2(c.position.x - x, c.position.z - z); s.add(m); for (const f of feet) { const b = blob(s); b.position.x = x + f; b.position.z = z + 0.03; } };
  if (o.sh) put(cardMesh((g) => drawShadow(g, o.sh![2]), { w: 200, up: 490, down: 26 }, 5), o.sh[0], o.sh[1], [-0.12, 0.13]);
  if (o.hero) put(cardMesh((g) => { const q = person(g, GENIUS, o.hero![2]); if (q.over > 0.5) console.error("REACH " + q.over); }, { w: 150, up: 310, down: 20 }, 7), o.hero[0], o.hero[1], [-0.12, 0.12]);
  r.render(s, c);
};
export const SHEETS = [
  { name: "hero", w: 1080, h: 1920, three: three({ hero: [0, 0, stand], cam: [0.1, 1.3, 2.05], at: [0.0, 1.2, 0], fov: 46, dark: () => 1 }) },
  { name: "shadow", w: 1080, h: 1920, three: three({ sh: [0, -6.4, { f: 4, bow: 7, tilt: 0.12, R: [-66, -170], L: [58, -204], look: [0.1, 0.5] }], cam: [-0.25, 1.35, -3.8], at: [-0.02, 2.0, -6.4], fov: 50, dark: (i) => i >= 6 ? 0.2 : i >= 4 ? 0.02 : i === 2 ? 0.3 : 0.05 }) },
  { name: "both", w: 1080, h: 1920, three: three({ hero: [-0.46, -1.4, { ...stand, R: { h: [-42, 0] }, L: { h: [42, -2] } }], sh: [0.56, -3.6, { f: 9, bow: -8, tilt: -0.1, R: [-58, -84], L: [50, -70], look: [-0.5, 0.6] }], cam: [0, 1.3, 2.6], at: [0, 1.28, -2], fov: 46, dark: (i) => i < 2 ? 1 : i === 2 ? 0.5 : i < 5 ? 0.04 : 0.16 }) },
];
void lampZ;
