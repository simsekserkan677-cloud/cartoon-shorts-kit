// DEV ONLY · the cast sheet: every character and expression against a plain wall, for checking the drawing (composition "CastSheet").
import * as THREE from "three";
import { D_SCALE, setEnv, type Actor, type Place } from "../lib/stage";
import { ADMIRALS, CHIEF, F, JUDGES, MITCHELL, MITCHELL_OLD, PILOTS, SAILORS, aged, stance, type Extras, type Member } from "../lib/chars";
import { hdr } from "../../goddard/lib/assets";
import type { Face } from "../../../kit/character/skeleton";
type E = [Member, Face, Extras];
const [A, B2, C, D] = ADMIRALS;
const SHEET: E[][] = [
  [[MITCHELL, F.firm, {}], [MITCHELL, F.confident, {}], [CHIEF, F.laugh, { grin: 1, tears: 1 }], [A, F.laugh, { grin: 1, tears: 1 }], [B2, F.stare, {}], [C, F.puzzled, {}]],
  [[A, F.up, { eyes: "wide", mouth: "gape" }], [CHIEF, F.angry, { eyes: "dot", mouth: "shout" }], [B2, F.stern, { eyes: "dot", mouth: "frown" }], [aged(CHIEF), F.sad, { eyes: "down", mouth: "wavy", blush: 1, sweat: 1 }], [aged(C), F.up, { eyes: "wide", mouth: "gape", blush: 0.6 }], [aged(D), F.sad, { capHeld: [0, 0.72, -0.05] }]],
  [[PILOTS[0], F.level, { mouth: "smile" }], [PILOTS[1], F.up, { mouth: "grin" }], [MITCHELL, F.confident, { goggles: 0 }], [MITCHELL, F.confident, { goggles: 1 }], [PILOTS[2], F.level, { goggles: 1, mouth: "smile" }], [PILOTS[3], F.up, { eyes: "happy", mouth: "grin" }]],
  [[SAILORS[0], F.up, { eyes: "wide", mouth: "gape" }], [SAILORS[2], F.up, { eyes: "wide", mouth: "wavy" }], [JUDGES[0], F.stern, { mouth: "frown" }], [JUDGES[1], F.stern, { mouth: "frown" }], [JUDGES[2], F.stern, { mouth: "line" }], [MITCHELL_OLD, F.level, { mouth: "smile" }]],
];
export const buildCast = async (scene: THREE.Scene, gl: THREE.WebGLRenderer): Promise<Place> => {
  setEnv(scene, gl, await hdr("brown_photostudio_01_1k")); scene.background = new THREE.Color("#9DB8C8"); const chars = new THREE.Group(); chars.scale.setScalar(D_SCALE); scene.add(chars);
  return { frame: (f) => { const row = SHEET[f % SHEET.length], cast: Actor[] = row.map(([m, face, over], i) => { const x = ((i % 3) - 1) * 1.75, y = i < 3 ? 3.3 : 0; return { m, over: { seed: i, ...over }, pose: stance({ at: [x, 0], turn: 0, floor: y, handR: [-0.45, 0.1, 0.3], handL: [0.45, 0.1, 0.3], face }) }; });
    return { cam: { pos: [0, 1.55, 6.2], target: [0, 1.55, 0], fov: 33 }, cast, light: [-0.5, 0.7, 0.6], chars, site: { color: "#FFF6E8", ambient: "#FFFCF6" } }; } };
};
