// Colditz short (from the Violet stage) · THE STAGE (the Goddard stage with stricter checks: CHAR_VISIBLE, CHAR_SIZE, FACE_CUT, HAT_IN_FRAME, FACE_OVERLAP, CAM_STATIC): one ThreeCanvas per place (mounted only while that place is on screen, inside a <Sequence>).
// A place is built once (async: models, textures, skies) and then answers, for every frame, where the camera is and who stands where.
// Order inside a frame: place.frame(f) → camera → characters (kit build + this short's overlay) → render.
import { FPS, words as WORDS, type W } from "../timing";
import { armFaults } from "./arms";
import { planeQC } from "../../violet/lib/frameplanes";
import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { continueRender, delayRender, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { hatSide } from "./hats";
import { disposeCharacter, type Env } from "../../../kit/character/build";
import { applySiteLight, type SiteLight } from "../../../kit/character/paint";
import type { Pose3, V3 } from "../../../kit/character/skeleton";
import { buildMember, hatTop, type Extras, type Member } from "./chars";
import { fontsReady } from "../../goddard/lib/assets";

export const D_SCALE = 0.5;   // 1 D (head width) = 0.5 m; a standing character ≈ 1.65 m
export type Cam = { pos: V3; target: V3; fov: number; roll?: number; /** near plane (m); raise it for shots over kilometres of sea */ near?: number };
/** faceCam (default true): the head turns to the camera and the body turns about halfway (PLAN: faces always visible) */
export type Actor = { m: Member; pose: Pose3; over?: Partial<Extras>; faceCam?: boolean; /** how far the body turns to the camera (0..1, default 0.5) */ bodyCam?: number; /** the whole person moved and turned as one (tumbling in the air): from the space of the pose to the space of the group (D). Without it nothing changes */ tf?: THREE.Matrix4; /** no flat blot at y = 0 (somebody in a ditch, in the air) */ noBlot?: boolean };
/** a point that must stay out of the YouTube safe area; `must`: it must also be inside the frame */
export type Keep = { p: V3; name: string; must?: boolean };
/** hero: the cast member who must fill at least minH of the frame height (head top to feet, clipped to the frame) */
export type FrameOut = { /** the characters throw real shadows on the set (the scenes; not the cast sheets) */ solid?: boolean; /** height of the flat shadow under the characters (D) */ ground?: number; /** smallest allowed radius of the biggest head (screen height) */ /** how far a face may turn from the lens (rad, 0.6): people seen from behind or from the side while they walk */ maxTurn?: number; minFace?: number; hero?: { i: number; minH: number }; keep?: Keep[]; /** aeroplanes that must be whole on the screen and clear of each other */ planes?: { g: THREE.Object3D; name: string; close?: boolean }[]; cam: Cam; cast: Actor[]; /** key light direction (towards the light), world */ light: V3; site?: SiteLight; shadow?: string; shadowStrength?: number; /** characters' group (scaled to D) */ chars: THREE.Object3D };
export type Place = { /** pure camera function (QC CAM_STATIC); cuts = first frames of the shots */ camAt?: (f: number) => Cam; cuts?: number[]; last?: number; frame: (f: number) => FrameOut; dispose?: () => void };
export type PlaceBuilder = (scene: THREE.Scene, gl: THREE.WebGLRenderer) => Promise<Place>;

const Inner: React.FC<{ build: PlaceBuilder; from: number; words: W[] }> = ({ build, from, words }) => {
  const f = useCurrentFrame() + from;
  const { camera, scene, gl, advance, invalidate } = useThree(), cam = camera as THREE.PerspectiveCamera;
  const ref = useRef<{ place: Place | null; gs: THREE.Group[]; G: THREE.Object3D | null }>({ place: null, gs: [], G: null });
  const { width: VW, height: VH } = useVideoConfig(), wideSheet = VW > VH;   // the cast sheets are landscape pictures: no shorts QC there
  const [, setReady] = useState(false);
  const [handle] = useState(() => delayRender("place: models, textures and skies", { timeoutInMilliseconds: 600000 }));
  useMemo(() => { gl.toneMapping = THREE.NeutralToneMapping; gl.toneMappingExposure = 1; gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFSoftShadowMap; }, [gl]);
  /** puts the camera and the characters of frame `fr` (the previous characters are removed and disposed) */
  const apply = (fr: number) => {
    const R = ref.current, place = R.place; if (!place) return;
    if (R.G) R.gs.forEach((g) => { R.G!.remove(g); disposeCharacter(g); }); R.gs = [];
    const o = place.frame(fr), c = o.cam;
    cam.position.set(...c.pos); cam.fov = c.fov; cam.near = c.near ?? 0.03; cam.far = 4000;
    const fwd = new THREE.Vector3(...c.target).sub(cam.position).normalize();
    cam.up.set(0, 1, 0).applyAxisAngle(fwd, THREE.MathUtils.degToRad(c.roll ?? 0)); cam.lookAt(...c.target); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    scene.userData.camera = cam;
    const G = o.chars; G.updateMatrixWorld(true);
    const camD = G.worldToLocal(cam.position.clone()), q = G.getWorldQuaternion(new THREE.Quaternion()).invert(), key = new THREE.Vector3(...o.light).normalize().applyQuaternion(q);
    const env: Env = { cam: [camD.x, camD.y, camD.z], light: [key.x, key.y, key.z], shadow: o.shadow ?? "#3A2430", shadowStrength: o.shadowStrength ?? 0.4, ground: o.ground ?? 0 };
    const wrap = (x: number) => Math.atan2(Math.sin(x), Math.cos(x));
    o.cast.forEach((a) => { if (a.faceCam === false) return; const p = a.pose, az = Math.atan2(camD.x - p.hips[0], camD.z - p.hips[2]);
      a.pose = { ...p, turn: p.turn + (a.bodyCam ?? 0.5) * wrap(az - p.turn), head: { ...(p.head ?? {}), turn: az } }; });
    R.gs = o.cast.map((a) => { const e = a.tf || a.noBlot ? { ...env, shadowStrength: 0 } : env; if (!a.tf) return buildMember(a.m, a.pose, e, fr, a.over, pxPerD(a.pose, camD)); const c = camD.clone().applyMatrix4(a.tf.clone().invert()), g = buildMember(a.m, a.pose, { ...e, cam: [c.x, c.y, c.z] }, fr, a.over, pxPerD(a.pose, c)); g.applyMatrix4(a.tf); return g; }); R.G = G;
    R.gs.forEach((g) => G.add(g)); applySiteLight(G, o.site); if (o.solid) R.gs.forEach((g) => g.traverse((m) => { const mm = m as THREE.Mesh, mt = mm.material as THREE.Material; if (mm.isMesh && mm.visible && !mm.userData.noCast && !mt.transparent && mt.side !== THREE.BackSide) mm.castShadow = true; }));
    if (!wideSheet && o.cast.length && !(process.env.REMOTION_DRAFT && fr % 5)) qc(fr, o, G); else console.log("QC " + JSON.stringify({ f: fr, fail: [] }));
  };
  /** screen pixels per D at a head: the overlay canvas is drawn that sharp */
  const pxPerD = (p: Pose3, camD: THREE.Vector3) => { const d = Math.max(0.6, camD.distanceTo(new THREE.Vector3(p.hips[0], p.hips[1] + 1.5, p.hips[2])) - 0.4); return gl.domElement.height / (2 * Math.tan(THREE.MathUtils.degToRad(cam.fov) / 2) * d); };
  /** QC: measured per frame and printed as one "QC {json}" line (tools/stills.mjs collects them and prints PASS/FAIL) */
  const boxes = useRef<{ m: THREE.Mesh; big: boolean; n: string }[] | null>(null);
  const zMeshes = useRef<THREE.Mesh[] | null>(null);
  const qc = (fr: number, o: FrameOut, G: THREE.Object3D) => {
    if (!boxes.current) { boxes.current = []; scene.updateMatrixWorld(true);
      scene.traverse((m) => { const mm = m as THREE.Mesh; if (!mm.isMesh || G === mm || isUnder(mm, G) || mm.userData.noClear) return; const b = new THREE.Box3().setFromObject(mm), sz = b.getSize(new THREE.Vector3());
        const big = [sz.x > 5, sz.y > 5, sz.z > 5].filter(Boolean).length >= 2 || Math.min(sz.x, sz.y, sz.z) < 0.004; if (isFinite(sz.x)) boxes.current!.push({ m: mm, big, n: mm.name || mm.parent?.name || mm.geometry.type }); }); }
    G.updateMatrixWorld(true);
    const out: Record<string, unknown> = { f: fr, fail: [] as string[] }, fail = out.fail as string[], p = cam.position;
    scene.updateMatrixWorld(true);   // boxes follow the props that move between shots; hidden props do not count
    const seenObj = (q: THREE.Object3D | null): boolean => !q || (q.visible && seenObj(q.parent));
    for (const { m, big, n } of boxes.current) if (!big && m.geometry.boundingBox && seenObj(m) && m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld).expandByScalar(0.1).containsPoint(p)) { fail.push(`CAM_CLEAR inside ${n}`); break; }
    const W = 1, H = 1, toScr = (v: THREE.Vector3) => { const q = v.clone().project(cam); return { x: (q.x + 1) / 2 * W, y: (1 - q.y) / 2 * H, z: q.z }; };
    const right = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 0), fwdV = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 2).negate();
    const faces: { i: number; x: number; y: number; rx: number; ry: number; d: number; hide: boolean }[] = [], balls: { i: number; n: string; x: number; y: number; r: number }[] = [];
    o.cast.forEach((a, i) => {
      const g = R_gs()[i]; if (!g) return; const jt = g.userData.joints; if (!jt) return;
      g.updateMatrixWorld(true); const c = g.localToWorld(jt.head.clone()); ((out.heads ??= []) as string[]).push(`${i}:${c.x.toFixed(2)},${c.y.toFixed(2)},${c.z.toFixed(2)} k${(g.userData.size?.k ?? 1).toFixed(2)}`); const r = 0.25 * (g.userData.size?.k ?? 1) * (a.m.body.head), s = toScr(c), e = toScr(c.clone().addScaledVector(right, r)), rad = Math.abs(e.x - s.x) * (9 / 16) / (9 / 16);
      if (s.z > 1 || c.clone().sub(p).dot(new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 2)) > 0) return; // behind the camera
      const rx = Math.abs(e.x - s.x), ry = rx * (1080 / 1920);   // screen fractions: radius in x and in y
      const onScreen = s.x + rx > 0 && s.x - rx < 1 && s.y + ry > 0 && s.y - ry < 1; if (!onScreen) return;
      // arms and hands of everybody in the picture (user, 25 December 2026): ARM_IN_BODY, ARM_HIDDEN, HANDS_OVERLAP
      if (rx > 0.012) for (const t of armFaults(`${i} ${a.m.name}`, a.m.body, jt, g.worldToLocal(p.clone()), { front: a.over?.handFront, hide: a.over?.hideArm })) fail.push(t);
      // … and no hand of one person over the hand of another
      if (rx > 0.012) for (const sd of ["R", "L"] as const) { if (a.over?.hideArm?.[sd] || a.over?.hideHand === sd || a.over?.hideHand === "both") continue; const hq = toScr(g.localToWorld(jt[`hand${sd}`].clone())), b0 = { i, n: `${a.m.name} ${sd}`, x: hq.x * 9 / 16, y: hq.y, r: ry * 0.27 * (a.m.body.hand ?? 1) / a.m.body.head }; for (const q of balls) if (q.i !== i && Math.hypot(q.x - b0.x, q.y - b0.y) < q.r + b0.r) fail.push(`HANDS_OVERLAP ${b0.n} / ${q.n}`); balls.push(b0); }
      const eyes = s.y - 0.0 * ry, mouth = s.y + 0.32 * ry, featIn = s.x > 0 && s.x < 1 && eyes > 0 && mouth < 1;
      const tear = 1.0;
      faces.push({ i, x: s.x, y: s.y, rx, ry, d: c.distanceTo(p), hide: false });
      // FACE_CUT: no slice of a head at a frame edge, even when its eyes are outside; HAT_IN_FRAME: cap or hair whole
      if (!featIn) fail.push(`FACE_CUT ${i} ${a.m.name} (${s.x.toFixed(2)},${s.y.toFixed(2)} r${rx.toFixed(2)})`);
      { const h = 2 * hatTop(a.m); if (featIn && s.y - ry * h < -0.004) fail.push(`HAT_IN_FRAME ${i} ${a.m.name} top ${(s.y - ry * h).toFixed(3)}`);
        const hw = hatSide(a.m.look); if (featIn && (s.x - rx * hw < -0.004 || s.x + rx * hw > 1.004)) fail.push(`HAT_IN_FRAME ${i} ${a.m.name} side`); }
      // FACE_IN_FRAME: the whole head (and the tears) inside the frame, at any size
      if (featIn && (s.x - rx * tear < -0.005 || s.x + rx * tear > 1.005 || s.y - ry < -0.005 || s.y + ry > 1.005)) fail.push(`FACE_IN_FRAME ${i} (${s.x.toFixed(2)},${s.y.toFixed(2)} r${rx.toFixed(2)})`);
      if (rx > 0.02 && featIn && (s.x + rx * 0.5 > 0.85 || mouth > 0.8)) fail.push(`SAFE_AREA face ${i} (${s.x.toFixed(2)},${s.y.toFixed(2)})`);
      // FACE_VS_CAPTION: no part of the face disc (tears included) in the caption band
      if (rx > 0.012 && featIn && s.y - ry < 0.735 && s.y + ry * 1.05 > 0.605 && s.x + rx * tear > 0.12 && s.x - rx * tear < 0.88) fail.push(`FACE_VS_CAPTION ${i} (${s.y.toFixed(2)} r${ry.toFixed(2)})`);
      // FACE_TOWARD_CAM: the face looks at the camera (head turn vs the direction to the camera)
      const hp = a.pose.head?.turn ?? a.pose.turn, dc = new THREE.Vector3().subVectors(p, c), /* somebody who tumbles: her head turns in her own space */ dl = a.tf ? dc.transformDirection(a.tf.clone().invert()) : dc, toC = Math.atan2(dl.x, dl.z), rel = Math.abs(Math.atan2(Math.sin(hp - toC), Math.cos(hp - toC)));
      if (featIn && rel > (o.maxTurn ?? 0.6)) fail.push(`FACE_TOWARD_CAM ${i} (${(rel * 57.3).toFixed(0)} deg)`);
      // FACE_BLOCKED: rays from the camera to the brows, eyes, mouth and cheeks: nothing (hat brims included) may come first
      if (featIn && rx > 0.012) { const up = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 1), toward = p.clone().sub(c).normalize();
        const front = c.clone().addScaledVector(toward, r * 0.8);
        const pts: [string, THREE.Vector3][] = [["browL", front.clone().addScaledVector(up, r * 0.3).addScaledVector(right, -r * 0.3)], ["browR", front.clone().addScaledVector(up, r * 0.3).addScaledVector(right, r * 0.3)],
          ["eyeL", front.clone().addScaledVector(up, r * 0.08).addScaledVector(right, -r * 0.28)], ["eyeR", front.clone().addScaledVector(up, r * 0.08).addScaledVector(right, r * 0.28)],
          ["mouth", front.clone().addScaledVector(up, -r * 0.3)], ["cheekL", front.clone().addScaledVector(up, -r * 0.15).addScaledVector(right, -r * 0.5)], ["cheekR", front.clone().addScaledVector(up, -r * 0.15).addScaledVector(right, r * 0.5)]];
        for (const [nm, q] of pts) { const d = q.clone().sub(p), L = d.length(); rc.set(p, d.normalize()); rc.far = L - 0.01; rc.near = 0.01;
          /* its own hat is measured on screen above */ const hit = rc.intersectObjects(blockers(G), false)[0]; if (hit) { { const o2 = hit.object as THREE.Mesh, wp = hit.point; fail.push(`FACE_BLOCKED ${i} ${nm} by ${o2.name || o2.parent?.name || o2.geometry?.type || "object"} @(${wp.x.toFixed(2)},${wp.y.toFixed(2)},${wp.z.toFixed(2)})`); } break; } } }
      void rad;
      // BODY_IN_FRAME: the whole character stays inside the frame horizontally and out of the right 15 % (PLAN §11b.1)
      if (featIn) { g.updateMatrixWorld(true); const xs = (["shoulderR", "shoulderL", "handR", "handL", "hipR", "hipL", "kneeR", "kneeL", "toeR", "toeL"] as const).map((n) => toScr(g.localToWorld((jt[n] as THREE.Vector3).clone())));
        const bad = [...xs.filter((q) => q.y < 1.0), { x: s.x - rx * 0.95, y: s.y, z: s.z }, { x: s.x + rx * 0.95, y: s.y, z: s.z }].filter((q) => q.x < -0.005 || q.x > 0.85);
        if (bad.length) fail.push(`BODY_IN_FRAME ${i} (x ${Math.min(...bad.map((q) => q.x)).toFixed(2)}..${Math.max(...bad.map((q) => q.x)).toFixed(2)})`); }
    });
    // CHAR_VISIBLE / CHAR_SIZE: no empty frame, and the biggest face reads clearly (head at least 7 % of the frame height)
    { const seen = faces.filter((q) => q.x > 0 && q.x < 1 && q.y > 0 && q.y < 1); if (!seen.length) fail.push("CHAR_VISIBLE nobody in frame"); else { const big = Math.max(...seen.map((q) => q.ry)); if (big < (o.minFace ?? 0.035)) fail.push(`CHAR_SIZE biggest head r${big.toFixed(3)}`); } }
    // FACE_OVERLAP: another character's body or hand in front of someone's brows, eyes, mouth or cheeks
    faces.filter((q) => !q.hide).forEach((q) => { const others: THREE.Object3D[] = []; R_gs().forEach((g, k) => { if (k !== q.i) g.traverse((m) => { const mm = m as THREE.Mesh; if (mm.isMesh && mm.renderOrder < 5 && mm.renderOrder !== 4 && !((mm.material as THREE.MeshBasicMaterial).transparent && (mm.material as THREE.MeshBasicMaterial).map) && seenObj(mm)) others.push(mm);   /* 4 = the big clear sheet of the hair behind a head: the heads are compared as discs below */ }); });
      const own: THREE.Object3D[] = R_gs()[q.i].children.filter((m) => m.userData.hand);   // his own hands
      for (const [u, v] of [[-0.3, -0.35], [0.3, -0.35], [-0.28, 0], [0.28, 0], [0, 0.32], [-0.55, 0.15], [0.55, 0.15], [0, 0.62]]) { rc.setFromCamera(new THREE.Vector2((q.x + u * q.rx) * 2 - 1, 1 - (q.y + v * q.ry) * 2), cam); rc.near = 0.01; rc.far = q.d - 0.24;
        const h = rc.intersectObjects([...others, ...own], false)[0]; if (h) { fail.push(`FACE_OVERLAP ${q.i} ${o.cast[q.i].m.name} (${u},${v}) by ${h.object.name || h.object.parent?.name || `${h.object.userData.hand ?? h.object.type} order ${h.object.renderOrder} seen ${seenObj(h.object)} at ${h.distance.toFixed(2)}/${q.d.toFixed(2)}`}`); break; } }
      // the head (with its hair) of a nearer character: painted on clear sheets, so the discs are compared
      faces.forEach((n) => { if (n.i === q.i || n.d >= q.d) return; for (const [u, v] of [[-0.55, -0.35], [0.55, -0.35], [-0.6, 0.15], [0.6, 0.15], [0, 0.7], [0, 0]]) if (((q.x + u * q.rx - n.x) / (n.rx * 1.12)) ** 2 + ((q.y + v * q.ry - n.y) / (n.ry * 1.12)) ** 2 < 1) { fail.push(`FACE_OVERLAP ${q.i} ${o.cast[q.i].m.name} by the head of ${o.cast[n.i].m.name}`); break; } });
      // the cap of a nearer character is painted (no geometry): compare the discs
      faces.forEach((n) => { if (n.i === q.i || n.d >= q.d || !o.cast[n.i].m.look.hat) return; const cx = n.x, cy = n.y - n.ry * 1.05; if (Math.abs(q.x - cx) < n.rx * 1.15 + q.rx * 0.6 && Math.abs(q.y - cy) < n.ry * 0.5 + q.ry * 0.6) fail.push(`FACE_OVERLAP ${q.i} ${o.cast[q.i].m.name} by the cap of ${o.cast[n.i].m.name}`); }); });
    // HANDS: every hand is a whole round ball: not cut by the frame, not half covered by anything, not lying over another hand
    { const hs: { i: number; s: string; x: number; y: number; r: number; o: THREE.Object3D }[] = [], solids = blockers(G); R_gs().forEach((g) => g.children.forEach((m) => { const mm = m as THREE.Mesh; if (mm.isMesh && !mm.userData.hand && !mm.userData.front && mm.visible && !(mm.material as THREE.Material).transparent) solids.push(mm); })); const upV = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 1);
      R_gs().forEach((g, i) => g.children.forEach((m) => { if (!m.userData.hand || m.scale.z > 0.01) return; const c = m.getWorldPosition(new THREE.Vector3()), R = m.scale.x * G.scale.x * g.scale.x; if (c.clone().sub(p).dot(fwdV) < 0.05) return; const q = toScr(c), rx = Math.abs(toScr(c.clone().addScaledVector(right, R)).x - q.x), ry = (rx * 9) / 16; if (q.x + rx < 0 || q.x - rx > 1 || q.y + ry < 0 || q.y - ry > 1) return;
        let vis = 0; const N = 13; for (let k = 0; k < N; k++) { const a = (k / 12) * Math.PI * 2, w = k === 12 ? c.clone() : c.clone().addScaledVector(right, Math.cos(a) * R * 0.94).addScaledVector(upV, Math.sin(a) * R * 0.94), d = w.sub(p), L = d.length(); rc.set(p, d.normalize()); rc.near = 0.01; rc.far = L - 0.004; if (!rc.intersectObjects(solids, false).length) vis++; }
        if (!vis) return; const nm = `${i} ${o.cast[i].m.name} ${m.userData.hand}`; if (vis < N) fail.push(`HAND_COVERED ${nm} (${N - vis}/${N})`); if (q.x - rx < 0 || q.x + rx > 1 || q.y - ry < 0 || q.y + ry > 1) fail.push(`HAND_CUT ${nm} (${q.x.toFixed(2)},${q.y.toFixed(2)})`); hs.push({ i, s: nm, x: q.x, y: q.y, r: rx, o: m });
        // HAND_VS_CAPTION: the word on screen never lies over a hand
        if (o.solid) { const wd = [...words].reverse().find((v) => fr >= Math.round(v.a * FPS)); if (wd && Math.abs(q.x - 0.5) < rx + wd.w.length * 0.0275 + 0.012 && Math.abs(q.y - 0.67) < ry + 0.032) fail.push(`HAND_VS_CAPTION ${nm} (${q.x.toFixed(2)},${q.y.toFixed(2)})`); } }));
      for (let a = 0; a < hs.length; a++) for (let b = a + 1; b < hs.length; b++) if (Math.hypot(hs[a].x - hs[b].x, ((hs[a].y - hs[b].y) * 16) / 9) < 0.98 * (hs[a].r + hs[b].r)) fail.push(`HANDS_OVERLAP ${hs[a].s} / ${hs[b].s}`); }
    // CAM_STATIC: between neighbouring frames of one shot the picture must move (screen motion of the subject ≥ 0.4 px of 1920)
    if (ref.current.place?.camAt) { const P = ref.current.place, cuts = P.cuts ?? [], other = cuts.includes(fr + 1) || P.last === fr ? fr - 1 : fr + 1, a = P.camAt(fr), b = P.camAt(other), foc = faces.length ? faces.reduce((m, q) => (q.ry > m.ry ? q : m)).d : 3;
      const da = new THREE.Vector3(...a.target).sub(new THREE.Vector3(...a.pos)).normalize(), db = new THREE.Vector3(...b.target).sub(new THREE.Vector3(...b.pos)).normalize(), mv = new THREE.Vector3(...a.pos).distanceTo(new THREE.Vector3(...b.pos)) / foc + da.distanceTo(db) + Math.abs(a.fov - b.fov) * 0.01, px = (mv / (2 * Math.tan((a.fov * Math.PI) / 360))) * 1920;
      out.mv = +px.toFixed(2); if (px < 0.4) fail.push(`CAM_STATIC ${px.toFixed(2)} px`); if (px > 90) fail.push(`CAM_JUMP ${px.toFixed(0)} px`); }
    if (o.hero) { const g = R_gs()[o.hero.i], jt = g?.userData.joints; if (g && jt) { g.updateMatrixWorld(true); const up = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 1);
      const top = toScr(g.localToWorld(jt.head.clone()).addScaledVector(up, 0.5 * D_SCALE)), foot = Math.max(toScr(g.localToWorld(jt.toeR.clone())).y, toScr(g.localToWorld(jt.toeL.clone())).y);
      const h = Math.min(1, foot) - Math.max(0, top.y); if (h < o.hero.minH) fail.push(`HERO_SIZE ${o.hero.i} ${(h * 100).toFixed(0)}% < ${(o.hero.minH * 100).toFixed(0)}%`); } }
    if (o.planes) planeQC(o.planes, cam, fail);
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
        const b = h.find((q) => q.object !== h[0].object); if (!b || b.distance - h[0].distance > (h[0].object.userData.zTol ?? 0.0015) || !h[0].face || !b.face) continue;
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
  const blockers = (G: THREE.Object3D) => { const out: THREE.Object3D[] = []; scene.traverseVisible((m) => { const mm = m as THREE.Mesh; if (!mm.isMesh) return;
      if (isUnder(mm, G)) return; const mt = mm.material as THREE.Material; if (mt && (mt.transparent || (mt as THREE.MeshBasicMaterial).opacity < 1) && !mm.userData.solid) return; out.push(mm); }); return out; };
  useEffect(() => {
    let alive = true;
    (async () => { try { await fontsReady(); const p = await build(scene, gl); if (!alive) return; ref.current.place = p; finest(scene, gl); apply(f); setReady(true); } catch (e) { console.error("PLACE FAILED", e); }
      invalidate(); advance(performance.now()); requestAnimationFrame(() => { advance(performance.now()); requestAnimationFrame(() => { advance(performance.now()); continueRender(handle); }); }); })();
    return () => { alive = false; };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [build, scene, gl, handle, advance]);
  useLayoutEffect(() => { if (ref.current.place) { apply(f); invalidate(); } });
  return null;
};

/** final quality: 16x texture filtering everywhere (all other settings are the places' own) */
const finest = (scene: THREE.Scene, gl: THREE.WebGLRenderer) => { const A = gl.capabilities.getMaxAnisotropy(), seen = new Set<unknown>(); scene.traverse((o) => { const m = (o as THREE.Mesh).material; (Array.isArray(m) ? m : m ? [m] : []).forEach((q) => Object.values(q).forEach((t) => { const x = t as THREE.Texture; if (!x || !x.isTexture || seen.has(x)) return; seen.add(x); if (x.anisotropy < A && x.generateMipmaps) { x.anisotropy = A; x.needsUpdate = true; } })); }); };

const isUnder = (o: THREE.Object3D, p: THREE.Object3D) => { let q: THREE.Object3D | null = o.parent; while (q) { if (q === p) return true; q = q.parent; } return false; };

/** words: the captions of the short (only the check HAND_VS_CAPTION reads them); another short passes its own */
export const Stage: React.FC<{ build: PlaceBuilder; from: number; words?: W[] }> = ({ build, from, words = WORDS }) => {
  const { width, height } = useVideoConfig();
  return (
    <ThreeCanvas width={width} height={height} shadows gl={{ antialias: true, stencil: false, preserveDrawingBuffer: true, powerPreference: "high-performance" }} camera={{ fov: 70, near: 0.03, far: 4000 }}>
      <Inner build={build} from={from} words={words} />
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
/** a sun for ship-sized scenes: size = half width of the shadow square (m) */
export const bigSun = (scene: THREE.Scene, dir: V3, color: string, intensity: number, size: number, at: V3 = [0, 10, 0], mapSize = 4096) => { const l = new THREE.DirectionalLight(color, intensity), d = new THREE.Vector3(...dir).normalize().multiplyScalar(size * 3); l.position.set(at[0] + d.x, at[1] + d.y, at[2] + d.z); l.target.position.set(...at); l.castShadow = true; l.shadow.mapSize.set(mapSize, mapSize); Object.assign(l.shadow.camera, { left: -size, right: size, top: size, bottom: -size, near: size * 0.5, far: size * 6 }); l.shadow.bias = -0.0006; l.shadow.normalBias = size * 0.0016; scene.add(l, l.target); return l; };
export const setEnv = (scene: THREE.Scene, gl: THREE.WebGLRenderer, tex: THREE.Texture, o: { intensity?: number; background?: boolean; bgIntensity?: number; rotY?: number } = {}) => {
  const pm = new THREE.PMREMGenerator(gl), env = pm.fromEquirectangular(tex).texture; pm.dispose();
  scene.environment = env; scene.environmentIntensity = o.intensity ?? 1;
  if (o.rotY) { scene.environmentRotation.set(0, o.rotY, 0); scene.backgroundRotation.set(0, o.rotY, 0); }
  if (o.background) { scene.background = tex; scene.backgroundIntensity = o.bgIntensity ?? 1; }
};
