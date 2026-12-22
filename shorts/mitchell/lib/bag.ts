// Mitchell short · GEOMETRY BAG: many small parts, one mesh per material (fast to draw, sharp detail).
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { rbox } from "../../goddard/lib/set";

type A3 = [number, number, number];
export class Bag {
  private by = new Map<THREE.Material, THREE.BufferGeometry[]>();
  private M = new THREE.Matrix4();
  add(g: THREE.BufferGeometry, m: THREE.Material, at: A3 = [0, 0, 0], rot: A3 = [0, 0, 0], sc: A3 | number = 1) {
    const s = typeof sc === "number" ? [sc, sc, sc] as A3 : sc, q = new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot)), n = g.index ? g.toNonIndexed() : g.clone();
    n.applyMatrix4(this.M.compose(new THREE.Vector3(...at), q, new THREE.Vector3(...s)));
    for (const k of Object.keys(n.attributes)) if (!["position", "normal", "uv"].includes(k)) n.deleteAttribute(k);
    if (!n.attributes.uv) n.setAttribute("uv", new THREE.Float32BufferAttribute(new Float32Array(n.attributes.position.count * 2), 2));
    if (!n.attributes.normal) n.computeVertexNormals(); n.clearGroups();
    if (!this.by.has(m)) this.by.set(m, []); this.by.get(m)!.push(n); return this;
  }
  box(w: number, h: number, d: number, m: THREE.Material, at: A3, rot: A3 = [0, 0, 0], r = 0) { return this.add(r ? rbox(w, h, d, r) : new THREE.BoxGeometry(w, h, d), m, at, rot); }
  cyl(r0: number, r1: number, h: number, m: THREE.Material, at: A3, rot: A3 = [0, 0, 0], seg = 20) { return this.add(new THREE.CylinderGeometry(r0, r1, h, seg), m, at, rot); }
  /** a round bar from a to b */
  bar(a: A3, b: A3, r: number, m: THREE.Material, seg = 6) { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), L = d.length(), g = new THREE.CylinderGeometry(r, r, L, seg);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())); return this.add(g, m, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]); }
  build(name = "bag") { const g = new THREE.Group(); g.name = name; for (const [m, gs] of this.by) { const me = new THREE.Mesh(mergeGeometries(gs, false)!, m); me.castShadow = me.receiveShadow = true; me.name = name; g.add(me); } return g; }
}
