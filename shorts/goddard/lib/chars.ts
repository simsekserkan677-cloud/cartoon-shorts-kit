// Goddard short · THE CAST and the face pieces this short adds on top of the kit's character (the kit itself is untouched):
//  - an overlay layer in the plane of the face: round glasses, a thin moustache, a huge laughing grin with separate teeth,
//    blue tears that squirt sideways and run down the cheeks, sweat drop and blush;
//  - a 1920s fedora (and a newsroom eyeshade) with an ink shell, hung on the kit's head group.
// Everything is a pure function of (pose, style, extras, frame).
import * as THREE from "three";
import { buildCharacter, type Env, type Style3 } from "../../../kit/character/build";
import { paintMat, inkMat, INK } from "../../../kit/character/paint";
import { local, type Face, type Pose3, type V3 } from "../../../kit/character/skeleton";
import { ramp, mix } from "../../../kit/character/motion";

// ---------------------------------------------------------------- cast ----
const SKIN = "#FFFFFF", SHADE: [number, number, number] = [0.9, 0.88, 0.95];
const B = { stripeA: "#fff", stripeB: "#fff", bandana: "#fff", dots: "#fff", skin: SKIN, skinShade: SHADE, hat: null, clothes: [{ t: "plain" as const, color: "#888" }] };
export type Extras = { glasses?: boolean; mustache?: boolean; grey?: boolean; grin?: number; tears?: number; sweat?: number; blush?: number; sparkle?: number; hat?: Fedora | null; seed?: number };
export type Fedora = { t: "fedora"; color: string; band: string; card?: boolean } | { t: "visor"; color: string } | { t: "paper" } | { t: "cap"; color: string };
/** clothes painted by this short on the kit's torso (same UV layout as the kit's clothes texture): coat or vest, shirt V, tie, lapels, buttons, belt, pockets */
export type Outfit = { coat: string; shirt: string; tie?: string; tieStripe?: string; trousers: string; belt?: string; buckle?: string; buttons?: string;
  lapels?: boolean; vest?: string; pocketSq?: string; chain?: boolean; braces?: string; apron?: string; sleeveless?: boolean; collarOnly?: boolean };
export type Member = { style: Style3; extras: Extras; outfit?: Outfit };
/** torso width: a full capsule about as wide as 0.9 of the head (user note 5; reference measured on the screenshot) */
const W_BODY = 1.26;

/** Robert Goddard: charcoal three-piece suit, white shirt, dark red tie, gold watch chain; dark hair, round glasses, thin moustache */
export const goddard = (age = 0): Member => ({
  style: { ...B, width: W_BODY * 0.97, hair: { color: age > 0.5 ? "#A8A7A6" : "#3A2A22", theta: 0.62, vol: 0.01 } },
  extras: { glasses: true, mustache: true, hat: null, grey: age > 0.5 },
  outfit: { coat: "#3A4152", vest: "#4C5466", shirt: "#F6F3EC", tie: "#8E1F2C", tieStripe: "#C9A64A", trousers: "#2C313E", belt: "#1E1A1C", buckle: "#C9A64A", buttons: "#C9A64A", lapels: true, pocketSq: "#F6F3EC", chain: true },
});

const J = (o: Outfit, hat: Fedora, width = 1): Member => ({ style: { ...B, width: W_BODY * width }, extras: { hat }, outfit: o });
/** the newsroom: four reporters (fedoras with a PRESS card) and the editor (green eyeshade, rolled sleeves, braces) */
export const REPORTERS: Member[] = [
  J({ coat: "#7A4B2A", vest: "#9B6A3C", shirt: "#F6F1E4", tie: "#C8352B", trousers: "#4A3424", belt: "#2A1D16", buckle: "#E0B84A", buttons: "#E8D9B0", chain: true }, { t: "fedora", color: "#6B5A48", band: "#2A2120", card: true }),
  J({ coat: "#2F5D8C", shirt: "#EFF3F6", tie: "#E3B13A", tieStripe: "#7A2338", trousers: "#26354A", belt: "#1A1A20", buckle: "#D8D8D8", buttons: "#E8D9B0", lapels: true, pocketSq: "#F4E3A0" }, { t: "fedora", color: "#3E4450", band: "#1C1A20", card: true }, 1.04),
  J({ coat: "#5E6B3A", vest: "#7C8A4E", shirt: "#F8EFDC", tie: "#7A2338", trousers: "#3C4226", belt: "#2A2416", buckle: "#E0B84A", buttons: "#F1E6C8", braces: "#B23A2E" }, { t: "fedora", color: "#9B8466", band: "#4A2E1E", card: true }, 0.96),
  J({ coat: "#8C2F2F", shirt: "#F3EEE2", tie: "#2B4A7A", tieStripe: "#E8D9B0", trousers: "#3A2424", belt: "#1E1616", buckle: "#E0B84A", buttons: "#F1E6C8", lapels: true, pocketSq: "#FFFFFF" }, { t: "fedora", color: "#55473E", band: "#C8A24A", card: true }, 1.02),
];
export const EDITOR: Member = { style: { ...B, width: W_BODY * 1.12, size: 1.05 }, extras: { hat: null },   // no hat and no visor in any scene (PLAN §11h.1, latest)
  outfit: { coat: "#F2EEE4", shirt: "#F2EEE4", tie: "#283C6E", tieStripe: "#B23A2E", trousers: "#4A3E34", belt: "#2A1D16", buckle: "#E0B84A", braces: "#B23A2E", collarOnly: true } };
/** 1920s townspeople (fedoras, coats) */
export const TOWN: Member[] = [
  J({ coat: "#4C5A78", shirt: "#EDE7DA", tie: "#B0352B", trousers: "#2E3446", belt: "#1A1A20", buckle: "#E0B84A", buttons: "#E8D9B0", lapels: true }, { t: "fedora", color: "#2F3440", band: "#8B2E2E" }),
  J({ coat: "#9A6B3C", vest: "#B4844E", shirt: "#F4EBD8", tie: "#2F5C46", trousers: "#4E3826", belt: "#2A1D16", buckle: "#E0B84A", buttons: "#F1E6C8", chain: true }, { t: "fedora", color: "#B79B72", band: "#3B2A20" }, 1.08),
  J({ coat: "#6E2E46", shirt: "#F1ECE4", tie: "#E0B040", trousers: "#3A1E2A", belt: "#1E1418", buckle: "#E0B84A", buttons: "#F1E6C8", lapels: true, pocketSq: "#F1ECE4" }, { t: "fedora", color: "#46392F", band: "#1E1A18" }, 0.95),
  J({ coat: "#36625C", vest: "#4B7D75", shirt: "#F5EFE2", tie: "#C0472E", trousers: "#24403C", belt: "#1A2220", buckle: "#E0B84A", buttons: "#F1E6C8" }, { t: "fedora", color: "#5C6470", band: "#22252B" }),
  J({ coat: "#A3412F", shirt: "#F6F0E2", tie: "#283C6E", trousers: "#4A2A20", belt: "#2A1D16", buckle: "#E0B84A", buttons: "#F1E6C8", lapels: true, braces: "#283C6E" }, { t: "fedora", color: "#7A6650", band: "#2A1F18" }, 1.04),
];
/** 1969 newsroom: shirts and ties, no hats */
export const MODERN: Member[] = [
  { style: { ...B, width: W_BODY, hair: { color: "#4A3426", theta: 0.75 } }, extras: { hat: null }, outfit: { coat: "#DCE6F2", shirt: "#DCE6F2", tie: "#2B3E7A", trousers: "#3A3F4A", belt: "#1A1A20", buckle: "#D8D8D8", collarOnly: true } },
  { style: { ...B, width: W_BODY * 1.06, hair: { color: "#1F1A18", theta: 0.8 } }, extras: { hat: null, glasses: true }, outfit: { coat: "#F3E6C8", shirt: "#F3E6C8", tie: "#9C3A26", tieStripe: "#F3E6C8", trousers: "#5A4A36", belt: "#2A1D16", buckle: "#E0B84A", collarOnly: true } },
  { style: { ...B, width: W_BODY * 0.96, hair: { color: "#B8863E", theta: 0.85 } }, extras: { hat: null }, outfit: { coat: "#6F9C8C", shirt: "#F6F2EA", tie: "#E0B040", trousers: "#2F3B38", belt: "#1A2220", buckle: "#D8D8D8", buttons: "#F1E6C8", lapels: true } },
];

/** 1969: the three astronauts in white suits (no hats; their clear bubble helmets are props carried under the arm) */
const SUIT = { coat: "#F2F2EF", shirt: "#F2F2EF", trousers: "#ECECE8", belt: "#8A9098", buckle: "#C8CCD2", buttons: "#B23A2E", collarOnly: true };
export const ASTRO: Member[] = [
  { style: { ...B, width: W_BODY * 1.02, hair: { color: "#8A6A4A", theta: 0.66 } }, extras: { hat: null }, outfit: { ...SUIT } },
  { style: { ...B, width: W_BODY * 1.04, hair: { color: "#6A6460", theta: 0.6 } }, extras: { hat: null }, outfit: { ...SUIT } },
  { style: { ...B, width: W_BODY * 0.98, hair: { color: "#2E241E", theta: 0.72 } }, extras: { hat: null }, outfit: { ...SUIT } },
];

// ---------------------------------------------------------------- the outfit painter ----
const LEN = 1.28; // the kit's torso texture runs along the spine, 0 (hem) → 1.28 D (inside the head)
export function drawOutfit(o: Outfit): HTMLCanvasElement {
  const W = 1024, H = 640, c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d")!;
  const X = (a: number) => W * (a / (2 * Math.PI) + 0.5), Y = (s: number) => H * (1 - s / LEN), T = 9;
  x.lineJoin = "round"; x.lineCap = "round";
  const ink = (w = T) => { x.strokeStyle = INK; x.lineWidth = w; };
  const poly = (pts: [number, number][], fill: string, stroke = true) => { x.beginPath(); pts.forEach(([a, s], i) => (i ? x.lineTo(X(a), Y(s)) : x.moveTo(X(a), Y(s)))); x.closePath(); x.fillStyle = fill; x.fill(); if (stroke) { ink(); x.stroke(); } };
  const shade = (hex: string, k: number) => { const n = parseInt(hex.slice(1), 16), r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255, f = (v: number) => Math.max(0, Math.min(255, Math.round(v * k))); return `rgb(${f(r)},${f(g)},${f(b)})`; };
  // coat body with a soft weave
  x.fillStyle = o.coat; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(0,0,0,${0.025 + 0.02 * ((i * 37) % 7) / 7})`; x.fillRect((i * 97) % W, (i * 53) % H, 3, 1); }
  // trousers and belt
  x.fillStyle = o.trousers; x.fillRect(0, Y(0.17), W, H - Y(0.17)); ink(); x.beginPath(); x.moveTo(0, Y(0.17)); x.lineTo(W, Y(0.17)); x.stroke();
  if (o.belt) { x.fillStyle = o.belt; x.fillRect(0, Y(0.25), W, Y(0.17) - Y(0.25)); ink(6); x.beginPath(); x.moveTo(0, Y(0.25)); x.lineTo(W, Y(0.25)); x.stroke();
    x.fillStyle = o.buckle ?? "#E0B84A"; x.fillRect(X(-0.11), Y(0.26), X(0.11) - X(-0.11), Y(0.16) - Y(0.26)); ink(6); x.strokeRect(X(-0.11), Y(0.26), X(0.11) - X(-0.11), Y(0.16) - Y(0.26));
    x.fillStyle = o.belt; x.fillRect(X(-0.06), Y(0.235), X(0.06) - X(-0.06), Y(0.185) - Y(0.235)); }
  const top = 1.12, v0 = o.collarOnly ? 0.86 : 0.5;
  // vest under an open coat: the vest fills the front between the lapels
  if (o.vest) poly([[-0.62, top], [-0.5, 0.25], [0.5, 0.25], [0.62, top]], o.vest, false);
  // shirt V (or just a collar opening)
  poly([[-0.34, top + 0.05], [0, v0], [0.34, top + 0.05]], o.shirt);
  // collar points
  poly([[-0.3, top], [-0.05, 0.97], [-0.17, top + 0.04]], shade(o.shirt, 0.93)); poly([[0.3, top], [0.05, 0.97], [0.17, top + 0.04]], shade(o.shirt, 0.93));
  // tie: knot and a long blade with a point
  if (o.tie) {
    poly([[-0.06, 1.02], [0.06, 1.02], [0.045, 0.93], [-0.045, 0.93]], shade(o.tie, 0.85));
    const tip = o.collarOnly ? 0.36 : Math.max(0.32, v0 - 0.05);
    poly([[-0.045, 0.93], [0.045, 0.93], [0.11, tip + 0.08], [0, tip], [-0.11, tip + 0.08]], o.tie);
    if (o.tieStripe) { x.save(); x.beginPath(); [[-0.045, 0.93], [0.045, 0.93], [0.11, tip + 0.08], [0, tip], [-0.11, tip + 0.08]].forEach(([a, s], i) => (i ? x.lineTo(X(a), Y(s)) : x.moveTo(X(a), Y(s)))); x.clip();
      x.strokeStyle = o.tieStripe; x.lineWidth = 7; for (let s = tip - 0.1; s < 1.0; s += 0.09) { x.beginPath(); x.moveTo(X(-0.2), Y(s)); x.lineTo(X(0.2), Y(s + 0.12)); x.stroke(); } x.restore();
      x.beginPath(); [[-0.045, 0.93], [0.045, 0.93], [0.11, tip + 0.08], [0, tip], [-0.11, tip + 0.08]].forEach(([a, s], i) => (i ? x.lineTo(X(a), Y(s)) : x.moveTo(X(a), Y(s)))); x.closePath(); ink(); x.stroke(); }
  }
  // the vest's own V and buttons (inside the coat), or the coat's buttons
  if (o.vest) { ink(); x.beginPath(); x.moveTo(X(-0.36), Y(top)); x.lineTo(X(-0.12), Y(0.5)); x.lineTo(X(0), Y(0.3)); x.lineTo(X(0.12), Y(0.5)); x.lineTo(X(0.36), Y(top)); x.stroke(); }
  if (o.buttons) { const col = o.buttons, pts: [number, number][] = o.vest ? [[0, 0.46], [0, 0.38]] : o.lapels ? [[0.13, 0.46], [0.13, 0.34]] : [[0, 0.44], [0, 0.34]];
    for (const [a, s] of pts) { x.fillStyle = col; x.beginPath(); x.arc(X(a), Y(s), 9, 0, Math.PI * 2); x.fill(); ink(4); x.stroke(); } }
  // lapels of an open coat
  if (o.lapels) for (const sg of [-1, 1]) {
    poly([[sg * 0.34, top + 0.04], [sg * 0.6, top - 0.02], [sg * 0.52, 0.88], [sg * 0.56, 0.84], [sg * 0.16, 0.44], [sg * 0.08, 0.5]], shade(o.coat, 0.82));
    ink(5); x.beginPath(); x.moveTo(X(sg * 0.16), Y(0.44)); x.lineTo(X(sg * 0.16), Y(0.25)); x.stroke();
  }
  // braces
  if (o.braces) for (const sg of [-1, 1]) { x.fillStyle = o.braces; x.fillRect(X(sg * 0.32) - 12, Y(top), 24, Y(0.25) - Y(top)); ink(5); x.strokeRect(X(sg * 0.32) - 12, Y(top), 24, Y(0.25) - Y(top));
    x.fillStyle = "#E0B84A"; x.beginPath(); x.arc(X(sg * 0.32), Y(0.32), 8, 0, Math.PI * 2); x.fill(); ink(3); x.stroke(); }
  // pockets: welts at the hips, a breast pocket with a pocket square
  if (!o.collarOnly) for (const sg of [-1, 1]) { ink(6); x.beginPath(); x.moveTo(X(sg * 0.55), Y(0.4)); x.lineTo(X(sg * 0.85), Y(0.41)); x.stroke(); }
  if (o.pocketSq) { const a = 0.58; poly([[a - 0.1, 0.84], [a - 0.05, 0.92], [a, 0.86], [a + 0.05, 0.93], [a + 0.1, 0.84]], o.pocketSq); ink(6); x.beginPath(); x.moveTo(X(a - 0.13), Y(0.84)); x.lineTo(X(a + 0.13), Y(0.835)); x.stroke(); }
  if (o.collarOnly) { ink(6); x.beginPath(); x.moveTo(X(0), Y(0.86)); x.lineTo(X(0), Y(0.25)); x.stroke(); for (const s of [0.74, 0.6, 0.46, 0.32]) { x.fillStyle = "#F8F6F0"; x.beginPath(); x.arc(X(0.03), Y(s), 7, 0, Math.PI * 2); x.fill(); ink(3); x.stroke(); }
    for (const sg of [-1, 1]) { ink(6); x.beginPath(); x.moveTo(X(sg * 0.5), Y(0.82)); x.lineTo(X(sg * 0.72), Y(0.82)); x.lineTo(X(sg * 0.72), Y(0.66)); x.lineTo(X(sg * 0.5), Y(0.66)); x.closePath(); x.stroke(); } }
  // gold watch chain across the vest
  if (o.chain) { x.strokeStyle = "#E7C35A"; x.lineWidth = 5; x.setLineDash([7, 5]); x.beginPath(); x.moveTo(X(-0.32), Y(0.5)); x.quadraticCurveTo(X(-0.1), Y(0.36), X(0.0), Y(0.46)); x.stroke(); x.setLineDash([]); }
  // apron
  if (o.apron) { poly([[-0.75, 0.95], [0.75, 0.95], [0.8, 0.02], [-0.8, 0.02]], o.apron); poly([[-0.25, 0.6], [0.25, 0.6], [0.25, 0.4], [-0.25, 0.4]], shade(o.apron, 0.85)); }
  // a few fold strokes on the sides
  ink(5); for (const [a, s] of [[-0.95, 0.7], [0.95, 0.62], [-1.1, 0.45], [1.05, 0.9]] as const) { x.beginPath(); x.moveTo(X(a), Y(s)); x.quadraticCurveTo(X(a + 0.06), Y(s - 0.05), X(a + 0.02), Y(s - 0.12)); x.stroke(); }
  return c;
}
const outfitCache = new Map<string, THREE.ShaderMaterial>();
const outfitMat = (o: Outfit, light: V3) => { const k = JSON.stringify([o, light]); let m = outfitCache.get(k);
  if (!m) { const t = new THREE.CanvasTexture(drawOutfit(o)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; m = paintMat({ map: t, shade: [0.66, 0.58, 0.78], bright: 0.06, rim: 0.14, paint: 0.5, light }); outfitCache.set(k, m); } return m; };

// ---------------------------------------------------------------- faces ----
export const F = {
  serious: { eyes: "moon", lid: 0.62, mouth: "line", mouthScale: 0.8, brows: { ang: -0.2, height: -0.01 } } as Face,
  /** Goddard: serious but determined — eyes open and steady, brows low and level (not sleepy) */
  // (PLAN §11f.2) Goddard is serious but determined, NEVER angry: his brows stay level or raised, never pulled down in a frown
  godSerious: { eyes: "moon", lid: 0.9, mouth: "line", mouthScale: 0.7, brows: { ang: 0.0, height: 0.012 } } as Face,
  godDetermined: { eyes: "moon", lid: 0.9, mouth: "smirk", mouthScale: 0.85, mouthTilt: -0.04, brows: { ang: -0.04, height: 0.012 } } as Face,
  /** Goddard excited ("his crazy idea?", "…to the Moon."): brows raised high, eyes wide and bright (sparkle extra), a slight smile */
  godExcited: { eyes: "O", mouth: "smile", mouthScale: 1.15, brows: { ang: -0.02, height: 0.085 } } as Face,
  godEager: { eyes: "O", mouth: "smile", mouthScale: 1.1, brows: { ang: -0.03, height: 0.07 } } as Face,
  determined: { eyes: "moon", lid: 0.5, mouth: "smirk", mouthScale: 1.1, mouthTilt: -0.05, brows: { ang: -0.28, height: -0.02 } } as Face,
  calm: { eyes: "moon", lid: 0.8, mouth: "smile", mouthScale: 0.7, brows: { ang: 0.05, height: 0.01 } } as Face,
  /** laughing: ^ ^ eyes, raised brows; the mouth is the overlay grin (the kit mouth is hidden) */
  laugh: { eyes: "arc", mouth: "line", mouthScale: 0.001, brows: { ang: 0.22, height: 0.06 } } as Face,
  smug: { eyes: "moon", lid: 0.42, mouth: "teeth", mouthTilt: -0.1, brows: { ang: -0.12, height: 0.02 } } as Face,
  ashamed: { eyes: "line", mouth: "wavy", mouthScale: 0.6, brows: { ang: 0.3, height: 0.0 }, eyesY: 0.035 } as Face,
  shocked: { eyes: "O", mouth: "o", mouthOpen: 0.8, brows: { ang: 0.25, height: 0.07 } } as Face,
  reading: { eyes: "moon", lid: 0.55, mouth: "line", mouthScale: 0.7, brows: { ang: 0.08, height: 0.01 }, eyesY: 0.03 } as Face,
};

// ---------------------------------------------------------------- poses ----
/** standing at rest: weight on one leg, the free foot on its toe (same construction as the kit example) */
export type Stance = { at: [number, number]; turn: number; weight?: 1 | -1; open?: number; lean?: [number, number]; bend?: [number, number]; head?: Pose3["head"];
  handR: V3; handL: V3; handRAt?: V3; handLAt?: V3; elbowR?: V3; elbowL?: V3; face: Face; hipY?: number; floor?: number };
const FOOT = 0.22, FREE_TOE = 0.45, FREE_TOE_LIFT = FOOT * Math.sin(FREE_TOE);
const dl = (turn: number, right: number, up: number, front: number): V3 => local([0, 0, 0], turn, right, up, front);
export function stance(o: Stance): Pose3 {
  const g = o.turn, w = o.weight ?? 1, y0 = o.floor ?? 0, c = local([o.at[0], y0 + (o.hipY ?? 1.21), o.at[1]], g, 0.1 * w, 0, 0), floor: V3 = [o.at[0], y0 + 0.034, o.at[1]];
  const support = { p: local(floor, g, 0.3 * w, 0, 0), heading: g - 0.6 * w }, free = { p: local(floor, g, -(0.36 + (o.open ?? 0)) * w, FREE_TOE_LIFT, 0.22), heading: g + 0.55 * w, toe: FREE_TOE };
  const kneeA = dl(g, 0.9 * w, 0, 0.45), kneeB = dl(g, -0.25 * w, 0, 1);
  return { hips: c, turn: g, lean: o.lean, bend: o.bend, head: o.head, footR: w > 0 ? support : free, footL: w > 0 ? free : support, kneePoleR: w > 0 ? kneeA : kneeB, kneePoleL: w > 0 ? kneeB : kneeA,
    handR: o.handRAt ?? local(c, g, ...o.handR), handL: o.handLAt ?? local(c, g, ...o.handL), elbowPoleR: o.elbowR ?? dl(g, 1, -0.3, -0.4), elbowPoleL: o.elbowL ?? dl(g, -1, -0.3, -0.4), face: o.face };
}
/** seated on a chair of seat height `seat` (D): bottom on the seat, knees forward, feet flat on the floor */
export function seated(o: { at: [number, number]; turn: number; seat: number; lean?: [number, number]; head?: Pose3["head"]; handR: V3; handL: V3; elbowR?: V3; elbowL?: V3; face: Face; floor?: number; spread?: number }): Pose3 {
  const g = o.turn, y0 = o.floor ?? 0, hips = local([o.at[0], y0 + o.seat + 0.04, o.at[1]], g, 0, 0, 0), sp = o.spread ?? 0.22;
  const fR = local([o.at[0], y0 + 0.034, o.at[1]], g, sp, 0, 0.72), fL = local([o.at[0], y0 + 0.034, o.at[1]], g, -sp, 0, 0.66);
  return { hips, turn: g, lean: o.lean, head: o.head, footR: { p: fR, heading: g - 0.25 }, footL: { p: fL, heading: g + 0.25 }, kneePoleR: dl(g, 0.15, 1, 1), kneePoleL: dl(g, -0.15, 1, 1),
    handR: o.handR, handL: o.handL, elbowPoleR: o.elbowR ?? dl(g, 1, -0.3, -0.4), elbowPoleL: o.elbowL ?? dl(g, -1, -0.3, -0.4), face: o.face };
}

/** belly laugh layered on a pose: the body rocks (3 poses of ~6 f, sheet: acting §4), the head tips back or sideways, the torso folds forward */
export function laughing(p: Pose3, f: number, o: { phase?: number; amp?: number; back?: number; side?: number; fold?: number } = {}): Pose3 {
  const a = o.amp ?? 1, t = f + (o.phase ?? 0), hop = Math.abs(Math.sin((t * Math.PI) / 6.5)), sway = Math.sin((t * Math.PI) / 13);
  const lean = p.lean ?? [0, 0], fold = (o.fold ?? 0.18) * a;
  const fx = Math.sin(p.turn) * fold, fz = Math.cos(p.turn) * fold;
  return { ...p, hips: [p.hips[0], p.hips[1] - 0.025 * hop * a, p.hips[2]], lean: [lean[0] + fx + 0.05 * sway * a * Math.cos(p.turn), lean[1] + fz - 0.05 * sway * a * Math.sin(p.turn)],
    head: { ...(p.head ?? {}), tilt: (p.head?.tilt ?? 0) + ((o.side ?? 0.18) * sway + 0.04 * hop) * a, dy: (p.head?.dy ?? 0) + (0.05 * (o.back ?? 1) * hop - 0.02) * a, dx: (p.head?.dx ?? 0) } };
}

// ---------------------------------------------------------------- hats ----
type P2 = [number, number];
const lathe = (profile: P2[], seg: number, mod?: (r: number, y: number, phi: number) => P2) => {
  const pos: number[] = [], uv: number[] = [], idx: number[] = [], n = profile.length, W = seg + 1;
  for (let i = 0; i < n; i++) for (let j = 0; j <= seg; j++) {
    const phi = (j / seg) * Math.PI * 2 - Math.PI; let [r, y] = profile[i]; if (mod) [r, y] = mod(r, y, phi);
    pos.push(r * Math.sin(phi), y, r * Math.cos(phi)); uv.push(j / seg, 1 - i / (n - 1));
  }
  for (let i = 0; i < n - 1; i++) for (let j = 0; j < seg; j++) { const a = i * W + j, b = a + W, c = a + 1, d = b + 1; idx.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
};
const inflate = (p: P2[], T: number): P2[] => p.map((q, i) => { const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)]; let tx = b[0] - a[0], ty = b[1] - a[1]; const l = Math.hypot(tx, ty) || 1; tx /= l; ty /= l; return [Math.max(0, q[0] - ty * T), q[1] + tx * T] as P2; });
/** fedora: tapered crown with a centre crease and two front pinches, band, brim turned down at the front and up at the back */
const FED: P2[] = [[0, 0.36], [0.12, 0.38], [0.25, 0.4], [0.33, 0.37], [0.37, 0.24], [0.4, 0.08], [0.42, 0.02], [0.47, 0.0], [0.6, -0.01], [0.7, 0.0], [0.74, 0.02], [0.72, -0.005], [0.6, -0.03], [0.42, -0.02], [0, -0.02]];
const modFed = (r: number, y: number, phi: number): P2 => {
  const crown = r < 0.41, front = Math.cos(phi);
  if (crown) { const crease = y > 0.3 ? -0.09 * Math.exp(-((r / 0.17) ** 2)) * (1 - 0.6 * Math.abs(Math.sin(phi))) : 0, pinch = y > 0.18 ? -0.05 * Math.max(0, front) ** 6 * Math.sin(2 * phi) ** 2 : 0;
    return [r * (1 - 0.06 * Math.max(0, front) * (y / 0.4)) + pinch, y + crease - 0.03 * front * (y / 0.4)]; }
  const b = (r - 0.41) / 0.33; return [r * (1 + 0.04 * front), y - 0.09 * b * b * front + 0.05 * b * b * Math.max(0, -front)];
};
const hatCache = new Map<string, THREE.Object3D>();
export function makeFedora(o: Fedora, light: V3): THREE.Object3D {
  const k = JSON.stringify([o, light]); const hit = hatCache.get(k); if (hit) return hit.clone();
  const g = new THREE.Group(), inner = inkMat(INK, THREE.BackSide), mat = (c: string, sh: [number, number, number] = [0.7, 0.6, 0.66]) => paintMat({ color: c, shade: sh, bright: 0.05, rim: 0.12, sheen: 0.45, paint: 1, light, side: THREE.DoubleSide });
  if (o.t === "fedora") {
    g.add(new THREE.Mesh(lathe(FED, 72, modFed), mat(o.color)), new THREE.Mesh(lathe(inflate(FED, 0.04), 72, modFed), inner));
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.405, 0.418, 0.085, 56, 1, true), mat(o.band, [0.6, 0.55, 0.7])); band.position.y = 0.065; g.add(band);
    for (const yy of [0.024, 0.107]) { const a = new THREE.Mesh(new THREE.TorusGeometry(yy < 0.05 ? 0.418 : 0.405, 0.01, 6, 56).rotateX(Math.PI / 2), inkMat(INK)); a.position.y = yy; g.add(a); }
    if (o.card) { // white PRESS card tucked in the band, on the side
      const c = document.createElement("canvas"); c.width = 128; c.height = 80; const x = c.getContext("2d")!;
      x.fillStyle = "#FBF7EC"; x.fillRect(0, 0, 128, 80); x.strokeStyle = INK; x.lineWidth = 6; x.strokeRect(3, 3, 122, 74); x.fillStyle = "#1A1416"; x.font = "bold 34px Oswald, Arial"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("PRESS", 64, 42);
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.125), new THREE.MeshBasicMaterial({ map: t, toneMapped: false, side: THREE.DoubleSide }));
      m.position.set(0.25, 0.12, 0.345); m.rotation.set(-0.05, 0.62, 0.12); g.add(m);
    }
    g.scale.setScalar(0.8); g.position.y = 0.38; g.rotation.x = -0.1;   // smaller and higher: the brim stays above the brows (PLAN §11c.5)
  } else if (o.t === "paper") { // the pressman's folded newspaper box hat
    const c = document.createElement("canvas"); c.width = 256; c.height = 128; const x = c.getContext("2d")!; x.fillStyle = "#EEE7D6"; x.fillRect(0, 0, 256, 128);
    x.fillStyle = "rgba(40,36,34,0.55)"; for (let yy = 10; yy < 128; yy += 9) for (let xx = 6; xx < 250; xx += 34) x.fillRect(xx, yy, 24 + ((xx * 7 + yy) % 9), 3);
    x.fillStyle = "#1B1716"; x.font = "bold 30px Playfair, serif"; x.fillText("TIMES", 70, 52);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const pm = paintMat({ map: t, shade: [0.78, 0.74, 0.86], bright: 0.05, rim: 0.1, paint: 0.3, light, side: THREE.DoubleSide });
    const geo = new THREE.BoxGeometry(0.86, 0.26, 0.62); g.add(new THREE.Mesh(geo, pm));
    const sh = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.3, 0.66), inkMat(INK, THREE.BackSide)); g.add(sh);
    const fold = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.05, 0.64), paintMat({ color: "#E2DAC6", shade: [0.8, 0.76, 0.86], bright: 0.04, rim: 0.08, paint: 0.3, light })); fold.position.y = -0.1; g.add(fold);
    g.position.y = 0.4; g.rotation.x = -0.12;
  } else if (o.t === "cap") { // 1920s flat cap: a low soft crown pulled forward, a short stiff peak, a button on top
    const ink = inkMat(INK, THREE.BackSide), cm = mat(o.color, [0.66, 0.58, 0.7]);
    const crownGeo = new THREE.SphereGeometry(0.5, 48, 16, 0, Math.PI * 2, 0, Math.PI / 2);
    const crown = new THREE.Mesh(crownGeo, cm); crown.scale.set(1.04, 0.42, 1.12); crown.position.set(0, 0.0, 0.05); g.add(crown);
    const cIn = new THREE.Mesh(crownGeo, ink); cIn.scale.set(1.04 * 1.06, 0.42 * 1.16, 1.12 * 1.06); cIn.position.copy(crown.position); g.add(cIn);
    const peakGeo = new THREE.CylinderGeometry(0.34, 0.34, 0.035, 40, 1, false, -Math.PI / 2, Math.PI);
    const peak = new THREE.Mesh(peakGeo, mat(o.color, [0.55, 0.5, 0.62])); peak.scale.set(1.25, 1, 0.75); peak.position.set(0, 0.02, 0.5); peak.rotation.x = 0.22; g.add(peak);
    const pIn = new THREE.Mesh(peakGeo, ink); pIn.scale.set(1.25 * 1.05, 1.9, 0.75 * 1.08); pIn.position.copy(peak.position); pIn.rotation.copy(peak.rotation); g.add(pIn);
    const seam = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.012, 6, 56, Math.PI).rotateX(Math.PI / 2), inkMat(INK)); seam.scale.set(1.04, 1, 1.12); seam.position.set(0, 0.012, 0.05); g.add(seam);
    const btn = new THREE.Mesh(new THREE.SphereGeometry(0.045, 16, 8), mat(o.color)); btn.position.set(0, 0.2, 0.08); g.add(btn);
    g.position.y = 0.37; g.rotation.x = 0.1;
  } else { // newsroom eyeshade: a translucent green visor on a band
    const vis = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.75, 0.2, 48, 1, true, -1.1, 2.2), mat(o.color, [0.62, 0.58, 0.7]));   // opaque (PLAN §11c.7)
    vis.position.set(0, 0.02, 0.05); vis.rotation.x = 0.28; g.add(vis);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.47, 0.022, 6, 64).rotateX(Math.PI / 2), mat("#123F24")); rim.position.y = 0.1; g.add(rim);
    const edge = new THREE.Mesh(new THREE.CylinderGeometry(0.505, 0.755, 0.205, 48, 1, true, -1.1, 2.2), inkMat(INK, THREE.BackSide)); edge.position.copy(vis.position); edge.rotation.copy(vis.rotation); g.add(edge);
    g.position.y = 0.4; g.rotation.x = -0.14;   // the visor sits on the forehead, its edge above the brows
  }
  // hats draw AFTER the face layer (a see-through plane the kit puts in front of the head, renderOrder 5): otherwise the white face
  // disc prints over brims, caps and visors and they look whitish or ghostly (PLAN §11c.11). Fully opaque all the same (alpha 1).
  g.traverse((m) => { const mm = m as THREE.Mesh; if (!mm.isMesh) return; const mt = mm.material as THREE.Material; mt.transparent = true; mt.opacity = 1; mt.depthWrite = true; mt.depthTest = true; mm.renderOrder = 7; });
  hatCache.set(k, g); return g.clone();
}

// ---------------------------------------------------------------- the face overlay ----
const OV = 2.4;           // D covered by the overlay plane (tears fly outside the head)
const PX = 900;           // canvas size
const TEAR = "#7CCBFF", TEAR_D = "#2C74C9";
function drop(x: CanvasRenderingContext2D, px: number, py: number, r: number, ang: number, a = 1) {
  x.save(); x.globalAlpha = a; x.translate(px, py); x.rotate(ang);
  x.beginPath(); x.moveTo(0, -r * 2.1); x.bezierCurveTo(r * 0.55, -r * 1.1, r, -r * 0.2, r, r * 0.25); x.arc(0, r * 0.25, r, 0, Math.PI); x.bezierCurveTo(-r, -r * 0.2, -r * 0.55, -r * 1.1, 0, -r * 2.1); x.closePath();
  x.fillStyle = TEAR; x.fill(); x.lineWidth = r * 0.28; x.strokeStyle = TEAR_D; x.stroke();
  x.fillStyle = "rgba(255,255,255,0.9)"; x.beginPath(); x.ellipse(-r * 0.35, -r * 0.1, r * 0.22, r * 0.34, -0.3, 0, Math.PI * 2); x.fill();
  x.restore();
}
/** draws the overlay in face coordinates (D, origin = head centre, y down), same frame as the kit's face canvas */
export function drawOverlay(ex: Extras, face: Face, dx: number, dy: number, comp: number, f: number, seed = 0): HTMLCanvasElement | null {
  const need = ex.hat?.t === "visor" || ex.glasses || ex.mustache || (ex.grin ?? 0) > 0 || (ex.tears ?? 0) > 0 || (ex.sweat ?? 0) > 0 || (ex.blush ?? 0) > 0 || (ex.sparkle ?? 0) > 0;
  if (!need) return null;
  const c = document.createElement("canvas"); c.width = c.height = PX; const x = c.getContext("2d")!, k = PX / OV;
  x.translate(PX / 2, PX / 2); x.scale(k, k); x.lineCap = "round"; x.lineJoin = "round";
  const ey = (face.eyesY ?? 0) + dy, sep = 0.285 * comp, blink = face.blink ?? 0;
  const inHead = (fn: () => void) => { x.save(); x.beginPath(); x.ellipse(0, 0, 0.488, 0.488 * 0.93, 0, 0, Math.PI * 2); x.clip(); fn(); x.restore(); };
  // --- the editor's eyeshade (PLAN §11h.1): a FLAT piece painted on the face card, so it moves with the card and can never slide,
  // be cut off or look giant. A thin dark band across the upper head and a half-moon brim hanging down-forward from it, no wider than
  // the head; the brim's lower edge stops just above the brows of the CURRENT face, so brows, eyes, tears and mouth stay clear ---
  if (ex.hat?.t === "visor") { const col = ex.hat.color, br = face.brows ?? { ang: 0, height: 0.03 };
    const browTop = ey - 0.118 - br.height - 0.085 * Math.abs(Math.sin(br.ang)) - 0.018, low = browTop - 0.022;   // brim edge just above the brows
    const cx = dx * 0.85, bandC = -0.385, bandE = -0.29, hw = 0.47 * (0.8 + 0.2 * comp);
    x.save(); x.beginPath(); x.ellipse(0, 0, 0.488 * 1.01, 0.488 * 0.93 * 1.01, 0, 0, Math.PI * 2); x.clip();   // never wider than the head
    const band = () => { x.beginPath(); x.moveTo(cx - hw - 0.05, bandE + 0.03); x.quadraticCurveTo(cx, bandC - 0.05, cx + hw + 0.05, bandE + 0.03); };
    const brim = () => { x.beginPath(); x.moveTo(cx - hw, bandE + 0.035); x.quadraticCurveTo(cx, bandC - 0.035, cx + hw, bandE + 0.035);
      x.bezierCurveTo(cx + hw * 0.8, low + 0.01, cx + hw * 0.35, low, cx, low); x.bezierCurveTo(cx - hw * 0.35, low, cx - hw * 0.8, low + 0.01, cx - hw, bandE + 0.035); x.closePath(); };
    brim(); x.lineWidth = 0.034; x.strokeStyle = "#120A0C"; x.stroke(); x.fillStyle = col; x.fill();
    x.save(); brim(); x.clip(); // soft shine on the upper brim, a darker underside towards the edge
    const gr = x.createLinearGradient(0, bandC, 0, low); gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(1, "rgba(0,20,8,0.28)"); x.fillStyle = gr; x.fillRect(cx - 0.6, bandC - 0.1, 1.2, low - bandC + 0.2);
    x.globalAlpha = 0.55; x.strokeStyle = "#9FE0AE"; x.lineWidth = 0.022; x.beginPath(); x.moveTo(cx - hw * 0.62, bandE + 0.035); x.quadraticCurveTo(cx - hw * 0.1, (bandC + low) / 2 - 0.02, cx + hw * 0.35, bandE + 0.0); x.stroke(); x.restore();
    band(); x.lineWidth = 0.075; x.strokeStyle = "#120A0C"; x.stroke(); band(); x.lineWidth = 0.04; x.strokeStyle = "#0C2A18"; x.stroke();
    x.restore(); }
  // --- blush (ashamed) ---
  if ((ex.blush ?? 0) > 0) inHead(() => { for (const s of [-1, 1]) { x.save(); x.globalAlpha = 0.55 * ex.blush!; x.fillStyle = "#FF8FA3"; x.beginPath(); x.ellipse(dx + s * (sep / 2 + 0.06), ey + 0.1, 0.075 * comp, 0.035, 0, 0, Math.PI * 2); x.fill();
    x.globalAlpha = 0.8 * ex.blush!; x.strokeStyle = "#E0506A"; x.lineWidth = 0.008; for (let i = -1; i <= 1; i++) { x.beginPath(); x.moveTo(dx + s * (sep / 2 + 0.06) + i * 0.03 - 0.012, ey + 0.115); x.lineTo(dx + s * (sep / 2 + 0.06) + i * 0.03 + 0.008, ey + 0.085); x.stroke(); } x.restore(); } });
  // --- the big laughing grin (mouth wide open, upper teeth one by one, tongue) ---
  const g = ex.grin ?? 0;
  if (g > 0) inHead(() => {
    const w = 0.38 * comp * (0.75 + 0.25 * g), d = 0.2 * g + 0.04, mx = 1.43 * dx, my = 0.13 + dy * 1.1;
    x.save(); x.translate(mx, my);
    const shape = () => { x.beginPath(); x.moveTo(-w / 2, -0.035); x.quadraticCurveTo(0, 0.01, w / 2, -0.035); x.bezierCurveTo(w * 0.42, d * 0.75, w * 0.2, d * 1.05, 0, d * 1.05); x.bezierCurveTo(-w * 0.2, d * 1.05, -w * 0.42, d * 0.75, -w / 2, -0.035); x.closePath(); };
    shape(); x.fillStyle = "#4E1620"; x.fill();
    x.save(); shape(); x.clip();
    x.fillStyle = "#E37C86"; x.beginPath(); x.ellipse(0, d * 1.02, w * 0.3, d * 0.42, 0, 0, Math.PI * 2); x.fill();
    const th = 0.055 + 0.01 * g; x.fillStyle = "#FFFFFF"; x.beginPath(); x.moveTo(-w / 2, -0.06); x.lineTo(w / 2, -0.06); x.lineTo(w / 2, -0.035 + th * 0.6); x.quadraticCurveTo(0, 0.01 + th, -w / 2, -0.035 + th * 0.6); x.closePath(); x.fill();
    x.strokeStyle = "#3A1A22"; x.lineWidth = 0.009; const n = 8;
    for (let i = 1; i < n; i++) { const tx = -w / 2 + (w * i) / n, ty = 0.0 + th * (1 - Math.pow((2 * i) / n - 1, 2)) * 0.9; x.beginPath(); x.moveTo(tx, -0.04); x.lineTo(tx, ty); x.stroke(); }
    x.beginPath(); x.moveTo(-w / 2, -0.035 + th * 0.6); x.quadraticCurveTo(0, 0.01 + th, w / 2, -0.035 + th * 0.6); x.stroke();
    x.restore();
    x.strokeStyle = "#2B1820"; x.lineWidth = 0.024; shape(); x.stroke();
    // cheek creases at the corners
    x.lineWidth = 0.014; for (const s of [-1, 1]) { x.beginPath(); x.moveTo(s * (w / 2 + 0.005), -0.065); x.quadraticCurveTo(s * (w / 2 + 0.035), -0.03, s * (w / 2 + 0.01), 0.0); x.stroke(); }
    x.restore();
  });
  // --- thin moustache (works as the nose) ---
  // Goddard's moustache (PLAN §11d.1): a short, neat 1920s moustache between the glasses and the mouth: dark brown fill,
  // a thick black outline so it reads in far shots, a soft highlight; the same in every scene
  if (ex.mustache) inHead(() => { x.save(); x.translate(1.43 * dx, 0.142 + dy * 1.1); x.scale(comp, 1);
    const shape = () => { x.beginPath(); x.moveTo(0, -0.022);
      x.bezierCurveTo(0.03, -0.036, 0.075, -0.034, 0.112, -0.008); x.bezierCurveTo(0.12, 0.004, 0.11, 0.016, 0.092, 0.017);
      x.bezierCurveTo(0.06, 0.014, 0.03, 0.006, 0, 0.012);
      x.bezierCurveTo(-0.03, 0.006, -0.06, 0.014, -0.092, 0.017); x.bezierCurveTo(-0.11, 0.016, -0.12, 0.004, -0.112, -0.008);
      x.bezierCurveTo(-0.075, -0.034, -0.03, -0.036, 0, -0.022); x.closePath(); };
    shape(); x.lineWidth = 0.024; x.strokeStyle = "#120A0C"; x.stroke(); x.fillStyle = ex.grey ? "#B2B0AC" : "#3B2418"; x.fill();
    x.globalAlpha = 0.35; x.strokeStyle = ex.grey ? "#EEECE8" : "#8A6248"; x.lineWidth = 0.007; x.beginPath(); x.moveTo(-0.075, -0.018); x.quadraticCurveTo(-0.035, -0.026, -0.01, -0.016); x.moveTo(0.075, -0.018); x.quadraticCurveTo(0.035, -0.026, 0.01, -0.016); x.stroke();
    x.restore(); });
  // --- bright eyes (excited): a white catch-light and a small second glint on each eye, under the glasses ---
  if ((ex.sparkle ?? 0) > 0 && blink < 0.5) inHead(() => { for (const s of [-1, 1]) { const cx = dx + (s * sep) / 2; x.save(); x.translate(cx, ey); x.scale(comp, 1); x.globalAlpha = ex.sparkle!;
    // on the kit's wide-open "O" eye the pupil sits low (centre y +0.018): a big catch-light on it and a small second one
    x.fillStyle = "#FFFFFF"; x.beginPath(); x.arc(-0.012, 0.004, 0.0135, 0, Math.PI * 2); x.fill(); x.beginPath(); x.arc(0.012, 0.034, 0.0065, 0, Math.PI * 2); x.fill(); x.restore(); } });
  // --- excited: a clear smile line just under the moustache (the kit mouth sits behind the moustache) ---
  if ((ex.sparkle ?? 0) > 0 && ex.mustache) inHead(() => { x.save(); x.translate(1.43 * dx, 0.142 + dy * 1.1); x.scale(comp, 1); x.strokeStyle = "#2B1820"; x.lineWidth = 0.018;
    x.beginPath(); x.moveTo(-0.068, 0.04); x.quadraticCurveTo(0, 0.088, 0.068, 0.04); x.stroke(); x.lineWidth = 0.012; for (const s of [-1, 1]) { x.beginPath(); x.moveTo(s * 0.062, 0.03); x.lineTo(s * 0.076, 0.05); x.stroke(); } x.restore(); });
  // --- round glasses: thin dark wire rims, faint lens tint and a glint, temples to the edge of the head ---
  if (ex.glasses) {
    const r = 0.098;
    inHead(() => { for (const s of [-1, 1]) { const cx = dx + (s * sep) / 2; x.save(); x.translate(cx, ey); x.scale(comp, 1);
      x.fillStyle = "rgba(190,225,255,0.22)"; x.beginPath(); x.arc(0, 0, r, 0, Math.PI * 2); x.fill();
      x.strokeStyle = "rgba(255,255,255,0.85)"; x.lineWidth = 0.012; x.beginPath(); x.arc(0, 0, r * 0.7, -2.5, -1.7); x.stroke(); x.restore(); } });
    x.strokeStyle = "#2B1820"; x.lineWidth = 0.02;
    inHead(() => {
      for (const s of [-1, 1]) { const cx = dx + (s * sep) / 2; x.save(); x.translate(cx, ey); x.scale(comp, 1); x.beginPath(); x.arc(0, 0, r, 0, Math.PI * 2); x.stroke(); x.restore();
        x.beginPath(); x.moveTo(cx + s * r * comp, ey - 0.02); x.lineTo(s * 0.49, ey - 0.045); x.stroke(); }
      x.beginPath(); x.moveTo(dx - sep / 2 + r * comp, ey - 0.01); x.quadraticCurveTo(dx, ey - 0.05, dx + sep / 2 - r * comp, ey - 0.01); x.stroke();
    });
    void blink;
  }
  // --- tears: two jets squirting sideways from the outer corners in arcs, plus drops running down the cheeks ---
  const T = ex.tears ?? 0;
  if (T > 0) {
    for (const s of [-1, 1]) {
      const cx = dx + s * (sep / 2 + 0.085 * comp), cy = ey - 0.005;
      const N = 5;
      for (let i = 0; i < N; i++) {
        const u = (((f + seed * 3.7 + s * 2.1) / 15 + i / N) % 1 + 1) % 1, vx = 0.95 + 0.25 * Math.sin(i * 2.3 + seed), vy = 0.55 + 0.2 * Math.cos(i * 1.7);
        const px = cx + s * vx * u * 0.55 * T, py = cy - vy * u * 0.42 + 1.1 * u * u * 0.42;
        const ang = Math.atan2(-vy + 2.2 * u, s * vx) + Math.PI / 2;
        drop(x, px, py, (0.024 + 0.012 * (1 - u)) * (0.6 + 0.4 * T), ang, Math.min(1, (1 - u) * 3) * Math.min(1, u * 8));
      }
      // streaming tear down the cheek
      x.save(); x.globalAlpha = 0.95; x.fillStyle = TEAR; x.strokeStyle = TEAR_D; x.lineWidth = 0.008;
      inHead(() => { x.beginPath(); x.moveTo(cx - s * 0.02, cy + 0.03); x.quadraticCurveTo(cx + s * 0.01, cy + 0.14 * T, cx - s * 0.005, cy + 0.2 * T); x.quadraticCurveTo(cx - s * 0.045, cy + 0.13 * T, cx - s * 0.05, cy + 0.03); x.closePath(); x.fill(); x.stroke(); });
      x.restore();
      const v = ((f + seed * 5 + (s > 0 ? 7 : 0)) / 18) % 1;
      drop(x, cx - s * 0.02, cy + 0.06 + 0.3 * v, 0.022, 0, Math.min(1, (1 - v) * 3));
    }
  }
  // --- sweat drop on the temple ---
  if ((ex.sweat ?? 0) > 0) { const s = ex.sweat!; drop(x, dx + 0.33 * comp, -0.2 + 0.08 * ((f % 40) / 40) * s, 0.04, 0.1, s); }
  return c;
}

/** hands as in the reference: a simple WHITE mitten ball with a thick black outline (the kit draws small dark balls) */
const HAND_R = 0.115, HAND_INK_W = 0.035;
const handCache = new Map<string, { white: THREE.Material; ink: THREE.Material; geo: THREE.BufferGeometry; thumb: THREE.BufferGeometry }>();
function whiteHands(g: THREE.Group, env: Env) {
  const jt = g.userData.joints; if (!jt) return;
  const key = env.light.join(","); let h = handCache.get(key);
  if (!h) { h = { white: paintMat({ color: "#FFFFFF", shade: [0.88, 0.86, 0.94], bright: 0.02, rim: 0, paint: 0.3, light: env.light }), ink: inkMat(INK, THREE.BackSide), geo: new THREE.SphereGeometry(1, 28, 18), thumb: new THREE.SphereGeometry(1, 16, 12) }; handCache.set(key, h); }
  const balls = g.children.filter((c) => { const m = c as THREE.Mesh; return m.isMesh && Math.abs(m.scale.x - 0.08) < 0.03 && Math.abs(m.scale.x - m.scale.y) < 1e-6 && (m.position.distanceTo(jt.handR) < 1e-4 || m.position.distanceTo(jt.handL) < 1e-4); }) as THREE.Mesh[];
  for (const b of balls) {
    const isR = b.position.distanceTo(jt.handR) < 1e-4, el = isR ? jt.elbowR : jt.elbowL, dir = b.position.clone().sub(el).normalize();
    const s = (b.scale.x / 0.08) * HAND_R, c = b.position.clone().addScaledVector(dir, s * 0.35);
    b.material = h.white; b.geometry = h.geo; b.position.copy(c); b.scale.set(s, s * 0.92, s); b.renderOrder = 1;
    const o = new THREE.Mesh(h.geo, h.ink); o.position.copy(c); o.scale.set(s + HAND_INK_W, s * 0.92 + HAND_INK_W, s + HAND_INK_W); g.add(o);
    // a small thumb bump on the inner side
    const side = new THREE.Vector3().crossVectors(dir, new THREE.Vector3(0, 1, 0)); if (side.lengthSq() < 1e-4) side.set(1, 0, 0); side.normalize().multiplyScalar(isR ? -1 : 1);
    const tp = c.clone().addScaledVector(side, s * 0.8).addScaledVector(dir, -s * 0.1), ts = s * 0.42;
    const th = new THREE.Mesh(h.thumb, h.white); th.position.copy(tp); th.scale.setScalar(ts); g.add(th);
    const ti = new THREE.Mesh(h.thumb, h.ink); ti.position.copy(tp); ti.scale.setScalar(ts + HAND_INK_W * 0.8); g.add(ti);
  }
}

/** builds a kit character and adds this short's pieces: the hat on the head group and the face overlay in front of the face layer */
export function buildMember(m: Member, pose: Pose3, env: Env, f: number, over: Partial<Extras> = {}): THREE.Group {
  const ex: Extras = { ...m.extras, ...over };
  const g = buildCharacter(pose, m.style, env);
  if (m.outfit) { const torso = g.children[0] as THREE.Mesh; torso.material = outfitMat(m.outfit, env.light); }
  whiteHands(g, env);
  const head = g.children.find((c) => (c as THREE.Group).isGroup) as THREE.Group | undefined;
  if (head && ex.hat && ex.hat.t !== "visor") { const h = makeFedora(ex.hat, env.light); h.userData.hat = true;
    // seen from above, a hat would slide over the eyes: tilt it back by the camera's elevation so it always sits above the brows (PLAN §11c.8)
    const jt0 = g.userData.joints, el = Math.asin(Math.max(-1, Math.min(1, new THREE.Vector3(...env.cam).sub(jt0.head).normalize().y)));
    if (el > 0) { h.rotation.x -= el * 0.9; h.position.y += el * 0.06; }
    head.add(h); }
  // the kit's face layer: a plane with renderOrder 5; the overlay copies its frame (position, orientation, scale)
  const faceMesh = g.children.find((c) => c.renderOrder === 5) as THREE.Mesh | undefined;
  if (faceMesh) {
    const jt = g.userData.joints, cam = new THREE.Vector3(...env.cam), toCam = cam.clone().sub(jt.head).normalize();
    const headTurn = pose.head?.turn ?? pose.turn, camAz = Math.atan2(toCam.x, toCam.z); let rel = headTurn - camAz; rel = Math.atan2(Math.sin(rel), Math.cos(rel));
    const a = Math.abs(rel), sg = Math.sign(rel), K = 0.5, G60 = Math.PI / 3, G90 = Math.PI / 2;
    const slide = a <= G60 ? K * Math.sin(a) : a <= G90 ? 0.433 + 0.42 * ((a - G60) / (G90 - G60)) : 0.853 + 0.17 * ((a - G90) / (Math.PI / 4));
    const comp = Math.max(0.3, 1 - K * Math.min(1, a <= Math.PI / 2 ? Math.sin(a) : 1 + (a - Math.PI / 2)));
    const cv = drawOverlay(ex, pose.face, (sg * slide) / 2, pose.head?.faceY ?? 0, comp, f, ex.seed ?? 0);
    if (cv) {
      const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
      const mat = new THREE.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false, depthWrite: false });
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(OV, OV), mat);
      pl.position.copy(faceMesh.position).addScaledVector(toCam, 0.004 * faceMesh.scale.x); pl.quaternion.copy(faceMesh.quaternion); pl.scale.copy(faceMesh.scale); pl.renderOrder = 6; g.add(pl);
      (g.userData.trash as { dispose: () => void }[]).push(t, mat, pl.geometry);
    }
  }
  return g;
}

export const lerpFace = (a: Face, b: Face, q: number): Face => (q < 0.5 ? a : b);
export { ramp, mix };
