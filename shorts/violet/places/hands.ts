// DEV · HANDS IN CLOSE-UP (composition "Hands"): one grip per frame, on a ship's deck by day; the seaman sits in the lifeboat.
import * as THREE from "three";
import { bigSun, D_SCALE, setEnv, type Actor, type Cam, type Place, type PlaceBuilder } from "../lib/stage";
import * as C from "../lib/chars";
import { E } from "../lib/chars";
import { fontsReady, hdr } from "../../goddard/lib/assets";
import { mesh, rbox, std } from "../../goddard/lib/set";
import { Bag } from "../../mitchell/lib/bag";
import { faceShot } from "../lib/shot";
import { headAt, person, type Who } from "../lib/acting";
import { feedBowl, oar, pt, teaTray, xray } from "../lib/props";
import { FLOOR_Y, lifeboat, SEAT_Y, teakMat } from "../lib/liner";
import { sea as makeSea } from "../lib/sea";
import type { V3 } from "../../../kit/character/skeleton";
export const buildHands: PlaceBuilder = async (scene, gl): Promise<Place> => { const [sky] = await Promise.all([hdr("kloofendal_48d_partly_cloudy_puresky_4k"), fontsReady()]); setEnv(scene, gl, sky, { intensity: 0.8 }); scene.background = sky; bigSun(scene, [0.4, 0.8, 0.6], "#FFF1D8", 2.6, 8, [0, 1, 0]); scene.add(new THREE.HemisphereLight("#E6F1FF", "#8A7458", 0.7)); const chars = new THREE.Group(); chars.scale.setScalar(D_SCALE); scene.add(chars);
  const deck = new THREE.Group(), dm = teakMat(); (dm.map as THREE.Texture).repeat.set(5, 6); mesh(new THREE.PlaneGeometry(20, 12), dm, [0, 0, 1.5], deck, [-Math.PI / 2, 0, 0]); { const b = new Bag(), w = std("#F6F5F0", 0.4), wood = std("#8A5A34", 0.45); for (let i = -8; i <= 8; i++) b.cyl(0.025, 0.03, 1.02, w, [i * 1.1, 0.51, -1]); for (const h of [0.3, 0.6, 0.85]) b.bar([-9, h, -1], [9, h, -1], 0.014, w); b.box(18, 0.05, 0.1, wood, [0, 1.05, -1], [0, 0, 0], 0.02); deck.add(b.build("rail")); } scene.add(deck);
  const boat = lifeboat(), table = new THREE.Group(); mesh(rbox(1.5, 0.05, 0.75, 0.015), std("#7A4A28", 0.35), [0, 0.76, 0.55], table).name = "desk"; for (const s of [-1, 1]) for (const q of [-1, 1]) mesh(rbox(0.07, 0.74, 0.07, 0.01), std("#5E3820", 0.4), [s * 0.68, 0.37, 0.55 + q * 0.3], table); scene.add(boat, table); const water = makeSea({ k: 0.5 }); scene.add(water.mesh);
  const tray = teaTray(), ro = oar(), bowl = feedBowl(), xr = xray(0.34); for (const p of [tray, ro, bowl, xr]) scene.add(p.g);
  type S = { cam: (h: V3) => Cam; who: (c: V3) => Who[]; show: THREE.Object3D[]; boat?: boolean }; const at = (h: V3, ry: number, fy: number, az = 0, el = 0.1): Cam => faceShot(h, { az, el, ry, fy, fx: 0.46, fov: 34 }), P: S[] = [
    { cam: (h) => at(h, 0.15, 0.24, 0.1), show: [], who: () => [{ m: C.VIOLET_COAT, x: 0, z: 0, ex: E.tender, baby: {}, over: { vest: true } }] },
    { cam: () => faceShot([0.02, 1.68, 0.1], { az: 0, el: 0.1, ry: 0.105, fy: 0.25, fx: 0.45, fov: 34 }), show: [], who: () => [{ m: C.VIOLET_COAT, x: -0.36, z: 0.25, turn: 0.9, ex: E.shock, over: { vest: true }, seed: 1, handR: [-0.36, 0.86, 0.62], handL: [-0.08, 0.86, 0.6] }, { m: C.OFFICER, x: 0.42, z: 0, turn: -0.9, ex: E.order, baby: { in: 0, out: [0.12, 1.16, 0.52] } }] },
    { cam: (h) => at(h, 0.14, 0.24, -0.1, 0.16), show: [tray.g], who: () => { tray.g.position.set(0, 1.0, 0.42); tray.g.rotation.set(0, 0, 0); return [{ m: C.VIOLET, x: 0, z: 0, ex: E.warm, handR: pt(tray.g, tray.grips[1]), handL: pt(tray.g, tray.grips[0]) }]; } },
    { cam: (h) => at(h, 0.12, 0.24, 0.35), show: [ro.g], boat: true, who: () => { ro.g.position.set(-0.55, 1.42, 0.55); ro.g.rotation.set(0, 0.9, -0.16); return [{ m: C.SEAMAN, x: -0.54, z: -0.1, y: FLOOR_Y, sit: SEAT_Y, turn: 0.3, ex: E.firm, handR: pt(ro.g, ro.grips[0]), handL: pt(ro.g, ro.grips[1]) }]; } },
    { cam: (h) => at(h, 0.12, 0.24, 0, 0.2), show: [table, xr.g], who: () => { xr.g.position.set(-0.42, 1.12, 0.62); xr.g.rotation.set(0, 0.12, 0.05); return [{ m: C.DOCTOR, x: 0.06, z: 0, ex: E.ponder, handR: pt(xr.g, xr.grips[1]), handL: [0.36, 0.84, 0.56] }]; } },
    { cam: (h) => at(h, 0.13, 0.24, -0.12, 0.2), show: [bowl.g], who: () => { bowl.g.position.set(0, 0.88, 0.42); return [{ m: C.VIOLET_OLD, x: 0, z: 0, ex: E.happy, handR: pt(bowl.g, bowl.grips[1]), handL: pt(bowl.g, bowl.grips[0]) }]; } }];
  return { frame: (f) => { const s = P[f % P.length]; for (const o of [tray.g, ro.g, bowl.g, xr.g, table]) o.visible = s.show.includes(o); boat.visible = !!s.boat; deck.visible = !s.boat; water.mesh.position.y = s.boat ? 0.35 : -14; water.update(40); water.ship(0, 0, 0, 0, 4.5, 1.3, s.boat ? 0.06 : 0); const w0 = s.who([0, 1.5, 4]), cam = s.cam(headAt(w0[0])), w = s.who(cam.pos); return { cam, cast: w.map((q): Actor => person(q, f, cam.pos)), light: [0.4, 0.8, 0.6], chars, site: { color: "#FFF8EC", ambient: "#FBFDFF" } }; } }; };
