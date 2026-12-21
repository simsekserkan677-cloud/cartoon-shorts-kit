// SCENE 6 · MAIN STREET, 1920: "Newspapers called him the Moon Man. Everyone was laughing."
// A sunny small-town street: cobblestones, a curb and a sidewalk, brick shop fronts with striped awnings, glowing windows and English
// signs (BAKERY, DRUGSTORE, HARDWARE, BARBER, CAFE), upper-floor windows, street lamps, a fire hydrant, a covered car, crates, barrels,
// a news stand with a "MOON MAN!" poster and bundles of the paper. Townspeople in fedoras laugh and point at Goddard, who walks past,
// serious. Shots (cut on the voice): 6a a newsboy laughing, holding up the paper "MOON MAN" beside his face · 6b fast zoom to Goddard's
// serious face · 6c the laughing group pointing (orbit) · 6d two of them crying with laughter, one holding his belly (push-in).
import * as THREE from "three";
import { model, pbr, hdr, place } from "../lib/assets";
import { D_SCALE, keyLight, setEnv, move, easeOut, easeInOut, type Place, type Cam, type Actor } from "../lib/stage";
import { canvasTex, pageMat, signMesh } from "../lib/paper";
import { mesh, paperStack, rbox, std, rand } from "../lib/set";
import { F, TOWN, goddard, laughing, stance, type Member } from "../lib/chars";
import { local, type V3, type Pose3 } from "../../../kit/character/skeleton";
import { blinkAt, stepWalk } from "../../../kit/character/motion";
import { faceShot, headOf, jointOf } from "../lib/shot";
import { SCENES, wf } from "../timing";

const [S0, S1] = SCENES.street;
const toD = (x: number) => x / D_SCALE;
const LAUGH = { grin: 1, tears: 1 } as const;
const FZ = -4.2;        // shop fronts
const CURB = -1.0;      // sidewalk edge

/** a striped awning texture */
const stripes = (a: string, b: string) => { const c = document.createElement("canvas"); c.width = 512; c.height = 256; const x = c.getContext("2d")!;
  for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? a : b; x.fillRect(i * 64, 0, 64, 256); }
  x.fillStyle = "rgba(0,0,0,0.12)"; x.fillRect(0, 200, 512, 56); return c; };
/** a shop window: warm glow, goods silhouettes on shelves, gold lettering */
const shopWindow = (label: string, seed: number) => { const c = document.createElement("canvas"); c.width = 512; c.height = 384; const x = c.getContext("2d")!;
  const g = x.createLinearGradient(0, 0, 0, 384); g.addColorStop(0, "#FFE3A8"); g.addColorStop(1, "#C98A48"); x.fillStyle = g; x.fillRect(0, 0, 512, 384);
  for (const sy of [150, 270]) { x.fillStyle = "#6A4126"; x.fillRect(20, sy, 472, 10); for (let i = 0; i < 9; i++) { x.fillStyle = ["#B23A2E", "#2F5D8C", "#E0B040", "#3E6E4E", "#EDE6D6"][Math.floor(rand(seed + i + sy) * 5)];
    const w = 26 + rand(seed * 3 + i) * 22, h = 30 + rand(seed * 5 + i + sy) * 50; x.fillRect(30 + i * 52, sy - h, w, h); } }
  x.fillStyle = "rgba(255,255,255,0.25)"; x.beginPath(); x.moveTo(40, 0); x.lineTo(140, 0); x.lineTo(60, 384); x.lineTo(-40, 384); x.fill();
  x.font = "bold 46px Playfair"; x.textAlign = "center"; x.fillStyle = "#E8C46A"; x.strokeStyle = "#3A2410"; x.lineWidth = 4; x.strokeText(label, 256, 350); x.fillText(label, 256, 350);
  return c; };

export const buildStreet = async (scene: THREE.Scene, gl: THREE.WebGLRenderer): Promise<Place> => {
  const root = new THREE.Group(); scene.add(root);
  const [cobble, walk, brickA, brickB, env] = await Promise.all([
    pbr("cobblestone_floor_04", { rep: 2.2, w: 40, h: 14 }), pbr("concrete_floor_worn_001", { rep: 2, w: 40, h: 3.4 }),
    pbr("brick_wall_02", { rep: 2.4, w: 6, h: 7 }), pbr("red_brick_plaster_patch_02", { rep: 2.6, w: 6, h: 7 }), hdr("kloppenheim_06_puresky_4k")]);
  setEnv(scene, gl, env, { intensity: 0.85, background: true, bgIntensity: 1.0 });
  const K = keyLight(scene, { dir: [0.55, 0.75, 0.6], color: "#FFE7C2", intensity: 3.3, size: 9 }); K.aim([0, 0.8, -2]);
  scene.add(new THREE.HemisphereLight("#CFE2FF", "#9A7A5A", 1.0)); gl.toneMappingExposure = 1.1;

  // ---------------- ground: cobbled street, granite curb, sidewalk ----------------
  mesh(new THREE.PlaneGeometry(40, 14), cobble, [0, 0, CURB + 7], root, [-Math.PI / 2, 0, 0]).castShadow = false;
  mesh(new THREE.BoxGeometry(40, 0.14, CURB - FZ), walk, [0, 0.07, (FZ + CURB) / 2], root).castShadow = false;
  mesh(rbox(40, 0.16, 0.22, 0.03), std("#9A968E", 0.8), [0, 0.08, CURB], root);
  // tram rails in the street
  for (const z of [2.2, 3.6]) mesh(new THREE.BoxGeometry(40, 0.03, 0.07), std("#6E6A66", 0.35, 0.8), [0, 0.015, z], root);

  // ---------------- shop fronts ----------------
  const shops: [number, number, string, string, string, THREE.Material][] = [
    [-9.0, 3.6, "HARDWARE", "#2F5D8C", "#F4F0E6", brickB], [-5.2, 3.8, "BAKERY", "#B23A2E", "#F6EFE0", brickA], [-1.3, 3.8, "NEWS & TOBACCO", "#2F6A44", "#F3E9CF", brickB],
    [2.6, 3.8, "DRUGSTORE", "#7A2338", "#F2E6D0", brickA], [6.5, 3.8, "BARBER", "#283C6E", "#F4F0E6", brickB], [10.4, 3.8, "CAFE", "#8C5A2A", "#F6EFE0", brickA],
  ];
  const wood = std("#3B2A1E", 0.55), trim = std("#E9E1CF", 0.6), glass = std("#2A3440", 0.15, 0.4);
  for (const [cx, w, name, c1, c2, brick] of shops) {
    const h = 6.2 + rand(cx) * 1.6;
    mesh(new THREE.BoxGeometry(w, h, 0.5), brick, [cx, h / 2, FZ - 0.25], root);
    mesh(rbox(w + 0.1, 0.25, 0.65, 0.03), trim, [cx, h - 0.1, FZ - 0.2], root);              // cornice
    mesh(rbox(w, 0.18, 0.6, 0.03), trim, [cx, 3.05, FZ - 0.2], root);                         // floor band
    for (const fl of [3.9, 5.3]) for (const dx of [-w / 3, 0, w / 3]) {                         // upper windows with sills and frames
      mesh(rbox(0.82, 1.05, 0.08, 0.02), trim, [cx + dx, fl, FZ + 0.01], root); mesh(new THREE.PlaneGeometry(0.68, 0.9), glass, [cx + dx, fl, FZ + 0.06], root);
      mesh(new THREE.BoxGeometry(0.04, 0.9, 0.02), trim, [cx + dx, fl, FZ + 0.07], root); mesh(rbox(0.95, 0.07, 0.2, 0.02), trim, [cx + dx, fl - 0.56, FZ + 0.08], root); }
    // shop front: wooden frame, two glowing windows, a door
    mesh(rbox(w - 0.2, 2.55, 0.14, 0.02), wood, [cx, 1.4, FZ + 0.03], root);
    for (const s of [-1, 1]) { const win = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.33, 1.5), new THREE.MeshStandardMaterial({ map: canvasTex(shopWindow(name.split(" ")[0], cx * 7 + s)), emissive: "#ffffff", emissiveMap: canvasTex(shopWindow(name.split(" ")[0], cx * 7 + s)), emissiveIntensity: 0.45, roughness: 0.2 }));
      win.position.set(cx + s * w * 0.25, 1.55, FZ + 0.11); root.add(win); mesh(rbox(w * 0.33 + 0.12, 0.12, 0.2, 0.02), trim, [cx + s * w * 0.25, 0.74, FZ + 0.14], root); }
    mesh(rbox(0.9, 2.2, 0.08, 0.02), std(c1, 0.5), [cx, 1.24, FZ + 0.12], root); mesh(new THREE.PlaneGeometry(0.5, 0.8), std("#FFE7B0", 0.3, 0, { emissive: "#FFD58A", emissiveIntensity: 0.4 }), [cx, 1.75, FZ + 0.17], root);
    mesh(new THREE.SphereGeometry(0.04, 10, 8), std("#D8B04A", 0.3, 0.9), [cx + 0.32, 1.2, FZ + 0.18], root);
    // the shop sign and the striped awning
    const sg = signMesh(name, w * 0.8, 0.42, { bg: c1, fg: "#F6E7B8", border: "#E0B84A", font: "Playfair" }, 0.35); sg.position.set(cx, 2.82, FZ + 0.12); root.add(sg);
    const aw = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.3, 1.25), new THREE.MeshStandardMaterial({ map: canvasTex(stripes(c1, c2)), side: THREE.DoubleSide, roughness: 0.9 }));
    aw.position.set(cx, 2.3, FZ + 0.6); aw.rotation.x = -1.05; root.add(aw);
    for (const s of [-1, 1]) mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.3, 6), std("#2A2A2A", 0.4, 0.8), [cx + s * (w - 0.4) / 2, 2.3, FZ + 0.6], root, [Math.PI / 2 - 1.05, 0, 0]);
    const val = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.3, 0.2), new THREE.MeshStandardMaterial({ map: canvasTex(stripes(c1, c2)), side: THREE.DoubleSide })); val.position.set(cx, 1.72, FZ + 1.13); root.add(val);
  }
  // roofline chimneys and a water tower far back
  for (const x of [-7, -3, 1.5, 5, 9]) mesh(rbox(0.5, 1.0, 0.5, 0.03), std("#7A4A3A", 0.8), [x, 7.4 + rand(x) * 0.8, FZ - 1.2], root);

  // ---------------- street furniture ----------------
  for (const x of [-6.5, -3.3, 3.7, 7.2]) { const l = await model("street_lamp_01"); place(root, l, [x, 0.14, CURB + 0.35], Math.PI); }
  const hyd = await model("fire_hydrant"); place(root, hyd, [1.0, 0.14, CURB + 0.3], 0.3, 1.0);
  const car = await model("covered_car"); place(root, car, [-6.5, 0, 1.6], Math.PI / 2 + 0.1, 1.0);
  for (const [x, z, id, yaw] of [[-3.4, -3.5, "wooden_crate_01", 0.2], [-3.0, -3.7, "wooden_barrels_01", 0.5], [4.4, -3.7, "metal_trash_can", 0], [-4.3, -3.75, "potted_plant_01", 0], [0.9, -3.8, "potted_plant_01", 0], [8.4, -3.6, "wooden_crate_02", -0.3], [-7.6, -3.6, "cardboard_box_01", 0.4]] as [number, number, string, number][]) {
    const m = await model(id); place(root, m, [x, 0.14, z], yaw); }
  // the news stand with bundles and the "MOON MAN!" poster
  const ns = new THREE.Group(); ns.position.set(-2.55, 0.14, -2.8); ns.rotation.y = 0.35; root.add(ns);
  mesh(rbox(1.3, 1.0, 0.7, 0.03), std("#2F6A44", 0.55), [0, 0.5, 0], ns); mesh(rbox(1.42, 0.06, 0.82, 0.02), trim, [0, 1.02, 0], ns);
  const page = pageMat({ headline: ["\u201CMOON MAN\u201D", "STILL DREAMS"], sub: "Professor insists a rocket could reach the Moon", photo: "moon", seed: 7, date: "NEW YORK, WEDNESDAY, JANUARY 14, 1920" }), side = std("#E8E0CC", 0.9);
  for (const [x, z, n] of [[-0.35, 0.05, 9], [0.32, -0.05, 12]] as const) { const st = paperStack(n, 0.38, 0.27, page, side, x * 31); st.position.set(x, 1.05, z); ns.add(st); }
  const poster = signMesh("MOON MAN!", 1.1, 0.55, { bg: "#F4ECD6", fg: "#B0201C", border: "#1B1716", font: "Playfair" }, 0.3); poster.position.set(0, 1.55, -0.3); ns.add(poster);
  mesh(rbox(1.2, 0.06, 0.06, 0.01), wood, [0, 1.84, -0.3], ns); for (const s of [-1, 1]) mesh(rbox(0.05, 0.85, 0.05, 0.01), wood, [s * 0.6, 1.45, -0.32], ns);
  // pigeons on the curb (little dark ovals) and leaves
  for (let i = 0; i < 18; i++) mesh(new THREE.CircleGeometry(0.05 + rand(i) * 0.04, 6), std(["#8A5A2A", "#B07A3A", "#6E4A28"][i % 3], 0.9), [-8 + rand(i * 3) * 16, 0.002 + i * 0.0003, CURB + 0.4 + rand(i * 5) * 3.5], root, [-Math.PI / 2, 0, rand(i) * 6]);

  // ---------------- characters ----------------
  const chars = new THREE.Group(); chars.scale.setScalar(D_SCALE); root.add(chars);
  const G = goddard(0);
  const paperHeld = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.56), pageMat({ headline: ["\u201CMOON MAN\u201D", "STILL DREAMS"], sub: "Professor insists a rocket could reach the Moon", photo: "moon", seed: 11, date: "NEW YORK, WEDNESDAY, JANUARY 14, 1920" }));
  const pInk = new THREE.Mesh(new THREE.PlaneGeometry(0.43, 0.59), new THREE.MeshBasicMaterial({ color: "#1A1214", side: THREE.DoubleSide })); pInk.position.z = -0.004; paperHeld.add(pInk);
  paperHeld.userData.noClear = true; root.add(paperHeld);

  // cut points on the voice
  const C1 = wf(60) - 3, C2 = wf(63) - 3, C3 = wf(65) - 4;       // "him the Moon Man" · "Everyone" · "laughing."
  const NEWSIE: [number, number] = [-1.45, -2.35], GOD0: [number, number] = [2.4, -3.3];
  const GROUP: { m: Member; at: [number, number]; act: "point" | "belly" | "knee" | "both"; seed: number }[] = [
    { m: TOWN[0], at: [-0.6, -2.5], act: "point", seed: 2 }, { m: TOWN[3], at: [-0.15, -3.75], act: "point", seed: 4 },
    { m: TOWN[2], at: [0.35, -2.95], act: "both", seed: 3 }, { m: TOWN[4], at: [0.95, -2.75], act: "belly", seed: 5 },
  ];
  const godWalk = (f: number) => stepWalk({ f0: S0 - 20, origin: [toD(GOD0[0]), toD(GOD0[1])], heading: -0.35, L: 0.36, width: 0.13, steps: 13, height: 1.21, drop: 0.04 }, f);

  return {
    frame: (f: number) => {
      // ---- the people ----
      const w = godWalk(f), gH: V3 = w.hips, gTurn = -0.35;
      const gPose: Pose3 = { hips: gH, turn: gTurn, footR: w.footR, footL: w.footL, kneePoleR: [Math.sin(gTurn) - 0.3 * Math.cos(gTurn), 0, Math.cos(gTurn) + 0.3 * Math.sin(gTurn)], kneePoleL: [Math.sin(gTurn) + 0.3 * Math.cos(gTurn), 0, Math.cos(gTurn) - 0.3 * Math.sin(gTurn)],
        handR: local(gH, gTurn, 0.32, 0.22, 0.12 - 0.25 * w.forwardR), handL: local(gH, gTurn, -0.32, 0.22, 0.12 + 0.25 * w.forwardR),
        head: { turn: gTurn, tilt: 0.02 * Math.sin(f / 17) }, face: { ...F.godSerious, blink: blinkAt(f, [S0 + 6, C1 + 16, C3 + 10]) } };
      const gHead = headOf(gPose);
      const towards = (from: [number, number]) => Math.atan2(gHead[0] - from[0], gHead[2] - from[1]);
      const group: Actor[] = GROUP.map((g) => {
        const turn = towards(g.at) * 0.55 + 0.25, hips: V3 = [toD(g.at[0]), 1.21, toD(g.at[1])], L = (r: number, u: number, fw: number) => local(hips, turn, r, u, fw);
        const aim = (): V3 => { const d = new THREE.Vector3(gHead[0] / D_SCALE - hips[0], gHead[1] / D_SCALE - 2.2, gHead[2] / D_SCALE - hips[2]).normalize(); return [hips[0] + 0.3 * Math.cos(turn) * -1 + d.x * 1.0, 2.25 + d.y * 0.5 + 0.05 * Math.sin(f / 3 + g.seed), hips[2] + d.z * 1.0]; };
        const hR = g.act === "point" ? aim() : g.act === "both" ? L(0.32, 0.5 + 0.06 * Math.sin(f / 2.5 + g.seed), 0.42) : L(0.18, 0.47, 0.44);
        const hL = g.act === "knee" ? L(-0.3, 0.05, 0.5) : g.act === "both" ? L(-0.32, 0.5 + 0.06 * Math.sin(f / 2.5 + g.seed + 1.5), 0.42) : L(-0.18, 0.47, 0.44);
        const p = stance({ at: [hips[0], hips[2]], turn, weight: g.seed % 2 ? 1 : -1, open: 0.12, handR: [0, 0, 0], handL: [0, 0, 0], handRAt: hR, handLAt: hL, face: F.laugh, head: { turn, tilt: 0 } });
        return { m: g.m, pose: laughing(p, f, { phase: g.seed * 3, amp: 1.1, side: g.seed % 2 ? 0.22 : -0.22, fold: g.act === "belly" ? 0.24 : 0.14 }), over: { ...LAUGH, seed: g.seed } };
      });
      // the newsboy: the paper up beside his head in his right hand, the left hand on his belly
      const nTurn = 0.35, nH: V3 = [toD(NEWSIE[0]), 1.21, toD(NEWSIE[1])];
      const nHandR = local(nH, nTurn, 0.5, 1.02 + 0.03 * Math.sin(f / 4), 0.42);
      const nPose = laughing(stance({ at: [nH[0], nH[2]], turn: nTurn, weight: 1, open: 0.1, handR: [0, 0, 0], handL: [0, 0, 0], handRAt: nHandR, handLAt: local(nH, nTurn, -0.17, 0.47, 0.44), face: F.laugh, head: { turn: nTurn, tilt: 0 } }), f, { phase: 5, amp: 0.9, side: -0.2, fold: 0.1 });
      const news: Actor = { m: TOWN[1], pose: nPose, over: { ...LAUGH, seed: 8 } };
      const nHead = headOf(nPose);

      // ---- the shots ----
      let cam: Cam, hero: { i: number; minH: number } | undefined;
      const cast: Actor[] = [news, { m: G, pose: gPose }, ...group];
      if (f < C1) { // 6a: the newsboy and his paper, a slow push and a little arc
        const a = faceShot(nHead, { az: 0.55, el: 0.1, ry: 0.12, fx: 0.52, fy: 0.3, fov: 46 }), b = faceShot(nHead, { az: 0.35, el: 0.08, ry: 0.14, fx: 0.52, fy: 0.3, fov: 44 });
        cam = move(f, S0, C1, a, b, (x) => 0.5 * x + 0.5 * easeInOut(x));
      } else if (f < C2) { // 6b: fast zoom to Goddard's serious face
        const a = faceShot(gHead, { az: -0.15, el: 0.12, ry: 0.07, fx: 0.48, fy: 0.3, fov: 40 }), b = faceShot(gHead, { az: -0.25, el: 0.06, ry: 0.17, fx: 0.48, fy: 0.3, fov: 40 });
        cam = move(f, C1, C1 + 16, a, b, easeOut); if (f > C1 + 16) cam = move(f, C1 + 16, C2, b, faceShot(gHead, { az: -0.3, el: 0.06, ry: 0.18, fx: 0.48, fy: 0.3, fov: 40 }), (x) => x);
        hero = { i: 1, minH: 0.34 };
      } else if (f < C3) { // 6c: the man pointing at Goddard, close (his arm reaches out to the right of the frame), a slow arc
        const h0 = headOf(group[0].pose);
        cam = move(f, C2, C3, faceShot(h0, { az: 0.05, el: 0.1, ry: 0.12, fx: 0.4, fy: 0.3, fov: 44 }), faceShot(h0, { az: -0.18, el: 0.08, ry: 0.135, fx: 0.4, fy: 0.3, fov: 44 }), (x) => 0.4 * x + 0.6 * easeInOut(x));
      } else { // 6d: two of them crying with laughter (one holds his belly), a push-in
        const h1 = headOf(group[2].pose), h3 = headOf(group[3].pose), mid: V3 = [(h1[0] + h3[0]) / 2, (h1[1] + h3[1]) / 2, (h1[2] + h3[2]) / 2];
        cam = move(f, C3, S1, faceShot(mid, { az: -0.3, el: 0.1, dist: 3.9, fx: 0.46, fy: 0.3, fov: 42 }), faceShot(mid, { az: -0.15, el: 0.08, dist: 3.5, fx: 0.46, fy: 0.3, fov: 42 }), (x) => 0.4 * x + 0.6 * easeOut(x));
      }
      // the newsboy's paper, in his solved right hand, turned to the camera
      { const camP = new THREE.Vector3(...cam.pos), hj = jointOf(nPose, "handR", cam.pos);
        paperHeld.position.set(hj[0], hj[1] + 0.2, hj[2]); paperHeld.lookAt(camP.x, hj[1] + 0.2, camP.z); paperHeld.rotateZ(-0.12); }
      return { hero, cam, cast, light: K.dir, chars, shadow: "#3A3236", shadowStrength: 0.4, site: { color: "#FFF6E8", ambient: "#F2F4FA" } };
    },
  };
};

