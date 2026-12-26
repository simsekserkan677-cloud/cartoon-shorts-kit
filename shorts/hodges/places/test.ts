// DEV · heads alone: frame = person, three views; +100 = six expressions
import * as THREE from "three";
import { loadPeople } from "../lib/people";
import { Head3, DM, type Ex } from "../lib/head";
import { Shade } from "../lib/shade";
import { D_SCALE, type Cam, type Place, type PlaceBuilder } from "../lib/stage";
import { Hair3, zoneOf } from "../lib/hair";
import { FACES, type Face3 } from "../heads";
import { studio, out, LIGHT } from "./studio";
const view = (x: number, y: number, h: number, d = 13): Cam => ({ pos: [x, y + 0.12, d], target: [x, y, 0], fov: (2 * Math.atan(h / 2 / d) * 180) / Math.PI });
const X: Ex[] = [{}, { browIn: 0.7, browOut: 0.6, wide: 0.6, jaw: 0.35 }, { smile: 0.7, cheek: 0.4 }, { browDown: 0.7, frown: 0.5, press: 0.4 }];
export const headTest: PlaceBuilder = async (scene, gl): Promise<Place> => { await loadPeople(); const chars = await studio(scene, gl), all = Object.entries(FACES) as [string, Face3][], old: THREE.Object3D[] = [];
  return { frame: (f) => { old.splice(0).forEach((o) => chars.remove(o)); const [n, l] = all[(f % 100) % all.length], zone = zoneOf(l.hair.edge); [0, 0.62, -1.35, 2.7].forEach((yaw, i) => { const h = new Head3(n, { ...l, zone, hairCol: l.hair.dk }, f % 100, LIGHT), hr = new Hair3(n, h.M, zone, l.hair, f % 100, LIGHT, 0.0042), sh = new Shade(); h.g.add(hr.g); h.g.scale.setScalar(DM * 1.1); h.g.position.set((i - 1.5) * 1.0, 0, 0); chars.add(h.g); old.push(h.g); h.set({ ex: f >= 100 ? X[i] : { smile: 0.12 }, yaw: f >= 100 ? 0 : yaw, pitch: 0, roll: 0, light: LIGHT }); hr.move(h.E1, h.E2, LIGHT); sh.draw(gl, h.g, new THREE.Vector3(...LIGHT)); sh.bind(h.g); }); return out(chars, view(0, 7.2 * DM * 1.1 * D_SCALE, 0.52), []); } }; };
