// Template short · A PLACE: set, light and air. It is built once; `play` of the film only says what moves in it.
import * as THREE from "three";
import { AIR, SITE, ashlar, boards, Bag, contact, gasLamp, openAir, weather, worldUV, type At, type Place, type PlaceBuilder, type Take } from "../../../kit/cards";
export const yardPlace = (take: Take): PlaceBuilder => async (scene, gl): Promise<Place> => {
  const w = await openAir(scene, gl, { ...AIR.morning, sea: null }), b = new Bag(), stone = weather(ashlar({ cols: ["#B9AF9C", "#A89F8E", "#C6BDAA"], rows: 10, n: 5, size: 3 }), { k: 0.35, size: 4 }), paving = weather(ashlar({ cols: ["#9A948A", "#8B867E", "#A8A196"], rows: 6, n: 4, size: 3, seed: 5 }), { k: 0.4, size: 5 }), wood = weather(boards({ col: "#A98458", n: 5, seed: 3 }), { k: 0.3, size: 1 });
  b.add(worldUV(new THREE.BoxGeometry(24, 0.4, 24), 3).translate(0, -0.2, 0), paving); b.add(worldUV(new THREE.BoxGeometry(24, 5, 0.6), 3).translate(0, 2.5, -4), stone); b.add(worldUV(new THREE.BoxGeometry(0.9, 0.7, 0.7), 1).translate(1.5, 0.35, -1.6), wood); scene.add(b.build());
  const lamp = gasLamp(0.4); lamp.position.set(-1.7, 0, -2.2); scene.add(lamp);
  const ct = contact(); scene.add(ct.g); ct.put(1.5, 0, -1.6, 1.3, 1.1); ct.put(-1.7, 0, -2.2, 0.9, 0.9);   // nothing floats: every thing has a soft contact shadow
  await take.set?.(scene, AIR.morning.sun, w.chars);
  return { frame: (f) => { const T = take.play(f); w.aim(...(T.aim ?? [6, [0, 0, 0]])); ct.set(T.feet as At[]); return { cam: T.cam, cast: T.cast, solid: true, light: AIR.morning.sun, chars: w.chars, ...SITE.morning, minFace: T.minFace, keep: T.keep }; } };
};
