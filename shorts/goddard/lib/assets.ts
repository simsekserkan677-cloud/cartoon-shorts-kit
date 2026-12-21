// Goddard short · ASSETS: CC0 models, textures and skies from Poly Haven (public/ph, downloaded once), loaded with caches.
// Every loader returns a promise; a place collects them and the stage waits (delayRender) until all are in.
import * as THREE from "three";
import { staticFile } from "remotion";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RGBELoader } from "three/examples/jsm/loaders/RGBELoader.js";

const gltfCache = new Map<string, Promise<THREE.Group>>();
const texCache = new Map<string, Promise<THREE.Texture>>();
const hdrCache = new Map<string, Promise<THREE.DataTexture>>();

/** a Poly Haven model (metres, real size); each call returns a fresh clone that casts and receives shadows */
export const model = async (id: string): Promise<THREE.Group> => {
  if (!gltfCache.has(id)) gltfCache.set(id, new GLTFLoader().loadAsync(staticFile(`ph/models/${id}/${id}.gltf`)).then((g) => g.scene as unknown as THREE.Group));
  const src = await gltfCache.get(id)!;
  const c = src.clone(true);
  c.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  return c;
};

const loadTex = (url: string, srgb: boolean) => {
  const k = url + srgb;
  if (!texCache.has(k)) texCache.set(k, new THREE.TextureLoader().loadAsync(url).then((t) => { t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; }));
  return texCache.get(k)!;
};

/** a tiling PBR material from a Poly Haven texture set; rep = metres per tile */
export const pbr = async (id: string, o: { rep?: number; w?: number; h?: number; tint?: string; rough?: number; metal?: number; nor?: number } = {}) => {
  const [col, nor, rough] = await Promise.all([loadTex(staticFile(`ph/tex/${id}_diff.jpg`), true), loadTex(staticFile(`ph/tex/${id}_nor.jpg`), false), loadTex(staticFile(`ph/tex/${id}_rough.jpg`), false)]);
  const rep = o.rep ?? 2, rx = (o.w ?? rep) / rep, ry = (o.h ?? rep) / rep;
  const cl = (t: THREE.Texture) => { const c = t.clone(); c.needsUpdate = true; c.repeat.set(rx, ry); return c; };
  return new THREE.MeshStandardMaterial({ map: cl(col), normalMap: cl(nor), roughnessMap: cl(rough), roughness: o.rough ?? 1, metalness: o.metal ?? 0,
    normalScale: new THREE.Vector2(o.nor ?? 1, o.nor ?? 1), color: o.tint ?? "#ffffff" });
};

/** equirect HDR sky; used as environment light (PMREM) and, if asked, as background */
export const hdr = (name: string) => {
  if (!hdrCache.has(name)) hdrCache.set(name, new RGBELoader().setDataType(THREE.HalfFloatType).loadAsync(staticFile(`ph/hdri/${name}.hdr`)).then((t) => { t.mapping = THREE.EquirectangularReflectionMapping; return t; }));
  return hdrCache.get(name)!;
};

/** fonts used by the captions and the painted signs (OFL, public/fonts) */
const FONTS: [string, string][] = [["Montserrat", "montserrat.woff2"], ["Playfair", "playfair.woff2"], ["Fraktur", "fraktur.woff2"], ["Oswald", "oswald.woff2"], ["Chalk", "chalk.woff2"], ["OldStd", "oldstd.woff2"]];
let fontsP: Promise<void> | null = null;
export const fontsReady = () => {
  if (!fontsP) fontsP = Promise.all(FONTS.map(async ([fam, file]) => { const f = new FontFace(fam, `url(${staticFile(`fonts/${file}`)})`); await f.load(); document.fonts.add(f); })).then(() => undefined);
  return fontsP;
};

/** places a loaded model: position, yaw, uniform scale, and optional fitting to a target height (m) */
export const place = (parent: THREE.Object3D, o: THREE.Object3D, at: [number, number, number], yaw = 0, s = 1) => {
  o.position.set(...at); o.rotation.y = yaw; o.scale.setScalar(s); parent.add(o); return o;
};
/** size of a model's bounding box */
export const sizeOf = (o: THREE.Object3D) => new THREE.Box3().setFromObject(o).getSize(new THREE.Vector3());
