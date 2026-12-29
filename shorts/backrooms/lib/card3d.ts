// Backrooms short · a drawn person as one flat card in the 3D world, with a real shadow. 1 drawing unit = U metres.
import * as THREE from "three"; import type { Ctx } from "./pen";
export const U = 1 / 150;
/** box: how many units the drawing needs to the left and right of the feet, above and below the ground */
export const cardMesh = (draw: (c: Ctx) => void, box = { w: 190, up: 430, down: 26 }, px = 4) => {
  const cv = document.createElement("canvas"); cv.width = box.w * 2 * px; cv.height = (box.up + box.down) * px; const c = cv.getContext("2d")!; c.scale(px, px); c.translate(box.w, box.up); draw(c);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8; tex.premultiplyAlpha = true;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(box.w * 2 * U, (box.up + box.down) * U), new THREE.MeshBasicMaterial({ map: tex, transparent: true, premultipliedAlpha: true, alphaTest: 0.02, toneMapped: false }));
  m.geometry.translate(0, (box.up - box.down) / 2 * U, 0); m.castShadow = true; m.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: 0.5, side: THREE.DoubleSide }); (m.material as THREE.Material).shadowSide = THREE.DoubleSide; return m;
};
