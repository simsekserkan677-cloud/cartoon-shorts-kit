// Yamaguchi short · TAKES: a scene is played in a finished place. The place keeps its set, light and air; the take only says what moves in it.
import type * as THREE from "three";
import type { V3 } from "../../../kit/character/skeleton";
import type { At } from "./act";
import type { Actor, Cam, Keep } from "./stage";
/** parts of a place a take may move */
export type Hooks = { toll?: { open: (k: number) => void }; desk?: { stamp: THREE.Object3D; dip: THREE.Object3D; ink: THREE.Object3D }; door?: THREE.Object3D };
export type Feet = Pick<At, "m" | "x" | "z" | "y">;
export type Shot = { cam: Cam; cast: Actor[]; /** soft contact shadows */ feet: Feet[]; /** size and place of the sharp sun shadow (outdoors) */ aim?: [number, V3]; minFace?: number; keep?: Keep[] };
export type Take = { /** things of the take, put into the place once */ set?: (scene: THREE.Scene, light: V3, /** group of the characters (scaled to D) */ chars: THREE.Object3D) => Promise<void> | void; play: (f: number, place?: Hooks) => Shot; frames: number };
