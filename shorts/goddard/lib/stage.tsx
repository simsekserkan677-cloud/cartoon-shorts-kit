// Goddard short · THE STAGE: one ThreeCanvas per place (mounted only while that place is on screen, inside a <Sequence>).
// A place is built once (async: models, textures, skies) and then answers, for every frame, where the camera is and who stands where.
// Order inside a frame: place.frame(f) → camera → characters (kit build + this short's overlay) → render.
import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { continueRender, delayRender, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { disposeCharacter, type Env } from "../../../kit/character/build";
import { applySiteLight, type SiteLight } from "../../../kit/character/paint";
import type { Pose3, V3 } from "../../../kit/character/skeleton";
import { buildMember, type Extras, type Member } from "./chars";
import { fontsReady } from "./assets";

export const D_SCALE = 0.5;   // 1 D (head width) = 0.5 m; a standing character ≈ 1.65 m
export type Cam = { pos: V3; target: V3; fov: number; roll?: number };
/** faceCam (default true): the head turns to the camera and the body turns about halfway (PLAN: faces always visible) */
export type Actor = { m: Member; pose: Pose3; over?: Partial<Extras>; faceCam?: boolean };
/** a point that must stay out of the YouTube safe area; `must`: it must also be inside the frame */
export type Keep = { p: V3; name: string; must?: boolean };
/** hero: the cast member who must fill at least minH of the frame height (head top to feet, clipped to the frame) */
export type FrameOut = { hero?: { i: number; minH: number }; keep?: Keep[]; cam: Cam; cast: Actor[]; /** key light direction (towards the light), world */ light: V3; site?: SiteLight; shadow?: string; shadowStrength?: number; /** characters' group (scaled to D) */ chars: THREE.Object3D };
export type Place = { frame: (f: number) => FrameOut; dispose?: () => void };
export type PlaceBuilder = (scene: THREE.Scene, gl: THREE.WebGLRenderer) => Promise<Place>;

const Inner: React.FC<{ build: PlaceBuilder; from: number }> = ({ build, from }) => {
  const f = useCurrentFrame() + from;
  const { camera, scene, gl, advance, invalidate } = useThree(), cam = camera as THREE.PerspectiveCamera;
  const ref = useRef<{ place: Place | null; gs: THREE.Group[]; G: THREE.Object3D | null }>({ place: null, gs: [], G: null });
  const [, setReady] = useState(false);
  const [handle] = useState(() => delayRender("place: models, textures and skies", { timeoutInMilliseconds: 600000 }));
  useMemo(() => { gl.toneMapping = THREE.NeutralToneMapping; gl.toneMappingExposure = 1; gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFSoftShadowMap; }, [gl]);
  /** puts the camera and the characters of frame `fr` (the previous characters are removed and disposed) */
  const apply = (fr: number) => {
    const R = ref.current, place = R.place; if (!place) return;
    if (R.G) R.gs.forEach((g) => { R.G!.remove(g); disposeCharacter(g); }); R.gs = [];
    const o = place.frame(fr), c = o.cam;
    cam.position.set(...c.pos); cam.fov = c.fov; cam.near = 0.03; cam.far = 4000;
    const fwd = new THREE.Vector3(...c.target).sub(cam.position).normalize();
    cam.up.set(0, 1, 0).applyAxisAngle(fwd, THREE.MathUtils.degToRad(c.roll ?? 0)); cam.lookAt(...c.target); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    scene.userData.camera = cam;
    const G = o.chars; G.updateMatrixWorld(true);
    const camD = G.worldToLocal(cam.position.clone()), q = G.getWorldQuaternion(new THREE.Quaternion()).invert(), key = new THREE.Vector3(...o.light).normalize().applyQuaternion(q);
    const env: Env = { cam: [camD.x, camD.y, camD.z], light: [key.x, key.y, key.z], shadow: o.shadow ?? "#3A2430", shadowStrength: o.shadowStrength ?? 0.4 };
    const wrap = (x: number) => Math.atan2(Math.sin(x), Math.cos(x));
    o.cast.forEach((a) => { if (a.faceCam === false) return; const p = a.pose, az = Math.atan2(camD.x - p.hips[0], camD.z - p.hips[2]);
      a.pose = { ...p, turn: p.turn + 0.5 * wrap(az - p.turn), head: { ...(p.head ?? {}), turn: az } }; });
    R.gs = o.cast.map((a) => buildMember(a.m, a.pose, env, fr, a.over)); R.G = G;
    R.gs.forEach((g) => G.add(g)); applySiteLight(G, o.site);
    qc(fr, o, G);
  };
  /** QC: measured per frame and printed as one "QC {json}" line (tools/stills.mjs collects them and prints PASS/FAIL) */
  const boxes = useRef<{ b: THREE.Box3; n: string }[] | null>(null);
  const zMeshes = useRef<THREE.Mesh[] | null>(null);
  const qc = (fr: number, o: FrameOut, G: THREE.Object3D) => {
    if (!boxes.current) { boxes.current = []; scene.updateMatrixWorld(true);
      scene.traverse((m) => { const mm = m as THREE.Mesh; if (!mm.isMesh || G === mm || isUnder(mm, G) || mm.userData.noClear) return; const b = new THREE.Box3().setFromObject(mm), sz = b.getSize(new THREE.Vector3());
        const big = [sz.x > 5, sz.y > 5, sz.z > 5].filter(Boolean).length >= 2 || Math.min(sz.x, sz.y, sz.z) < 0.004; if (!big && isFinite(sz.x)) boxes.current!.push({ b, n: mm.name || mm.parent?.name || mm.geometry.type }); }); }
    G.updateMatrixWorld(true);
    const out: Record<string, unknown> = { f: fr, fail: [] as string[] }, fail = out.fail as string[], p = cam.position;
    for (const { b, n } of boxes.current) if (b.clone().expandByScalar(0.1).containsPoint(p)) { fail.push(`CAM_CLEAR inside ${n}`); break; }
    const W = 1, H = 1, toScr = (v: THREE.Vector3) => { const q = v.clone().project(cam); return { x: (q.x + 1) / 2 * W, y: (1 - q.y) / 2 * H, z: q.z }; };
    const right = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 0), fwdV = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 2).negate();
    o.cast.forEach((a, i) => {
      const g = R_gs()[i]; if (!g) return; const jt = g.userData.joints; if (!jt) return;
      const c = G.localToWorld(jt.head.clone()); ((out.heads ??= []) as string[]).push(`${i}:${c.x.toFixed(2)},${c.y.toFixed(2)},${c.z.toFixed(2)} k${(g.userData.size?.k ?? 1).toFixed(2)}`); const r = 0.25 * (g.userData.size?.k ?? 1), s = toScr(c), e = toScr(c.clone().addScaledVector(right, r)), rad = Math.abs(e.x - s.x) * (9 / 16) / (9 / 16);
      if (s.z > 1 || c.clone().sub(p).dot(new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 2)) > 0) return; // behind the camera
      const rx = Math.abs(e.x - s.x), ry = rx * (1080 / 1920);   // screen fractions: radius in x and in y
      const onScreen = s.x + rx > 0 && s.x - rx < 1 && s.y + ry > 0 && s.y - ry < 1; if (!onScreen) return;
      const eyes = s.y - 0.0 * ry, mouth = s.y + 0.32 * ry, featIn = s.x > 0 && s.x < 1 && eyes > 0 && mouth < 1;
      const tear = (a.over?.tears ?? 0) > 0 ? 1.35 : 1.0;   // the tear jets fly out sideways
      // FACE_IN_FRAME: the whole head (and the tears) inside the frame, at any size
      if (featIn && (s.x - rx * tear < -0.005 || s.x + rx * tear > 1.005 || s.y - ry < -0.005 || s.y + ry > 1.005)) fail.push(`FACE_IN_FRAME ${i} (${s.x.toFixed(2)},${s.y.toFixed(2)} r${rx.toFixed(2)})`);
      if (rx > 0.02 && featIn && (s.x + rx * 0.5 > 0.85 || mouth > 0.8)) fail.push(`SAFE_AREA face ${i} (${s.x.toFixed(2)},${s.y.toFixed(2)})`);
      // FACE_VS_CAPTION: no part of the face disc (tears included) in the caption band
      if (rx > 0.012 && featIn && s.y - ry < 0.665 && s.y + ry * 1.05 > 0.535 && s.x + rx * tear > 0.12 && s.x - rx * tear < 0.88) fail.push(`FACE_VS_CAPTION ${i} (${s.y.toFixed(2)} r${ry.toFixed(2)})`);
      // FACE_TOWARD_CAM: the face looks at the camera (head turn vs the direction to the camera)
      const hp = a.pose.head?.turn ?? a.pose.turn, toC = Math.atan2(p.x - c.x, p.z - c.z), rel = Math.abs(Math.atan2(Math.sin(hp - toC), Math.cos(hp - toC)));
      if (featIn && rel > 0.6) fail.push(`FACE_TOWARD_CAM ${i} (${(rel * 57.3).toFixed(0)} deg)`);
      // FACE_BLOCKED hat: on screen, the hat's lowest point over the eyes must stay above the brow line
      { let low = -1; g.traverse((m) => { const mm = m as THREE.Mesh; if (!mm.isMesh || !isHat(mm)) return; const pa = mm.geometry.attributes.position; mm.updateMatrixWorld();
          for (let k = 0; k < pa.count; k += 3) { const w = new THREE.Vector3().fromBufferAttribute(pa, k).applyMatrix4(mm.matrixWorld); if (w.clone().sub(p).dot(fwdV) < 0.05) continue; const q = toScr(w); if (Math.abs(q.x - s.x) < rx * 0.42 && q.y > low) low = q.y; } });
        if (featIn && low > s.y - 0.2 * ry) fail.push(`FACE_BLOCKED ${i} hat over brows (${((low - s.y) / ry).toFixed(2)}r)`); }
      // FACE_BLOCKED: rays from the camera to the brows, eyes, mouth and cheeks: nothing (hat brims included) may come first
      if (featIn && rx > 0.012) { const up = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 1), toward = p.clone().sub(c).normalize();
        const front = c.clone().addScaledVector(toward, r * 0.8);
        const pts: [string, THREE.Vector3][] = [["browL", front.clone().addScaledVector(up, r * 0.3).addScaledVector(right, -r * 0.3)], ["browR", front.clone().addScaledVector(up, r * 0.3).addScaledVector(right, r * 0.3)],
          ["eyeL", front.clone().addScaledVector(up, r * 0.08).addScaledVector(right, -r * 0.28)], ["eyeR", front.clone().addScaledVector(up, r * 0.08).addScaledVector(right, r * 0.28)],
          ["mouth", front.clone().addScaledVector(up, -r * 0.3)], ["cheekL", front.clone().addScaledVector(up, -r * 0.15).addScaledVector(right, -r * 0.5)], ["cheekR", front.clone().addScaledVector(up, -r * 0.15).addScaledVector(right, r * 0.5)]];
        for (const [nm, q] of pts) { const d = q.clone().sub(p), L = d.length(); rc.set(p, d.normalize()); rc.far = L - 0.01; rc.near = 0.01;
          /* its own hat is measured on screen above */ const hit = rc.intersectObjects(blockers(G).filter((m) => !isUnder(m, g)), false)[0]; if (hit) { { const o2 = hit.object as THREE.Mesh, wp = hit.point; fail.push(`FACE_BLOCKED ${i} ${nm} by ${isHat(o2) ? "hat" : o2.name || o2.parent?.name || o2.geometry?.type || "object"} @(${wp.x.toFixed(2)},${wp.y.toFixed(2)},${wp.z.toFixed(2)})`); } break; } } }
      void rad;
      // BODY_IN_FRAME: the whole character stays inside the frame horizontally and out of the right 15 % (PLAN §11b.1)
      if (featIn) { g.updateMatrixWorld(true); const xs = (["shoulderR", "shoulderL", "handR", "handL", "hipR", "hipL", "kneeR", "kneeL", "toeR", "toeL"] as const).map((n) => toScr(g.localToWorld((jt[n] as THREE.Vector3).clone())));
        const bad = [...xs.filter((q) => q.y < 1.0), { x: s.x - rx * 0.95, y: s.y, z: s.z }, { x: s.x + rx * 0.95, y: s.y, z: s.z }].filter((q) => q.x < -0.005 || q.x > 0.85);
        if (bad.length) fail.push(`BODY_IN_FRAME ${i} (x ${Math.min(...bad.map((q) => q.x)).toFixed(2)}..${Math.max(...bad.map((q) => q.x)).toFixed(2)})`); }
    });
    if (o.hero) { const g = R_gs()[o.hero.i], jt = g?.userData.joints; if (g && jt) { g.updateMatrixWorld(true); const up = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 1);
      const top = toScr(g.localToWorld(jt.head.clone()).addScaledVector(up, 0.5 * D_SCALE)), foot = Math.max(toScr(g.localToWorld(jt.toeR.clone())).y, toScr(g.localToWorld(jt.toeL.clone())).y);
      const h = Math.min(1, foot) - Math.max(0, top.y); if (h < o.hero.minH) fail.push(`HERO_SIZE ${o.hero.i} ${(h * 100).toFixed(0)}% < ${(o.hero.minH * 100).toFixed(0)}%`); } }
    for (const k of o.keep ?? []) { const v = new THREE.Vector3(...k.p), s = toScr(v), behind = v.clone().sub(p).dot(new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 2)) > 0;
      const inside = !behind && s.x >= 0 && s.x <= 1 && s.y >= 0 && s.y <= 1;
      if (k.must && !inside) fail.push(`KEEP_IN_FRAME ${k.name} (${s.x.toFixed(2)},${s.y.toFixed(2)})`);
      else if (inside && (s.x > 0.85 || s.y > 0.8)) fail.push(`SAFE_AREA ${k.name} (${s.x.toFixed(2)},${s.y.toFixed(2)})`); }
    // ZFIGHT (PLAN §11h.2): two different opaque surfaces less than 1.5 mm apart along a view ray flicker and tear ("torn paper").
    // A grid of rays over the frame; the first two opaque hits on different meshes must be clearly apart.
    { if (!zMeshes.current) { zMeshes.current = []; scene.traverse((m) => { const mm = m as THREE.Mesh, mt = mm.material as THREE.Material;
        if (mm.isMesh && !isUnder(mm, G) && mm.visible && !(mt && (mt as THREE.Material).transparent) && !(mt && (mt as THREE.Material).side === THREE.BackSide) && mm.renderOrder < 5) zMeshes.current!.push(mm); /* ink hulls (back faces) are outlines, not surfaces */ }); }
      const rz = new THREE.Raycaster(), seen = new Set<string>();
      for (let gx = 0; gx < 12; gx++) for (let gy = 0; gy < 20; gy++) { rz.setFromCamera(new THREE.Vector2(((gx + 0.5) / 12) * 2 - 1, 1 - ((gy + 0.5) / 20) * 2), cam);
        const shown = (o: THREE.Object3D) => { for (let q: THREE.Object3D | null = o; q; q = q.parent) if (!q.visible) return false; return true; };
        const h = rz.intersectObjects(zMeshes.current, false).filter((q) => shown(q.object)); if (h.length < 2) continue;
        const b = h.find((q) => q.object !== h[0].object); if (!b || b.distance - h[0].distance > 0.0015 || !h[0].face || !b.face) continue;
        const nw = (q: THREE.Intersection) => q.face!.normal.clone().transformDirection(q.object.matrixWorld), n0 = nw(h[0]), n1 = nw(b);
        if (n0.dot(rz.ray.direction) > -0.05 || n1.dot(rz.ray.direction) > -0.05 || n0.dot(n1) < 0.95) continue;   // only two visible, parallel surfaces fight
        const nm = (o: THREE.Object3D) => { let q: THREE.Object3D | null = o, n = ""; while (q && !n) { n = q.name; q = q.parent; } return n || (o as THREE.Mesh).geometry.type; };
        const key = `${nm(h[0].object)}/${nm(b.object)}`; if (!seen.has(key)) { seen.add(key); fail.push(`ZFIGHT ${key} @(${h[0].point.x.toFixed(2)},${h[0].point.y.toFixed(3)},${h[0].point.z.toFixed(2)})`); } } }
    // PAPER (PLAN §11i.2): every paper (userData.paper) must be opaque, and a held paper must stand in front of the body: of 5 points
    // on it, at most one may be hidden by a character (a hand over a corner is fine; the coat over the sheet is not)
    scene.traverse((m) => { const pm = m as THREE.Mesh; if (!pm.isMesh || !pm.userData.paper) return; let vis = true; for (let q: THREE.Object3D | null = pm; q; q = q.parent) if (!q.visible) vis = false; if (!vis) return;
      const mt = pm.material as THREE.Material; if (mt.transparent || mt.opacity < 1) fail.push(`PAPER_OPAQUE ${pm.name || "paper"}`);
      const bb = (pm.geometry.boundingBox ?? (pm.geometry.computeBoundingBox(), pm.geometry.boundingBox))!, c = bb.getCenter(new THREE.Vector3()), sz = bb.getSize(new THREE.Vector3());
      let hidden = 0; const rr = new THREE.Raycaster(), chars: THREE.Object3D[] = []; G.traverse((q) => { const qm = q as THREE.Mesh, qt = qm.material as THREE.Material; if (qm.isMesh && q.visible && qt && !qt.transparent && qt.side !== THREE.BackSide && qt.depthTest !== false) chars.push(q); });
      for (const [u, v] of [[0, 0], [-0.3, -0.3], [0.3, -0.3], [-0.3, 0.3], [0.3, 0.3]]) { const w = new THREE.Vector3(c.x + u * sz.x, c.y + v * sz.y, c.z).applyMatrix4(pm.matrixWorld), d = w.clone().sub(p);
        if (toScr(w).x < 0 || toScr(w).x > 1 || toScr(w).y < 0 || toScr(w).y > 1) continue; rr.set(p, d.clone().normalize()); rr.far = d.length() - 0.003;
        if (rr.intersectObjects(chars, false).length) hidden++; }
      if (hidden >= 2) fail.push(`PAPER_BEHIND_BODY ${pm.name || "paper"} (${hidden}/5 hidden)`); });
    console.log("QC " + JSON.stringify(out));
  };
  const R_gs = () => ref.current.gs;
  const rc = new THREE.Raycaster();
  /** what may hide a face: every static mesh, plus hats (not faces, overlays, limbs or tears) */
  const blockers = (G: THREE.Object3D) => { const out: THREE.Object3D[] = []; scene.traverse((m) => { const mm = m as THREE.Mesh; if (!mm.isMesh || !mm.visible) return;
      if (isUnder(mm, G)) { if (isHat(mm)) out.push(mm); return; } const mt = mm.material as THREE.Material; if (mt && (mt.transparent || (mt as THREE.MeshBasicMaterial).opacity < 1) && !mm.userData.solid) return; out.push(mm); }); return out; };
  useEffect(() => {
    let alive = true;
    (async () => { try { await fontsReady(); const p = await build(scene, gl); if (!alive) return; ref.current.place = p; apply(f); setReady(true); } catch (e) { console.error("PLACE FAILED", e); }
      invalidate(); advance(performance.now()); requestAnimationFrame(() => { advance(performance.now()); requestAnimationFrame(() => { advance(performance.now()); continueRender(handle); }); }); })();
    return () => { alive = false; };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [build, scene, gl, handle, advance]);
  useLayoutEffect(() => { if (ref.current.place) { apply(f); invalidate(); } });
  return null;
};

const isHat = (o: THREE.Object3D) => { let q: THREE.Object3D | null = o; while (q) { if (q.userData.hat) return true; q = q.parent; } return false; };
const isUnder = (o: THREE.Object3D, p: THREE.Object3D) => { let q: THREE.Object3D | null = o.parent; while (q) { if (q === p) return true; q = q.parent; } return false; };

export const Stage: React.FC<{ build: PlaceBuilder; from: number }> = ({ build, from }) => {
  const { width, height } = useVideoConfig();
  return (
    <ThreeCanvas width={width} height={height} shadows gl={{ antialias: true, stencil: false, preserveDrawingBuffer: true, powerPreference: "high-performance" }} camera={{ fov: 70, near: 0.03, far: 4000 }}>
      <Inner build={build} from={from} />
    </ThreeCanvas>
  );
};

// ---------------------------------------------------------------- camera maths ----
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const easeInOut = (t: number) => { const x = clamp01(t); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
export const easeOut = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
export const easeIn = (t: number) => Math.pow(clamp01(t), 3);
export const smooth = (t: number) => { const x = clamp01(t); return x * x * (3 - 2 * x); };
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const lerp3 = (a: V3, b: V3, t: number): V3 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
/** camera on an orbit around a point: azimuth (rad, 0 = +z), elevation height, radius */
export const orbit = (c: V3, az: number, r: number, h: number): V3 => [c[0] + Math.sin(az) * r, c[1] + h, c[2] + Math.cos(az) * r];
/** a shot between two keys with an easing; the camera keeps moving (a slow drift is added so it is never still) */
export const move = (f: number, f0: number, f1: number, a: Cam, b: Cam, ease = easeInOut): Cam => {
  const t = ease((f - f0) / Math.max(1, f1 - f0));
  return { pos: lerp3(a.pos, b.pos, t), target: lerp3(a.target, b.target, t), fov: lerp(a.fov, b.fov, t), roll: lerp(a.roll ?? 0, b.roll ?? 0, t) };
};

/** key light rig: a warm key with a soft crisp shadow that follows a focus, a hemisphere fill, environment from an HDR */
export const keyLight = (scene: THREE.Scene, o: { dir: V3; color: string; intensity: number; size?: number; bias?: number; mapSize?: number }) => {
  const l = new THREE.DirectionalLight(o.color, o.intensity), s = o.size ?? 8;
  l.castShadow = true; l.shadow.mapSize.set(o.mapSize ?? 2048, o.mapSize ?? 2048); l.shadow.radius = 3; l.shadow.bias = o.bias ?? -0.0004; l.shadow.normalBias = 0.02;
  Object.assign(l.shadow.camera, { left: -s, right: s, top: s, bottom: -s, near: 0.5, far: 80 });
  scene.add(l, l.target);
  const dir = new THREE.Vector3(...o.dir).normalize();
  const aim = (focus: V3) => { l.target.position.set(...focus); l.position.set(focus[0] + dir.x * 30, focus[1] + dir.y * 30, focus[2] + dir.z * 30); l.target.updateMatrixWorld(); l.shadow.camera.updateProjectionMatrix(); };
  aim([0, 0, 0]);
  return { l, aim, dir: o.dir };
};
export const setEnv = (scene: THREE.Scene, gl: THREE.WebGLRenderer, tex: THREE.Texture, o: { intensity?: number; background?: boolean; bgIntensity?: number; rotY?: number } = {}) => {
  const pm = new THREE.PMREMGenerator(gl), env = pm.fromEquirectangular(tex).texture; pm.dispose();
  scene.environment = env; scene.environmentIntensity = o.intensity ?? 1;
  if (o.rotY) { scene.environmentRotation.set(0, o.rotY, 0); scene.backgroundRotation.set(0, o.rotY, 0); }
  if (o.background) { scene.background = tex; scene.backgroundIntensity = o.bgIntensity ?? 1; }
};
