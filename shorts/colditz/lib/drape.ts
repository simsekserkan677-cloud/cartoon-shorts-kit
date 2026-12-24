// Colditz short · CLOTH: a grid whose points come from a function of (u along, v across); set anew in every frame.
import * as THREE from "three";
import type { V3 } from "../../../kit/character/skeleton";
export type Cloth = { m: THREE.Mesh; set: (p: (u: number, v: number) => V3) => void };
/** `size`: length and width in metres (for the pattern), `tile`: metres of one picture */
export const cloth = (mat: THREE.Material, size: [number, number], tile = 0.56, nu = 70, nv = 44): Cloth => { const g = new THREE.BufferGeometry(), P = new Float32Array((nu + 1) * (nv + 1) * 3), U = new Float32Array((nu + 1) * (nv + 1) * 2), I: number[] = []; for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const k = i * (nv + 1) + j; U[k * 2] = ((j / nv) * size[1]) / tile; U[k * 2 + 1] = ((i / nu) * size[0]) / tile; if (i < nu && j < nv) I.push(k, k + 1, k + nv + 1, k + nv + 1, k + 1, k + nv + 2); }
  g.setIndex(I); g.setAttribute("position", new THREE.BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.BufferAttribute(U, 2)); const mm = (mat as THREE.MeshStandardMaterial).clone(); mm.side = THREE.DoubleSide; const m = new THREE.Mesh(g, mm); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; m.userData.noClear = true; m.raycast = () => undefined;
  return { m, set: (p) => { for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) P.set(p(i / nu, j / nv), (i * (nv + 1) + j) * 3); g.attributes.position.needsUpdate = true; g.computeVertexNormals(); g.computeBoundingSphere(); } }; };
