// Parker short · PLACE 1: THE BRIDGE at golden hour. 0 wide: the whole bridge from a wooden pier · 1 close: the promenade under the cables ·
// 2 the carriage road before the tower (here the toll booth will stand).
import * as THREE from "three";
import { E, PARKER, type Prop } from "../lib/chars";
import type { Place, PlaceBuilder } from "../lib/stage";
import type { Take } from "../lib/take";
import { contact, headAt, shot, who, toD, type At } from "../lib/act";
import { bridge, deckY, lampPost, PROM, PW, TX } from "../lib/bridge";
import { domeHouse, rows, spire, town, twinHouse } from "../lib/city";
import { ferry, tallShip, tug } from "../lib/ships";
import { openAir } from "../lib/world";
import { plume } from "../../violet/lib/smoke";
import { Bag } from "../../mitchell/lib/bag";
import { rand, std } from "../../goddard/lib/set";
import type { V3 } from "../../../kit/character/skeleton";
import { boards, weather, worldUV } from "../lib/surface";
import { carpentry, tollBooth } from "../lib/toll";
import { ropeCoil } from "../../violet/lib/dress";
import { model, place as put3 } from "../../goddard/lib/assets";
export const GOLD = { sun: [0.3, 0.31, 0.9] as V3, sunCol: "#FFBF7C", sky: "#8FA4CC" };
const cane = (p: { handR: V3 }, y: number): Prop[] => [{ t: "cane", hand: "R", tip: [p.handR[0], toD(y) + 0.01, p.handR[2]] }];
export const bridgePlace = (take?: Take): PlaceBuilder => async (scene, gl): Promise<Place> => { const L = GOLD.sun, tint = { sun: GOLD.sunCol, sky: GOLD.sky }, w = await openAir(scene, gl, { sky: "belfast_sunset_puresky", sunU: 0.66, skyOff: 3.6, sun: L, sunCol: GOLD.sunCol, sunK: 4.1, env: 1.0, hemi: ["#B9C6EA", "#8A6A50", 0.55], haze: ["#E3B9A0", 0.00062], glow: 0.5, gain: 1.05, tint: "#FFEFDC", sea: { k: 0.17, deep: "#2A4A5C", light: "#5E8E8A" }, smoke: { ground: "#8A6A5A" } });
  const X0 = -118, B = bridge({ light: L, ...tint, near: [-TX - 20, X0 + 34] }); scene.add(B.g);
  // the two towns
  const T = new THREE.Group(); for (const s of [-1, 1]) { const g = new THREE.Group(); g.add(town(rows(-460, 460, 0, -1, 6, { seed: s + 5, low: 10, high: 24, skip: (x) => Math.abs(x) < 24 || (s > 0 && x > -20) }), { lit: 0.12 })); g.position.set(s * 292, 2.2, 0); g.rotation.y = s > 0 ? -Math.PI / 2 : Math.PI / 2; const land = new THREE.Mesh(new THREE.BoxGeometry(s > 0 ? 505 : 960, 6, 400), std("#5E564C", 0.95)); land.position.set(s > 0 ? -227 : 0, -3.06, -186); land.receiveShadow = true; g.add(land); T.add(g); const put = (o: THREE.Object3D, x: number, z: number) => { o.position.set(x, 0, z); g.add(o); }; if (s < 0) { put(domeHouse(), 74, -96); put(twinHouse(), 128, -84); put(spire(88), 190, -120); put(spire(60), -120, -70); } else { put(spire(66), -86, -70); put(spire(54), -190, -60); } } scene.add(T);
  // craft on the river
  const F = ferry(L, tint), G = tug(L, tint), S = tallShip(L, tint), S2 = tallShip(L, tint, true); for (const c of [F, G, S, S2]) scene.add(c.g); const sm = [[F, 0.62, "#B4AAA4", 3], [G, 0.36, "#A79C98", 3.2]].map(([c, r, col, d], i) => { const q = c as typeof F, p = plume(w.fx, { seed: 3 + i, r0: r as number, col: col as string, dens: d as number, wind: 5, jet: 4, rise: 1.6, life: 13, grow: 0.2, to: [-0.9, -0.42] }, w.smoke); p.g.position.set(...q.mouths[0]); p.g.renderOrder = -6; q.g.add(p.g); return p; });
  // the wooden pier of the wide picture
  const PX = 452, PZ = 128, PY = 3.1, pier = new Bag(), pl = weather(boards({ col: "#8E735A", n: 14, seed: 5, worn: 0.8, gap: 0.08 }), { k: 0.35, size: 2, col: "#3E3226" }), pile = weather(boards({ col: "#6E543E", n: 5, seed: 9, bump: 7 }), { k: 0.3, size: 1.2, lo: 0.9, loK: 0.8, col: "#26301F" }); pier.add(worldUV(new THREE.BoxGeometry(14, 0.16, 22).translate(PX + 2, PY - 0.08, PZ + 6), 2.8), pl); for (let i = 0; i < 12; i++) for (const e of [0, 1]) { const x = PX - 5 + e * 14, z = PZ - 5 + i * 2.4; pier.add(new THREE.CylinderGeometry(0.17, 0.2, 7, 18), pile, [x, PY - 3.3 + (i % 3 ? 0 : 1.1), z]); } for (let i = 0; i < 9; i++) pier.add(new THREE.CylinderGeometry(0.17, 0.2, 7, 18), pile, [PX - 5 + i * 1.75, PY - 3.3 + (i % 4 ? 0 : 1.0), PZ - 5.1]); const PG = pier.build("pier"); scene.add(PG);
  // lamps and benches on the promenade
  const lamps = new THREE.Group(); for (const [x, s] of [[X0 - 11, 1], [X0 - 26, -1], [X0 - 41, 1], [X0 - 56, -1], [X0 + 34, 1]] as const) { const l = lampPost(0.9); l.position.set(x, deckY(x) + PROM, s * (PW - 0.42)); l.rotation.y = Math.PI / 2; lamps.add(l); } scene.add(lamps); const ct = contact(); scene.add(ct.g); void rand;
  const P1: At = { m: PARKER, x: X0 - 3.4, z: 0.35, y: deckY(X0 - 3.4) + PROM, turn: Math.PI / 2, body: 0.45, ex: E.sly, seed: 0, R: [0.95, 0.42, 0.25], L: [0.1, 0.66, 0.44], elbowL: [1, -0.1, 0] }, P0: At = { m: PARKER, x: PX - 1.2, z: PZ - 1.0, y: PY, body: 0.8, ex: E.sly, seed: 0, R: [0.95, 0.42, 0.25], L: [0.1, 0.66, 0.44], elbowL: [1, -0.1, 0] }, RX = -TX + 52, P2: At = { m: PARKER, x: RX, z: 6.95, y: deckY(RX) + 0.02, body: 0.6, ex: E.proud, seed: 1, R: [0.95, 0.42, 0.25], L: [0.1, 0.66, 0.44], elbowL: [1, -0.1, 0] };
  // the toll booth on the road, and the things that lie on the pier
  const toll = tollBooth(), wd = carpentry(), TBX = RX - 5.6, TBY = deckY(TBX) + 0.01; toll.g.position.set(TBX, TBY, 8.9); toll.g.rotation.y = 0.0; wd.position.set(RX + 0.5, deckY(RX + 0.5) + 0.01, 6.0); wd.rotation.y = 0.7; scene.add(toll.g, wd); ct.put(TBX, TBY, 8.9, 2.6, 2.8); toll.open(0);
  const [cr, cr2, lan, brl] = await Promise.all([model("wooden_crate_01"), model("wooden_crate_02"), model("Lantern_01"), model("wine_barrel_01")]), on = (o: THREE.Object3D, x: number, z: number, ry: number, y = 0, sh = 1.2) => { put3(scene, o, [x, PY + y, z], ry); if (sh) ct.put(x, PY, z, sh, sh); }; on(cr, PX - 0.75, PZ + 0.75, 0.5); on(brl, PX - 3.4, PZ - 1.2, 0.2); on(cr2, PX + 1.5, PZ - 2.6, 0.9); on(lan, PX - 0.7, PZ + 0.75, 0.2, 0.342, 0); { const c = ropeCoil(0.36, 6); c.position.set(PX + 0.05, PY, PZ - 1.15); scene.add(c); ct.put(PX + 0.05, PY, PZ - 1.15, 1.1, 1.1); }
  await take?.set?.(scene, L, w.chars); const hooks = { toll };
  return { frame: (f0) => { const T = take?.play(f0, hooks), q = T ? 2 : f0 % 3, f = 120 + f0, p = [P0, P1, P2][q], h = headAt(p); B.update(f); F.g.position.set(60, -0.1, 40); F.g.rotation.y = 0.5; G.g.position.set(330, -0.1, 74); G.g.rotation.y = 2.5; S.g.position.set(256, 0, -58); S.g.rotation.y = Math.PI + 0.1; S2.g.position.set(-70, 0, -160); S2.g.rotation.y = 1.9; w.sea!.ship(0, 60, 40, 0.5, 30, 8.3, 0.3); w.sea!.ship(1, 330, 74, 2.5, 11.2, 2.9, 0.4); w.sea!.ship(2, 256, -58, Math.PI + 0.1, 28, 5, 0); w.sea!.ship(3, -70, -160, 1.9, 28, 5, 0.15); sm.forEach((s) => s.update(f));
    const c = T ? T.cam : q === 0 ? shot(h, { az: 1.13, el: 0.0, ry: 0.066, fx: 0.4, fy: 0.5, fov: 56 }) : q === 1 ? shot(h, { az: Math.PI / 2 - 0.1, el: -0.02, ry: 0.108, fx: 0.47, fy: 0.45, fov: 56 }) : shot(h, { az: Math.PI / 2 - 0.02, el: -0.03, ry: 0.078, fx: 0.62, fy: 0.47, fov: 60 }); w.aim(...(T?.aim ?? [q === 0 ? 14 : 30, q === 0 ? [PX, PY, PZ] : [p.x - 12, p.y!, 0]] as [number, V3])); w.sea!.update(f, 0, 0, c); if (T) { ct.set(T.feet as At[]); return { cam: c, cast: T.cast, solid: true, light: L, chars: w.chars, shadow: "#4A2A38", shadowStrength: 0.45, site: { color: "#FFE2BC", ambient: "#F3EAF6" }, minFace: T.minFace ?? 0.03, keep: T.keep }; } ct.set([p]);
    return { cam: c, cast: [who({ ...p, props: (o) => cane(o as never, p.y!) }, f, c.pos)], solid: true, light: L, chars: w.chars, shadow: "#4A2A38", shadowStrength: 0.45, site: { color: "#FFE2BC", ambient: "#F3EAF6" }, minFace: 0.03 }; } }; };
export const buildBridge = bridgePlace();
