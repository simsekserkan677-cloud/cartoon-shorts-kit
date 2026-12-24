// CARDS · LIGHT that was approved, as numbers (Parker short, December 2026). Every place gets its own light: start from one of these and change it.
import * as THREE from "three";
import type { V3 } from "../character/skeleton";
import type { Air } from "../../shorts/parker/lib/world";

/** open air for openAir(scene, gl, { ...AIR.morning, sea: null }) — sky, sun, haze and water belong together; sunU = where the sun stands in that sky picture */
export const AIR = {
  /** late golden light, warm sun, bluish shade (Brooklyn Bridge) */
  golden: { sky: "belfast_sunset_puresky", sunU: 0.66, skyOff: 3.6, sun: [0.3, 0.31, 0.9], sunCol: "#FFBF7C", sunK: 4.1, env: 1.0, hemi: ["#B9C6EA", "#8A6A50", 0.55], haze: ["#E3B9A0", 0.00062], glow: 0.5, gain: 1.05, tint: "#FFEFDC", sea: { k: 0.17, deep: "#2A4A5C", light: "#5E8E8A" }, smoke: { ground: "#8A6A5A" } },
  /** clear morning with small clouds (harbour) */
  morning: { sky: "kloofendal_48d_partly_cloudy_puresky", sunU: 0.595, sun: [-0.5, 0.56, 0.66], sunCol: "#FFEBCB", sunK: 3.3, env: 0.75, hemi: ["#DCE9FA", "#7C6E5C", 0.55], haze: ["#C9D8E6", 0.0011], glow: 0.9, gain: 1.02, sea: { k: 0.15, deep: "#1E4C5E", light: "#4E9A98" }, smoke: { ground: "#8A8478" } },
} satisfies Record<string, Air>;
/** how the flat characters take the light of the place (FrameOut.site, shadow, shadowStrength) */
export const SITE = { morning: { site: { color: "#FFF6E8", ambient: "#F6FAFF" }, shadow: "#3A3040", shadowStrength: 0.42 } };

const shadow = <T extends THREE.SpotLight | THREE.PointLight>(l: T, map: number, radius: number, bias: number, normalBias = 0.02): T => { l.castShadow = true; l.shadow.mapSize.set(map, map); l.shadow.radius = radius; l.shadow.bias = bias; l.shadow.normalBias = normalBias; return l; };
/** a dark room lit by a lamp on the table (office): lamp = its bulb (m); win = a blue evening window */
export const lampRoom = (scene: THREE.Scene, lamp: V3, win?: V3) => { const bulb = shadow(new THREE.PointLight("#FFB65E", 5.2, 9, 1.7), 2048, 5, -0.002, 0.012); bulb.position.set(...lamp); bulb.shadow.camera.near = 0.05; const up = new THREE.PointLight("#FFC27A", 1.5, 7, 1.6); up.position.set(lamp[0], lamp[1] + 0.4, lamp[2] - 0.1);
  const top = shadow(new THREE.SpotLight("#FFC98C", 40, 12, 0.8, 0.9, 1.7), 2048, 7, -0.0008); top.position.set(lamp[0] - 1.7, 3.15, lamp[2] + 2.3); top.target.position.set(lamp[0] - 0.6, 0.9, lamp[2] - 1); const fill = new THREE.SpotLight("#FFB878", 26, 9, 0.9, 1, 1.6); fill.position.set(lamp[0] + 0.9, 1.9, lamp[2] + 3.8); fill.target.position.set(lamp[0] - 0.7, 0.35, lamp[2] + 0.5);
  scene.add(bulb, up, top, top.target, fill, fill.target, new THREE.HemisphereLight("#FFE0B4", "#5A3A28", 0.5)); if (win) { const w = new THREE.PointLight("#8FA0E8", 3.2, 4.5, 1.6); w.position.set(...win); scene.add(w); } };
/** a cold stone room (prison): win = middle of the small window high in the wall (daylight falls in towards +z), lantern = a warm spot against the blue */
export const coldRoom = (scene: THREE.Scene, win: V3, lantern?: V3) => { const day = shadow(new THREE.SpotLight("#C6D4E8", 520, 22, 0.17, 0.35, 1.6), 4096, 2, -0.0008, 0.05); day.position.set(win[0] + 1.1, win[1] + 3.1, win[2] - 4.6); day.target.position.set(win[0] - 0.62, win[1] - 1.75, win[2] + 2.6); day.shadow.camera.near = 3;
  const key = shadow(new THREE.SpotLight("#C3D4F2", 82, 14, 0.75, 0.9, 1.6), 2048, 8, -0.001); key.position.set(win[0] - 2.4, 3.2, win[2] + 5); key.target.position.set(win[0] - 0.7, 0.8, win[2] + 0.8); const back = new THREE.PointLight("#B9C4D4", 3.4, 4.5, 1.5); back.position.set(win[0] + 0.1, 1.9, win[2] + 1.0);
  scene.add(day, day.target, key, key.target, back, new THREE.HemisphereLight("#A9C0E6", "#4A5464", 1.15)); if (lantern) { const w = new THREE.PointLight("#FF9A4A", 2.2, 3.4, 1.7); w.position.set(...lantern); scene.add(w); } };
