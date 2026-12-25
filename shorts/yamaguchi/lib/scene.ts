// Yamaguchi short · how a scene of the film plays in one of the approved places: `set` brings extra things once, `view` says for every film frame who stands where and what the lens sees.
import type * as THREE from "three";
import type { Who } from "./play";
import type { Cam } from "./stage";
/** soft shadow of a thing: x, height, z, width, depth, turn */
export type Put = [number, number, number, number, number, number?];
export type View = { c: Cam; who: Who[]; put?: Put[]; /** things of the place that only some shots show (name) */ hide?: string[] };
export type Film<K = unknown> = { set?: (scene: THREE.Scene, kit: K) => Promise<void> | void; view: (f: number, scene: THREE.Scene) => View };
export const hideAll = (scene: THREE.Scene, all: THREE.Object3D[], hide?: string[]) => { void scene; all.forEach((o) => { o.visible = !hide?.includes(o.name); }); };
