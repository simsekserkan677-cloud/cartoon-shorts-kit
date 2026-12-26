// DEV · the photo studio of the cast sheets
import * as THREE from "three";
import { D_SCALE, keyLight, setEnv, type Actor, type Cam } from "../lib/stage";
import { hdr } from "../../goddard/lib/assets";
import { mesh, std } from "../../goddard/lib/set";
import type { V3 } from "../../../kit/character/skeleton";
export const LIGHT: V3 = [-0.5, 0.8, 0.75], SITE = { color: "#FFF8EC", ambient: "#FBFDFF" };
export const studio = async (scene: THREE.Scene, gl: THREE.WebGLRenderer, wall = "#8FA3A6") => { const env = await hdr("brown_photostudio_01_1k"), floorM = std("#A39B8E", 0.92); setEnv(scene, gl, env, { intensity: 0.9 }); scene.background = new THREE.Color(wall); keyLight(scene, { dir: LIGHT, color: "#FFF3DE", intensity: 2.2, size: 9, mapSize: 4096 }).aim([0, 1, 0]); scene.add(new THREE.HemisphereLight("#EAF4FF", "#A08A70", 0.8)); mesh(new THREE.PlaneGeometry(40, 10), floorM, [0, 0, 2], scene, [-Math.PI / 2, 0, 0]); mesh(new THREE.PlaneGeometry(60, 20), std(wall, 0.95), [0, 8, -2.6], scene); const chars = new THREE.Group(); chars.scale.setScalar(D_SCALE); scene.add(chars); return chars; };
export const out = (chars: THREE.Object3D, cam: Cam, cast: Actor[]) => ({ cam, cast, light: LIGHT, chars, shadow: "#4A3428", shadowStrength: 0.5, site: SITE });
