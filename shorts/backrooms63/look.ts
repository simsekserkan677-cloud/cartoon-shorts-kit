// Step 1: one picture of the creature.
import * as THREE from "three"; import { cardMesh } from "../backrooms/lib/card3d"; import { drawBeast } from "./creature"; import { blob, hall, LAMPS } from "./hall";
const creature = async (cv: HTMLCanvasElement) => {
  const r = new THREE.WebGLRenderer({ canvas: cv, antialias: true, preserveDrawingBuffer: true }); r.setSize(cv.width, cv.height, false); r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 0.95;
  const s = new THREE.Scene(), h = hall(s); for (let i = 0; i < LAMPS; i++) h.set(i, i === 0 ? 0.8 : i === 2 ? 0.75 : i > 5 ? 0.35 : 0.12);
  const c = new THREE.PerspectiveCamera(46, 9 / 16, 0.1, 60); c.position.set(0.15, 1.5, 2.0); c.lookAt(0, 1.58, -2);
  const m = cardMesh((g) => drawBeast(g, { R: [-103, -18.5], L: [98, -18.5], head: [-9, -318], tilt: -0.1, ears: [0.05, 0.75], mouth: 0.45, look: [0.1, 0.1] }), { w: 160, up: 480, down: 20 }, 6); m.position.set(0, 0, -2.05); s.add(m);
  for (const [x, w] of [[-0.28, 0.5], [0.3, 0.5], [-0.69, 0.4], [0.65, 0.4]]) { const b = blob(s, w, 0.26, 0.75); b.position.x = x; b.position.z = -2.03; } r.render(s, c);
};
export const SHEETS = [{ name: "yaratik", w: 1080, h: 1920, three: creature }];
