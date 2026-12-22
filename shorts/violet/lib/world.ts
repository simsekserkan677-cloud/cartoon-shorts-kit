// Violet short · THE OPEN SEA, ready made: light, sky, water and the shared passes for a day or for the night of the Titanic.
import * as THREE from "three";
import { bigSun, D_SCALE, setEnv } from "./stage";
import type { V3 } from "./liner";
import { hdr } from "../../goddard/lib/assets";
import { makeFx, type Fx } from "./fx";
import { sea as makeSea, type SeaOpts } from "./sea";
import { nightTex, sky, skyJpg, type Sky } from "./sky";
import type { SmokeLight } from "./smoke";
import type { IceLight } from "./ice";
export type World = { fx: Fx; sky: Sky; sea: ReturnType<typeof makeSea>; sun: V3; smoke: SmokeLight; ice: IceLight; chars: THREE.Group; key: THREE.DirectionalLight; night: boolean };
const base = (scene: THREE.Scene) => { const chars = new THREE.Group(); chars.scale.setScalar(D_SCALE); scene.add(chars); return chars; };
/** size = half width of the shadow (m); at = its middle */
export const dayWorld = async (scene: THREE.Scene, gl: THREE.WebGLRenderer, o: { sky?: string; turn?: number; sun?: V3; sunCol?: string; sunK?: number; size?: number; at?: V3; sea?: SeaOpts } = {}): Promise<World> => { const [env, day] = await Promise.all([hdr("kloofendal_48d_partly_cloudy_puresky_4k"), skyJpg(o.sky ?? "table_mountain_1_puresky")]), sun = o.sun ?? [0.45, 0.62, 0.64]; setEnv(scene, gl, env, { intensity: 0.7 }); const key = bigSun(scene, sun, o.sunCol ?? "#FFF0D4", o.sunK ?? 3.1, o.size ?? 150, o.at); scene.add(new THREE.HemisphereLight("#DCEBFF", "#35566B", 0.5)); const fx = makeFx(), dome = sky(day, { glow: 1.5 }); dome.turn(o.turn ?? 0); scene.add(dome.mesh); fx.skip.add(dome.mesh); const sea = makeSea({ k: 0.72, ...o.sea, sky: dome, fx }); sea.sun(sun); scene.add(sea.mesh); return { fx, sky: dome, sea, sun, key, chars: base(scene), night: false, ice: { sun, glow: 0.55 }, smoke: { sun, sunCol: "#FFF0D6", sky: "#A9BCD4", ground: "#64798A" } }; };
/** clear, still, freezing; the moon stands where `moon` points (the user asked for its light on the water) */
export const nightWorld = async (scene: THREE.Scene, gl: THREE.WebGLRenderer, o: { moon?: V3; size?: number; at?: V3; sea?: SeaOpts; fill?: V3 } = {}): Promise<World> => { const moon = o.moon ?? [-0.2, 0.4, -0.9], tex = nightTex(), eq = tex.clone(); eq.mapping = THREE.EquirectangularReflectionMapping; setEnv(scene, gl, eq, { intensity: 2.6 }); const key = bigSun(scene, moon, "#CBD6EE", 1.5, o.size ?? 150, o.at), fill = new THREE.DirectionalLight("#A9B2C6", 0.42); fill.position.set(...(o.fill ?? [-0.5, 0.45, 0.8])); scene.add(fill, new THREE.HemisphereLight("#4C5F88", "#0A1424", 0.5)); const fx = makeFx(), dome = sky(tex, { lift: 0, moon: new THREE.Vector3(...moon), gain: 1.15 }); scene.add(dome.mesh); fx.skip.add(dome.mesh); fx.mirror.scale = 0.8; const sea = makeSea({ k: 0.13, ripple: 1.5, deep: "#020A14", light: "#0C3A4C", glow: 0.55, foam: 0.25, foamCol: "#B9CCE6", haze: 9000, clear: 10, spec: 0.42, soft: 1, hue: 0.3, night: true, ...o.sea, sky: dome, fx }); sea.sun(moon); scene.add(sea.mesh); return { fx, sky: dome, sea, sun: moon, key, chars: base(scene), night: true, ice: { sun: moon, glow: 0.09 }, smoke: { sun: moon, sunCol: "#8E98AC", sky: "#2B3444", ground: "#151B26" } }; };
