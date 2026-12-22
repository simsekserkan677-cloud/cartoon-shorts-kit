// Mitchell short · THE CAST. The kit's character (body, limbs, white head) + this short's own pieces:
//  - uniforms painted on the torso (navy double-breasted, army khaki), sleeve cuffs with gold stripes, a pointing finger;
//  - one overlay layer in the plane of the face: hair or cap, bushy brows, moustache, the big laughing grin, blue tears.
// Caps and hair are painted ON the face card (flat 2D look), so they can never slide over the eyes; the visor's edge is computed from
// the brows of the current face and always stops above them (CLAUDE.md §4, §5).
import * as THREE from "three";
import { buildCharacter, headInkWidth, headShape, seedOf, type Env, type Style3 } from "../../../kit/character/build";
import { paintMat, inkMat, INK } from "../../../kit/character/paint";
import type { Face, Pose3, V3 } from "../../../kit/character/skeleton";
export { stance, seated, laughing } from "../../goddard/lib/chars";

const SKIN = "#FFFFFF", SHADE: [number, number, number] = [0.985, 0.98, 0.985], W_BODY = 1.26;
const B = { stripeA: "#fff", stripeB: "#fff", bandana: "#fff", dots: "#fff", skin: SKIN, skinShade: SHADE, hat: null, clothes: [{ t: "plain" as const, color: "#888" }] };

export type Uniform = { t: "navy"; rank?: number; coat?: string } | { t: "army"; coat?: string; stars?: number; wings?: boolean } | { t: "leather"; coat?: string; scarf?: string } | { t: "sailor"; coat?: string } | { t: "suit"; coat?: string; vest?: string; tie?: string };
export type Cap = "admiral" | "flyer" | "sailor";
export type Look = { cap?: Cap; hair?: { color: string; hi: string; grey?: number; bald?: boolean }; stache?: boolean; glasses?: boolean; /** wrinkles */ old?: boolean; brow?: { fill: string; w?: number }; /** eyes, brows and mouth drawn by this file instead of the kit's (Mitchell) */ own?: boolean };
/** what changes per frame */
export type Extras = { grin?: number; tears?: number; sweat?: number; blush?: number; seed?: number; hatHop?: number;
  /** eyes and mouth drawn by this file (they replace the kit's) */ eyes?: "dot" | "wide" | "down" | "happy"; mouth?: "line" | "smirk" | "smile" | "grin" | "frown" | "gape" | "shout" | "wavy" | "talk";
  /** flying goggles: 0 on the forehead … 1 over the eyes (clear lenses, the eyes stay visible) */ goggles?: number;
  /** D-space target the index finger points at (that hand) */ pointR?: V3; pointL?: V3; /** length of the pointing finger (1 = normal) */ finger?: number; /** this hand is a plain ball without the thumb (only where it is set) */ noThumb?: "R" | "L"; /** the palms sit exactly at the hand points and have no thumb: the fingers belong to the held thing (lib/grip.ts) */ grip?: boolean; /** where the dot eyes look: right, down (-1..1) */ gaze?: [number, number]; /** leather shoes instead of the kit's hook feet */ shoes?: string; /** legs drawn through these points (D): knee, ankle; used when he sits on a real chair */ legs?: { R: [V3, V3]; L: [V3, V3]; heading: number }; /** full jacket sleeves from the shoulders to the cuffs instead of line arms; the hand ball sits exactly at the hand point (scene 9d) */ sleeves?: boolean; /** opening of the "talk" mouth, 0..1 */ open?: number; /** the admiral's cap in his hands: how far it is from its place on the head (D: right, down) and its tilt; the bare head shows (scene 13) */ capHeld?: [number, number, number] };
export type Member = { name: string; style: Style3; look: Look; uniform: Uniform };

/** Brig. Gen. Billy Mitchell: khaki uniform, silver pilot wings, slicked-back dark hair, no moustache; identical in every scene */
export const MITCHELL: Member = { name: "Mitchell", style: { ...B, width: W_BODY * 0.98 }, uniform: { t: "army", stars: 1 }, look: { hair: { color: "#33241C", hi: "#7A5A45" }, own: true } };
const adm = (name: string, look: Look, width = 1, rank = 2, size = 1): Member => ({ name, style: { ...B, width: W_BODY * width, size }, uniform: { t: "navy", rank }, look: { cap: "admiral", brow: { fill: "#E9EAF0" }, ...look } });
/** every admiral wears the SAME clean white moustache (user note, PLAN §6b) */
export const CHIEF = adm("Chief", { stache: true, brow: { fill: "#FFFFFF", w: 1.2 } }, 1.16, 4);
export const ADMIRALS: Member[] = [
  adm("Handlebar", { stache: true }, 1.02, 3), adm("Mutton", { stache: true, brow: { fill: "#FFFFFF", w: 1.1 } }, 1.1, 2),
  adm("Chevron", { stache: true }, 0.94, 2), adm("Walrus", { stache: true }, 1.05, 3),
];
/** the same admirals twenty years later: wrinkles */
export const aged = (m: Member): Member => ({ ...m, name: m.name + "Old", look: { ...m.look, old: true } });
/** 1936: grey, in a civilian suit */
export const MITCHELL_OLD: Member = { name: "MitchellOld", style: { ...B, width: W_BODY * 0.94 }, uniform: { t: "suit", coat: "#6E5A48", vest: "#86705A", tie: "#2F4F7A" }, look: { hair: { color: "#A9A6A4", hi: "#E6E4E2" }, own: true, old: true } };
const crew = (name: string, uniform: Uniform, look: Look, width = 1): Member => ({ name, style: { ...B, width: W_BODY * width }, uniform, look: { own: true, ...look } });
/** Mitchell in the bomber's cockpit: leather helmet, goggles over the eyes (clear lenses) */
export const MITCHELL_FLYER: Member = { ...MITCHELL, look: { ...MITCHELL.look, cap: "flyer", hair: { color: "#4A2C18", hi: "#8A5A36" } } };
export const PILOTS: Member[] = [
  crew("PilotA", { t: "leather", coat: "#8A5530", scarf: "#F6F1E6" }, { cap: "flyer", hair: { color: "#4A2C18", hi: "#8A5A36" } }), crew("PilotB", { t: "leather", coat: "#6E4226", scarf: "#D6483A" }, { cap: "flyer", hair: { color: "#5A3820", hi: "#94643E" } }, 1.06),
  crew("PilotC", { t: "leather", coat: "#9C6A3C", scarf: "#3E77B0" }, { cap: "flyer", hair: { color: "#3E2A1C", hi: "#7A5638" } }, 0.94), crew("PilotD", { t: "leather", coat: "#7C4E34", scarf: "#EBC24E" }, { cap: "flyer", hair: { color: "#553422", hi: "#8E5E40" } }, 1.02),
];
export const SAILORS: Member[] = [
  crew("SailorA", { t: "sailor" }, { cap: "sailor", hair: { color: "#5A3A22", hi: "#8A6040" } }), crew("SailorB", { t: "sailor" }, { cap: "sailor", hair: { color: "#2A211C", hi: "#5A4A40" } }, 1.08),
  crew("SailorC", { t: "sailor" }, { cap: "sailor", hair: { color: "#C08A3E", hi: "#E8BC72" } }, 0.94), crew("SailorD", { t: "sailor" }, { cap: "sailor", hair: { color: "#7A3E22", hi: "#A8663E" } }, 1.02),
];
const JC = "#8E8A5C";
export const JUDGES: Member[] = [
  crew("JudgeL", { t: "army", coat: JC, wings: false }, { hair: { color: "#6E6A68", hi: "#A8A4A2" }, glasses: true }, 0.98), crew("JudgeC", { t: "army", coat: JC, wings: false }, { hair: { color: "#C9C6C2", hi: "#F4F2F0", bald: true }, old: true }, 1.16),
  crew("JudgeR", { t: "army", coat: JC, wings: false }, { hair: { color: "#8A5A36", hi: "#B98A60" } }, 1.04),
];

// ---------------------------------------------------------------- faces ----
export const F = {
  /** Mitchell: always open eyes, level brows, a slight confident smile (user note, PLAN §6b); firm = the calmer one */
  firm: { eyes: "moon", lid: 1, mouth: "smirk", mouthScale: 0.9, mouthTilt: -0.02, brows: { ang: 0.0, height: 0.026 } } as Face,
  confident: { eyes: "moon", lid: 0.86, mouth: "smirk", mouthScale: 1.05, mouthTilt: -0.05, brows: { ang: 0.0, height: 0.03 } } as Face,
  challenge: { eyes: "moon", lid: 1, mouth: "smirk", mouthScale: 1.15, mouthTilt: -0.09, brows: { ang: 0.03, height: 0.045 } } as Face,
  /** brows only: for faces whose eyes and mouth come from Extras */
  up: { eyes: "O", mouth: "line", brows: { ang: 0.16, height: 0.05 } } as Face, level: { eyes: "O", mouth: "line", brows: { ang: 0.0, height: 0.03 } } as Face, angry: { eyes: "O", mouth: "line", brows: { ang: -0.36, height: 0.0 } } as Face, stern: { eyes: "O", mouth: "line", brows: { ang: -0.16, height: 0.012 } } as Face, sad: { eyes: "O", mouth: "line", brows: { ang: 0.32, height: 0.03 } } as Face,
  /** laughing: ^ ^ eyes, raised brows; the mouth is the overlay grin (the kit mouth is hidden) */
  laugh: { eyes: "arc", mouth: "line", mouthScale: 0.001, brows: { ang: 0.2, height: 0.05 } } as Face,
  stare: { eyes: "O", mouth: "line", mouthScale: 0.55, brows: { ang: 0.12, height: 0.055 } } as Face,
  puzzled: { eyes: "O", mouth: "wavy", mouthScale: 0.6, brows: { ang: 0.16, height: 0.04 } } as Face,
};

// ---------------------------------------------------------------- uniforms ----
const LEN = 1.28;   // the kit's torso texture runs along the spine, 0 (hem) → 1.28 D (inside the head)
const shadeHex = (hex: string, k: number) => { const n = parseInt(hex.slice(1), 16), f = (v: number) => Math.max(0, Math.min(255, Math.round(v * k))); return `rgb(${f((n >> 16) & 255)},${f((n >> 8) & 255)},${f(n & 255)})`; };
export function drawUniform(u: Uniform): HTMLCanvasElement {
  const S = 2, W = 1024 * S, H = 640 * S, c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d")!;
  const X = (a: number) => W * (a / (2 * Math.PI) + 0.5), Y = (s: number) => H * (1 - s / LEN);
  x.lineJoin = "round"; x.lineCap = "round";
  const ink = (w = 8) => { x.strokeStyle = INK; x.lineWidth = w * S; };
  const path = (pts: [number, number][]) => { x.beginPath(); pts.forEach(([a, s], i) => (i ? x.lineTo(X(a), Y(s)) : x.moveTo(X(a), Y(s)))); x.closePath(); };
  const poly = (pts: [number, number][], fill: string, w = 8) => { path(pts); x.fillStyle = fill; x.fill(); if (w) { ink(w); x.stroke(); } };
  const line = (pts: [number, number][], w: number, col = INK) => { x.beginPath(); pts.forEach(([a, s], i) => (i ? x.lineTo(X(a), Y(s)) : x.moveTo(X(a), Y(s)))); x.strokeStyle = col; x.lineWidth = w * S; x.stroke(); };
  const button = (a: number, s: number, r = 10, col = "#F2C64B") => { x.fillStyle = shadeHex(col, 0.72); x.beginPath(); x.arc(X(a), Y(s), r * S, 0, 7); x.fill(); x.fillStyle = col; x.beginPath(); x.arc(X(a) - S, Y(s) - 1.5 * S, r * 0.78 * S, 0, 7); x.fill();
    x.fillStyle = "rgba(255,255,255,0.85)"; x.beginPath(); x.arc(X(a) - 3 * S, Y(s) - 4 * S, r * 0.25 * S, 0, 7); x.fill(); x.strokeStyle = INK; x.lineWidth = 3.4 * S; x.beginPath(); x.arc(X(a), Y(s), r * S, 0, 7); x.stroke(); };
  const ribbons = (a0: number, s0: number, rows: number, cols = 3) => { const w = 25 * S, h = 13 * S, sets = [["#C8352B", "#F5F0E2", "#2B4A8C"], ["#2F7A4C", "#F2C64B", "#2F7A4C"], ["#7A2A8C", "#F5F0E2", "#7A2A8C"], ["#E38B2C", "#26304A", "#E38B2C"], ["#2B6FB0", "#F2C64B", "#C8352B"], ["#F5F0E2", "#C8352B", "#F5F0E2"], ["#26304A", "#9FD0E8", "#26304A"], ["#C8352B", "#26304A", "#C8352B"], ["#4C8C3A", "#C8352B", "#F2C64B"]];
    x.fillStyle = INK; x.fillRect(X(a0) - 4 * S, Y(s0) - 4 * S, w * cols + 8 * S, h * rows + 8 * S);
    for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) { const q = sets[(r * cols + k) % sets.length], x0 = X(a0) + k * w, y0 = Y(s0) + r * h; q.forEach((col, i) => { x.fillStyle = col; x.fillRect(x0 + S + (i * (w - 2 * S)) / 3, y0 + S, (w - 2 * S) / 3 + 1, h - 2 * S); }); } };
  const weave = (alpha: number) => { for (let i = 0; i < 5200; i++) { x.fillStyle = i % 2 ? `rgba(255,255,255,${alpha})` : `rgba(0,0,0,${alpha})`; x.fillRect((i * 197.3) % W, (i * 89.7) % H, 5 * S, S); } };
  // soft form light: the front is a little lighter than the sides (a round body even in flat light)
  const form = () => { const g = x.createLinearGradient(X(-1.4), 0, X(1.4), 0); g.addColorStop(0, "rgba(0,0,20,0.24)"); g.addColorStop(0.32, "rgba(255,255,255,0.07)"); g.addColorStop(0.6, "rgba(255,255,255,0.05)"); g.addColorStop(1, "rgba(0,0,20,0.26)"); x.fillStyle = g; x.fillRect(0, 0, W, H); };
  if (u.t === "navy") {
    const coat = u.coat ?? "#2B4C8E";
    x.fillStyle = coat; x.fillRect(0, 0, W, H); weave(0.035); form();
    x.fillStyle = "#22386A"; x.fillRect(0, Y(0.1), W, H - Y(0.1)); line([[-3.1, 0.1], [3.1, 0.1]], 8);   // trousers under the hem
    poly([[-0.36, 1.18], [0, 0.7], [0.36, 1.18]], "#FBFAF6");                                              // shirt
    poly([[-0.33, 1.14], [-0.05, 0.99], [-0.18, 1.17]], "#E4E6EE", 5); poly([[0.33, 1.14], [0.05, 0.99], [0.18, 1.17]], "#E4E6EE", 5);
    poly([[-0.055, 1.03], [0.055, 1.03], [0.04, 0.95], [-0.04, 0.95]], "#15161E", 4); poly([[-0.04, 0.95], [0.04, 0.95], [0.075, 0.76], [0, 0.7], [-0.075, 0.76]], "#1D1F2A", 4);
    // the overlapping front edge and peaked lapels
    line([[0.1, 0.62], [0.2, 0.5], [0.2, 0.1]], 5);
    for (const sg of [-1, 1]) { poly([[sg * 0.37, 1.18], [sg * 0.64, 1.1], [sg * 0.56, 0.96], [sg * 0.72, 0.97], [sg * 0.5, 0.78], [sg * 0.1, 0.62], [sg * 0.02, 0.69]], shadeHex(coat, 0.84), 7); line([[sg * 0.56, 0.96], [sg * 0.44, 0.93]], 5); }
    for (const s of [0.53, 0.39, 0.25]) for (const a of [-0.24, 0.3]) button(a, s, 11);
    // flap pockets, breast ribbons, a gold star over them
    for (const sg of [-1, 1]) poly([[sg * 0.62, 0.33], [sg * 1.02, 0.33], [sg * 1.0, 0.26], [sg * 0.64, 0.26]], shadeHex(coat, 0.9), 5);
    ribbons(0.76, 0.86, 3); line([[-0.62, 0.8], [-0.92, 0.81]], 6);
  } else if (u.t === "leather") { // a pilot's leather jacket: fleece collar, scarf, zip, patch pockets, a name patch with wings
    const coat = u.coat ?? "#8A5530", dark = shadeHex(coat, 0.78); x.fillStyle = coat; x.fillRect(0, 0, W, H); weave(0.03); form();
    x.strokeStyle = "rgba(255,225,190,0.22)"; x.lineWidth = 7 * S; for (const [a, b, d] of [[-0.75, 0.62, 0.3], [0.8, 0.5, 0.26], [-0.5, 0.32, 0.22], [0.5, 0.86, 0.2], [-1.1, 0.9, 0.24]]) { x.beginPath(); x.moveTo(X(a), Y(b)); x.quadraticCurveTo(X(a + 0.05), Y(b - d / 2), X(a - 0.02), Y(b - d)); x.stroke(); }
    x.fillStyle = "#C9B07C"; x.fillRect(0, Y(0.1), W, H - Y(0.1)); x.fillStyle = shadeHex(coat, 0.66); x.fillRect(0, Y(0.2), W, Y(0.1) - Y(0.2)); line([[-3.1, 0.2], [3.1, 0.2]], 6); line([[-3.1, 0.1], [3.1, 0.1]], 8); for (let i = -30; i < 30; i++) line([[i * 0.1, 0.19], [i * 0.1, 0.11]], 2.2);
    poly([[-0.32, 1.2], [0, 0.76], [0.32, 1.2]], u.scarf ?? "#F6F1E6", 6); poly([[-0.1, 0.98], [0.12, 0.98], [0.17, 0.72], [-0.02, 0.7]], shadeHex(u.scarf ?? "#F6F1E6", 0.94), 5);
    for (const sg of [-1, 1]) { poly([[sg * 0.3, 1.2], [sg * 0.72, 1.12], [sg * 0.62, 0.86], [sg * 0.36, 0.72], [sg * 0.1, 0.66], [sg * 0.05, 0.76]], "#F1E2BE", 7); x.fillStyle = "rgba(170,130,80,0.45)"; for (let i = 0; i < 26; i++) { const t = (i % 13) / 13, k = 0.12 + 0.12 * ((i * 7) % 5) / 5; x.beginPath(); x.arc(X(sg * (0.16 + 0.46 * t)), Y(0.74 + 0.33 * t + k * 0.45), 5 * S, 0, 7); x.fill(); }
      poly([[sg * 0.46, 0.5], [sg * 0.94, 0.5], [sg * 0.92, 0.27], [sg * 0.48, 0.27]], shadeHex(coat, 0.93), 5); poly([[sg * 0.44, 0.52], [sg * 0.96, 0.52], [sg * 0.94, 0.44], [sg * 0.7, 0.4], [sg * 0.46, 0.44]], dark, 5); button(sg * 0.7, 0.45, 7); }
    line([[0, 0.68], [0, 0.12]], 14); x.strokeStyle = "#D9DDE4"; x.lineWidth = 6 * S; x.setLineDash([5 * S, 4 * S]); x.beginPath(); x.moveTo(X(0), Y(0.67)); x.lineTo(X(0), Y(0.12)); x.stroke(); x.setLineDash([]);
    poly([[0.5, 0.74], [0.92, 0.74], [0.92, 0.63], [0.5, 0.63]], "#2A2320", 4); x.strokeStyle = "#F2C64B"; x.lineWidth = 5 * S; x.beginPath(); x.moveTo(X(0.55), Y(0.7)); x.quadraticCurveTo(X(0.63), Y(0.66), X(0.71), Y(0.68)); x.quadraticCurveTo(X(0.79), Y(0.66), X(0.87), Y(0.7)); x.stroke(); x.fillStyle = "#F2C64B"; x.beginPath(); x.arc(X(0.71), Y(0.685), 6 * S, 0, 7); x.fill();
  } else if (u.t === "sailor") { // whites: a jumper with a blue-edged collar and a black neckerchief
    x.fillStyle = "#F7F8FB"; x.fillRect(0, 0, W, H); weave(0.02); form(); x.fillStyle = "#EEF0F6"; x.fillRect(0, Y(0.1), W, H - Y(0.1)); line([[-3.1, 0.1], [3.1, 0.1]], 8); line([[-0.5, 0.36], [-0.44, 0.14]], 4); line([[0.52, 0.34], [0.46, 0.14]], 4);
    poly([[-0.3, 1.2], [0, 0.78], [0.3, 1.2]], "#F9FAFC", 6); for (const sg of [-1, 1]) { poly([[sg * 0.27, 1.2], [sg * 0.72, 1.1], [sg * 0.6, 0.82], [sg * 0.04, 0.66], [sg * 0.01, 0.76]], "#2B4C8E", 7); for (const k of [0.05, 0.09]) { x.strokeStyle = "#FFFFFF"; x.lineWidth = 3.4 * S; x.beginPath(); x.moveTo(X(sg * (0.7 - k)), Y(1.08)); x.lineTo(X(sg * (0.6 - k * 0.7)), Y(0.83 + k * 0.5)); x.lineTo(X(sg * 0.07), Y(0.68 + k)); x.stroke(); } }
    poly([[-0.07, 0.75], [0.07, 0.75], [0.05, 0.66], [-0.05, 0.66]], "#20232E", 5); poly([[-0.05, 0.66], [0, 0.66], [-0.05, 0.38], [-0.17, 0.42]], "#20232E", 5); poly([[0.05, 0.66], [0, 0.66], [0.06, 0.36], [0.17, 0.42]], "#2A2E3C", 5);
    poly([[0.56, 0.58], [0.88, 0.58], [0.87, 0.36], [0.57, 0.36]], "#F1F3F8", 4);
  } else if (u.t === "suit") { // a civilian three-piece suit
    const coat = u.coat ?? "#6E5A48", dark = shadeHex(coat, 0.84), vest = u.vest ?? "#86705A", tie = u.tie ?? "#2F4F7A"; x.fillStyle = coat; x.fillRect(0, 0, W, H); weave(0.05); form(); x.fillStyle = shadeHex(coat, 0.8); x.fillRect(0, Y(0.1), W, H - Y(0.1)); line([[-3.1, 0.1], [3.1, 0.1]], 8);
    poly([[-0.4, 1.18], [0.4, 1.18], [0.24, 0.3], [0, 0.22], [-0.24, 0.3]], vest, 6); poly([[-0.34, 1.18], [0, 0.72], [0.34, 1.18]], "#FBFAF6", 6); poly([[-0.33, 1.14], [-0.05, 0.99], [-0.18, 1.17]], "#E9E9EE", 5); poly([[0.33, 1.14], [0.05, 0.99], [0.18, 1.17]], "#E9E9EE", 5);
    poly([[-0.055, 1.03], [0.055, 1.03], [0.04, 0.95], [-0.04, 0.95]], tie, 4); poly([[-0.04, 0.95], [0.04, 0.95], [0.08, 0.77], [0, 0.71], [-0.08, 0.77]], tie, 4); for (const s2 of [0.62, 0.5, 0.38]) button(0, s2, 7, "#E2CFA2");
    for (const sg of [-1, 1]) { poly([[sg * 0.38, 1.18], [sg * 0.66, 1.1], [sg * 0.56, 0.95], [sg * 0.68, 0.93], [sg * 0.46, 0.62], [sg * 0.24, 0.32], [sg * 0.3, 0.72]], dark, 7); poly([[sg * 0.56, 0.3], [sg * 1.0, 0.3], [sg * 0.98, 0.22], [sg * 0.58, 0.22]], dark, 5); }
    poly([[0.68, 0.84], [0.94, 0.84], [0.93, 0.78], [0.69, 0.78]], dark, 4); poly([[0.72, 0.84], [0.76, 0.93], [0.81, 0.86], [0.86, 0.92], [0.9, 0.84]], "#FFFFFF", 4);
  } else {
    const coat = u.coat ?? "#CDAE6E", dark = shadeHex(coat, 0.84);
    x.fillStyle = coat; x.fillRect(0, 0, W, H); weave(0.04); form();
    x.fillStyle = "#D9C08A"; x.fillRect(0, Y(0.1), W, H - Y(0.1)); line([[-3.1, 0.1], [3.1, 0.1]], 8);   // breeches
    poly([[-0.34, 1.18], [0, 0.68], [0.34, 1.18]], "#EADBB4");
    poly([[-0.31, 1.14], [-0.05, 0.99], [-0.17, 1.17]], "#D9C795", 5); poly([[0.31, 1.14], [0.05, 0.99], [0.17, 1.17]], "#D9C795", 5);
    poly([[-0.055, 1.03], [0.055, 1.03], [0.04, 0.95], [-0.04, 0.95]], "#1A1712", 4); poly([[-0.04, 0.95], [0.04, 0.95], [0.07, 0.74], [0, 0.68], [-0.07, 0.74]], "#26211A", 4);
    line([[0, 0.62], [0, 0.1]], 5);
    for (const sg of [-1, 1]) { poly([[sg * 0.35, 1.18], [sg * 0.62, 1.1], [sg * 0.52, 0.97], [sg * 0.6, 0.93], [sg * 0.1, 0.6], [sg * 0.01, 0.67]], dark, 7); line([[sg * 0.52, 0.97], [sg * 0.4, 0.95]], 5);
      button(sg * 0.42, 1.02, 7.5);   // brass collar discs
      // breast and hip pockets with pointed flaps and buttons
      poly([[sg * 0.58, 0.74], [sg * 0.98, 0.74], [sg * 0.96, 0.5], [sg * 0.6, 0.5]], shadeHex(coat, 0.95), 5); poly([[sg * 0.56, 0.76], [sg * 1.0, 0.76], [sg * 0.98, 0.68], [sg * 0.78, 0.64], [sg * 0.58, 0.68]], dark, 5); button(sg * 0.78, 0.68, 6);
      poly([[sg * 0.45, 0.24], [sg * 0.98, 0.24], [sg * 0.96, 0.16], [sg * 0.47, 0.16]], dark, 5); }
    button(0, 0.54, 9); button(0, 0.42, 9);
    // Sam Browne belt: a strap over the right shoulder and a wide belt with a brass buckle
    const strap = (w: number, col: string) => line([[-0.72, 1.16], [0.55, 0.36]], w, col); strap(33, INK); strap(24, "#7A4524"); strap(3, "#A9683C");
    x.fillStyle = "#7A4524"; x.fillRect(0, Y(0.36), W, Y(0.26) - Y(0.36)); line([[-3.1, 0.36], [3.1, 0.36]], 6); line([[-3.1, 0.26], [3.1, 0.26]], 6); line([[-3.1, 0.335], [3.1, 0.335]], 1.6, "#B9784A");
    x.fillStyle = "#F2C64B"; x.fillRect(X(-0.12), Y(0.375), X(0.12) - X(-0.12), Y(0.245) - Y(0.375)); ink(6); x.strokeRect(X(-0.12), Y(0.375), X(0.12) - X(-0.12), Y(0.245) - Y(0.375)); x.fillStyle = "#7A4524"; x.fillRect(X(-0.065), Y(0.342), X(0.065) - X(-0.065), Y(0.278) - Y(0.342));
    // silver pilot wings over the ribbons, on his left breast (screen right)
    ribbons(0.6, 0.84, 2); if (u.wings !== false) {
    const wx = X(0.6) + 37 * S, wy = Y(0.885); x.save(); x.translate(wx, wy); x.scale(1.12, 1.12);
    for (const sg of [-1, 1]) { x.save(); x.scale(sg, 1); x.beginPath(); x.moveTo(8 * S, -7 * S); x.quadraticCurveTo(34 * S, -19 * S, 56 * S, -14 * S); x.quadraticCurveTo(50 * S, -5 * S, 42 * S, -3 * S); x.quadraticCurveTo(36 * S, 3 * S, 28 * S, 4 * S); x.quadraticCurveTo(18 * S, 9 * S, 8 * S, 8 * S); x.closePath();
      x.strokeStyle = INK; x.lineWidth = 7 * S; x.stroke(); x.fillStyle = "#EEF2F7"; x.fill(); x.strokeStyle = "#8E99AA"; x.lineWidth = 2 * S; for (const k of [0, 1, 2]) { x.beginPath(); x.moveTo(14 * S, (-5 + k * 4.5) * S); x.quadraticCurveTo(30 * S, (-12 + k * 5.5) * S, (50 - k * 9) * S, (-11 + k * 5) * S); x.stroke(); } x.restore(); }
    x.beginPath(); x.moveTo(-9 * S, -10 * S); x.lineTo(9 * S, -10 * S); x.lineTo(9 * S, 3 * S); x.quadraticCurveTo(6 * S, 10 * S, 0, 13 * S); x.quadraticCurveTo(-6 * S, 10 * S, -9 * S, 3 * S); x.closePath(); x.fillStyle = "#F6F8FB"; x.fill(); x.strokeStyle = INK; x.lineWidth = 4 * S; x.stroke(); x.fillStyle = "#C8352B"; x.fillRect(-2.5 * S, -5 * S, 5 * S, 12 * S); x.restore(); }
  }
  for (const [a, s] of [[-1.1, 0.66], [1.16, 0.56], [-1.25, 0.42], [1.2, 0.9]] as const) { ink(5); x.beginPath(); x.moveTo(X(a), Y(s)); x.quadraticCurveTo(X(a + 0.07), Y(s - 0.05), X(a + 0.02), Y(s - 0.12)); x.stroke(); }
  return c;
}
const uCache = new Map<string, THREE.ShaderMaterial>();
const uniformMat = (u: Uniform, light: V3) => { const k = JSON.stringify([u, light]); let m = uCache.get(k);
  if (!m) { const t = new THREE.CanvasTexture(drawUniform(u)); t.colorSpace = THREE.NoColorSpace;   /* the paint shader works in display colours */ t.anisotropy = 8; m = paintMat({ map: t, shade: [0.82, 0.77, 0.82], bright: 0.07, rim: 0.18, paint: 0.35, light }); uCache.set(k, m); } return m; };

// ---------------------------------------------------------------- the face overlay ----
export const OV = 2.4;                      // D covered by the overlay plane (tears and caps reach outside the head)
/** D above the head centre (QC HAT_IN_FRAME) */
export const hatTop = (l: Look) => (l.cap === "admiral" ? 0.9 : l.cap === "sailor" ? 0.72 : 0.57);
const TEAR = "#7CCBFF", TEAR_D = "#2C74C9", RX = 0.488, RY = 0.488 * 0.93;
type Cx = CanvasRenderingContext2D;
const drop = (x: Cx, px: number, py: number, r: number, ang: number, a = 1) => {
  x.save(); x.globalAlpha = Math.max(0, Math.min(1, a)); x.translate(px, py); x.rotate(ang);
  x.beginPath(); x.moveTo(0, -r * 2.1); x.bezierCurveTo(r * 0.55, -r * 1.1, r, -r * 0.2, r, r * 0.25); x.arc(0, r * 0.25, r, 0, Math.PI); x.bezierCurveTo(-r, -r * 0.2, -r * 0.55, -r * 1.1, 0, -r * 2.1); x.closePath();
  x.fillStyle = TEAR; x.fill(); x.lineWidth = r * 0.3; x.strokeStyle = TEAR_D; x.stroke();
  x.fillStyle = "rgba(255,255,255,0.95)"; x.beginPath(); x.ellipse(-r * 0.35, -r * 0.1, r * 0.22, r * 0.34, -0.3, 0, 7); x.fill(); x.restore();
};
/** outline + fill of a closed path: a thick ink line centred on the edge, then the colour */
const inked = (x: Cx, p: Path2D, fill: string | CanvasGradient, w = 0.028) => { x.lineWidth = w * 2; x.strokeStyle = INK; x.stroke(p); x.fillStyle = fill; x.fill(p); };

function drawCap(x: Cx, dx: number, low: number, hop: number) {
  // a flag officer's white cap seen from the front: flared crown, black band, gold cord, badge, black visor with gold leaves
  const lift = Math.min(0, low + 0.15); low = -0.15;   // drawn for a visor edge at -0.15; the whole cap rises when the brows are raised
  x.save(); x.translate(dx * 0.5, lift - hop);
  const crown = new Path2D(); crown.moveTo(-0.425, -0.375); crown.bezierCurveTo(-0.5, -0.43, -0.6, -0.48, -0.625, -0.54); crown.bezierCurveTo(-0.64, -0.62, -0.42, -0.7, -0.2, -0.735); crown.bezierCurveTo(-0.08, -0.79, 0.08, -0.79, 0.2, -0.735); crown.bezierCurveTo(0.42, -0.7, 0.64, -0.62, 0.625, -0.54); crown.bezierCurveTo(0.6, -0.48, 0.5, -0.43, 0.425, -0.375); crown.quadraticCurveTo(0, -0.3, -0.425, -0.375); crown.closePath();
  const gc = x.createLinearGradient(-0.4, -0.78, 0.25, -0.34); gc.addColorStop(0, "#FFFFFF"); gc.addColorStop(0.55, "#FBFBFD"); gc.addColorStop(1, "#C9D0E2"); inked(x, crown, gc, 0.03);
  x.save(); x.clip(crown); // seam of the flat top, folds and the shaded underside of the flare
  x.strokeStyle = "rgba(120,132,165,0.55)"; x.lineWidth = 0.012; x.beginPath(); x.moveTo(-0.6, -0.57); x.quadraticCurveTo(0, -0.46, 0.6, -0.57); x.stroke();
  const gs = x.createLinearGradient(0, -0.52, 0, -0.36); gs.addColorStop(0, "rgba(120,135,175,0)"); gs.addColorStop(1, "rgba(110,124,165,0.45)"); x.fillStyle = gs; x.fillRect(-0.7, -0.54, 1.4, 0.24);
  for (const s of [-1, 1]) { x.beginPath(); x.moveTo(s * 0.3, -0.38); x.quadraticCurveTo(s * 0.36, -0.44, s * 0.38, -0.51); x.stroke(); } x.restore();
  const band = new Path2D(); band.moveTo(-0.425, -0.375); band.quadraticCurveTo(0, -0.29, 0.425, -0.375); band.lineTo(0.41, -0.255); band.quadraticCurveTo(0, -0.17, -0.41, -0.255); band.closePath();
  // the visor first (it tucks under the band); its lower edge = `low`, computed above the brows
  const visor = new Path2D(); visor.moveTo(-0.4, -0.285); visor.quadraticCurveTo(0, -0.22, 0.4, -0.285); visor.bezierCurveTo(0.37, low + 0.02, 0.2, low, 0, low); visor.bezierCurveTo(-0.2, low, -0.37, low + 0.02, -0.4, -0.285); visor.closePath();
  x.save(); const gv = x.createLinearGradient(0, -0.3, 0, low); gv.addColorStop(0, "#39405A"); gv.addColorStop(0.5, "#141722"); gv.addColorStop(1, "#0B0D14"); inked(x, visor, gv, 0.022);
  x.clip(visor); x.strokeStyle = "rgba(190,205,255,0.5)"; x.lineWidth = 0.01; x.beginPath(); x.moveTo(-0.33, -0.258); x.quadraticCurveTo(-0.2, low - 0.028, -0.05, low - 0.022); x.stroke(); x.restore();
  x.save(); inked(x, band, "#1B2236", 0.024); x.save(); x.clip(band);
  x.strokeStyle = "#B98A22"; x.lineWidth = 0.056; x.beginPath(); x.moveTo(-0.44, -0.268); x.quadraticCurveTo(0, -0.182, 0.44, -0.268); x.stroke(); x.strokeStyle = "#FFD863"; x.lineWidth = 0.034; x.stroke();
  x.strokeStyle = "rgba(120,80,10,0.8)"; x.lineWidth = 0.007; for (let i = -14; i <= 14; i++) { const a = i / 14.5, yy = -0.268 + 0.043 * (1 - a * a); x.beginPath(); x.moveTo(a * 0.43 - 0.012, yy + 0.018); x.lineTo(a * 0.43 + 0.012, yy - 0.018); x.stroke(); } x.restore();
  for (const s of [-1, 1]) { x.fillStyle = "#FFD863"; x.strokeStyle = INK; x.lineWidth = 0.012; x.beginPath(); x.arc(s * 0.392, -0.268, 0.026, 0, 7); x.fill(); x.stroke(); }
  // badge: gold shield, crossed anchors, small wings
  x.translate(0, -0.375); x.lineJoin = "round"; const wings = new Path2D(); for (const s of [-1, 1]) { wings.moveTo(0, -0.045); wings.quadraticCurveTo(s * 0.07, -0.105, s * 0.135, -0.085); wings.quadraticCurveTo(s * 0.11, -0.03, s * 0.05, -0.005); wings.lineTo(0, 0.02); wings.closePath(); } inked(x, wings, "#FFD863", 0.013);
  x.lineCap = "round"; for (const [w, col] of [[0.034, INK], [0.017, "#FFD863"]] as const) { x.strokeStyle = col; x.lineWidth = w; for (const s of [-1, 1]) { x.beginPath(); x.moveTo(-s * 0.075, 0.07); x.lineTo(s * 0.06, -0.05); x.stroke(); } }
  const sh = new Path2D(); sh.moveTo(-0.043, -0.05); sh.lineTo(0.043, -0.05); sh.lineTo(0.043, 0.012); sh.quadraticCurveTo(0.03, 0.05, 0, 0.066); sh.quadraticCurveTo(-0.03, 0.05, -0.043, 0.012); sh.closePath(); inked(x, sh, "#F4F6FB", 0.012); x.save(); x.clip(sh); x.fillStyle = "#2F55A0"; x.fillRect(-0.05, -0.05, 0.1, 0.036); x.fillStyle = "#D23B30"; for (const k of [-0.028, 0.0, 0.028]) x.fillRect(k - 0.006, -0.014, 0.012, 0.09); x.restore();
  x.restore(); x.restore();
}
/** the other bare heads' hair (judges, the cap-off admiral): combed straight back from a high forehead, a slight widow's peak, neat sideburns, a wet shine */
function drawHair(x: Cx, dx: number, h: NonNullable<Look["hair"]>) {
  const s0 = dx * 0.6, p = new Path2D();
  p.moveTo(-0.468, 0.0); p.bezierCurveTo(-0.505, -0.12, -0.5, -0.3, -0.36, -0.42); p.bezierCurveTo(-0.22, -0.54, 0.02, -0.565, 0.17, -0.525); p.bezierCurveTo(0.36, -0.48, 0.5, -0.32, 0.468, 0.0);
  p.lineTo(0.43, 0.0); p.quadraticCurveTo(0.435, -0.09, 0.402, -0.14); p.bezierCurveTo(0.41, -0.22, 0.36, -0.29, 0.27 + s0, -0.318); p.quadraticCurveTo(0.14 + s0, -0.335, 0.02 + s0, -0.262); p.quadraticCurveTo(-0.12 + s0, -0.335, -0.26 + s0, -0.318); p.bezierCurveTo(-0.36, -0.29, -0.41, -0.22, -0.402, -0.14); p.quadraticCurveTo(-0.435, -0.09, -0.43, 0.0); p.closePath();
  const g = x.createLinearGradient(-0.3, -0.55, 0.3, -0.1); g.addColorStop(0, h.hi); g.addColorStop(0.3, h.color); g.addColorStop(1, h.color); inked(x, p, g, 0.024);
  x.save(); x.clip(p); x.lineCap = "round";
  for (let i = 0; i < 17; i++) { const u = (i - 8) / 8, x0 = s0 + u * 0.36, y0 = -0.27 - 0.05 * Math.sin(Math.abs(u) * 3.0), hi = i % 3 === 1; x.strokeStyle = hi ? h.hi : "rgba(10,5,4,0.55)"; x.globalAlpha = hi ? 0.85 : 0.8; x.lineWidth = hi ? 0.012 : 0.008; x.beginPath(); x.moveTo(x0, y0); x.bezierCurveTo(x0 * 0.98, y0 - 0.1, x0 * 0.8 + 0.02, -0.47, x0 * 0.45 + 0.03, -0.56); x.stroke(); }
  if (h.grey) { x.globalAlpha = h.grey; x.fillStyle = "#C9C9CC"; for (const s of [-1, 1]) { x.beginPath(); x.ellipse(s * 0.45, -0.1, 0.07, 0.2, s * 0.1, 0, 7); x.fill(); } }
  x.globalAlpha = 0.5; x.strokeStyle = "#FFFFFF"; x.lineWidth = 0.02; x.beginPath(); x.moveTo(-0.27, -0.42); x.quadraticCurveTo(-0.17, -0.495, -0.04, -0.505); x.stroke(); x.restore();
}
/** Mitchell's hair, fitted to the head: its outer edge IS the kit's head outline (same irregular oval, same ink ring), so there is no gap and no bulge.
 *  The hairline is centred on the face and slides with it when the head turns (nx) or nods (ny); both sideburns end at the same height. Tilting comes with the layer.
 *  dist = camera distance (D): the skin is a ball, so close to the lens its edge swells a little over the ring; the hair covers that too. */
function drawHairFit(x: Cx, dx: number, ny: number, h: NonNullable<Look["hair"]>, seed: number, dist: number) {
  const RXH = 0.495, RYH = RXH * 0.93, swell = 1 / Math.sqrt(1 - Math.min(0.2, (0.5 / dist) ** 2)), low = Math.max(-0.05, Math.min(0.1, ny)), yB = 0.004 + low;   // yB = bottom of both sideburns
  const rim = (a: number, ink: boolean): [number, number] => { const f = headShape(a, seed), t = headInkWidth(a, seed), r = ink ? 0.5 * f + t : Math.min(0.5 * f * swell + 0.006, 0.5 * f + 0.55 * t), q = ink ? 0.465 * f + t : Math.min(0.465 * f * swell + 0.006, 0.465 * f + 0.55 * t); return [r * Math.cos(a), -q * Math.sin(a)]; };
  // a point drawn on the front of the head, turned with it: the middle follows the face exactly, the sides less, so both sideburns stay in sight
  const turn = (px: number, py: number): [number, number] => { const y = py + low, W = RXH * Math.sqrt(Math.max(0.05, 1 - (Math.min(0, y) / RYH) ** 2)), u = Math.max(-0.999, Math.min(0.999, px / W)), phi = Math.asin(Math.max(-0.9, Math.min(0.9, dx / W))), e = Math.min(1, Math.abs(u) / 0.9), w = 1 - 0.75 * e * e * (3 - 2 * e); return [W * Math.sin(Math.max(-1.5, Math.min(1.5, Math.asin(u) + phi * w))), y]; };
  const bez = (a: number[], b: number[], c: number[], d: number[], n = 14) => Array.from({ length: n }, (_, i) => { const t = (i + 1) / n, m = 1 - t; return [0, 1].map((k) => m * m * m * a[k] + 3 * m * m * t * b[k] + 3 * m * t * t * c[k] + t * t * t * d[k]); });
  const half = [[0.432, 0.004], ...bez([0.432, 0.004], [0.436, -0.06], [0.42, -0.11], [0.402, -0.14]), ...bez([0.402, -0.14], [0.408, -0.21], [0.36, -0.268], [0.27, -0.292]), ...bez([0.27, -0.292], [0.18, -0.306], [0.09, -0.295], [0, -0.248])];
  const line = [...half, ...half.slice(0, -1).reverse().map(([a, b]) => [-a, b])].map(([a, b]) => turn(a, b));
  const shape = (ink: boolean) => { const p = new Path2D(), a0 = Math.asin(Math.max(-0.9, Math.min(0.9, -yB / 0.465))), N = 72; for (let i = 0; i <= N; i++) { const q = rim(Math.PI - a0 - ((Math.PI - 2 * a0) * i) / N, ink); if (i) p.lineTo(...q); else p.moveTo(...q); } for (const q of line) p.lineTo(...q); p.closePath(); return p; };
  const p = shape(false), g = x.createLinearGradient(-0.3, -0.47, 0.3, -0.04); g.addColorStop(0, h.hi); g.addColorStop(0.3, h.color); g.addColorStop(1, h.color);
  x.save(); x.lineJoin = "round"; x.fillStyle = INK; x.fill(shape(true)); { const o = new Path2D(); for (let i = 0; i < 96; i++) { const q = rim((i * Math.PI) / 48, true); if (i) o.lineTo(...q); else o.moveTo(...q); } o.closePath(); x.clip(o); } x.strokeStyle = INK; x.lineWidth = 0.048; x.beginPath(); { const l = rim(Math.PI - Math.asin(-yB / 0.465), false), r = rim(Math.asin(-yB / 0.465), false); x.moveTo(...r); for (const q of line) x.lineTo(...q); x.lineTo(...l); } x.stroke(); x.fillStyle = g; x.fill(p);
  x.clip(p); x.lineCap = "round";
  for (let i = 0; i < 17; i++) { const u = (i - 8) / 8, hi = i % 3 === 1, a = turn(u * 0.36, -0.25 - 0.045 * Math.sin(Math.abs(u) * 3.0)), b = turn(u * 0.3, -0.39), c = [u * 0.17 + dx * 0.35, -0.485]; x.strokeStyle = hi ? h.hi : "rgba(10,5,4,0.55)"; x.globalAlpha = hi ? 0.85 : 0.8; x.lineWidth = hi ? 0.012 : 0.008; x.beginPath(); x.moveTo(...a); x.quadraticCurveTo(b[0], b[1], c[0], c[1]); x.stroke(); }
  x.globalAlpha = 0.5; x.strokeStyle = "#FFFFFF"; x.lineWidth = 0.02; const sx = dx * 0.35; x.beginPath(); x.moveTo(-0.265 + sx, -0.345); x.quadraticCurveTo(-0.17 + sx, -0.415, -0.05 + sx, -0.428); x.stroke(); x.restore();
}
/** THE moustache of every admiral: flat white, one thick ink outline, both tips curling up. It ends 0.06 D under its centre, above any mouth */
function drawStache(x: Cx, cx: number, cy: number, comp: number) {
  x.save(); x.translate(cx, cy); x.scale(comp, 1); const p = new Path2D(); p.moveTo(0, -0.03);
  p.bezierCurveTo(0.045, -0.062, 0.115, -0.05, 0.16, -0.012); p.bezierCurveTo(0.195, 0.012, 0.222, 0.0, 0.222, -0.042); p.bezierCurveTo(0.28, -0.012, 0.268, 0.058, 0.178, 0.06); p.bezierCurveTo(0.11, 0.062, 0.05, 0.05, 0, 0.018);
  p.bezierCurveTo(-0.05, 0.05, -0.11, 0.062, -0.178, 0.06); p.bezierCurveTo(-0.268, 0.058, -0.28, -0.012, -0.222, -0.042); p.bezierCurveTo(-0.222, 0.0, -0.195, 0.012, -0.16, -0.012); p.bezierCurveTo(-0.115, -0.05, -0.045, -0.062, 0, -0.03); p.closePath();
  x.lineJoin = "round"; inked(x, p, "#FFFFFF", 0.021); x.restore();
}
/** grey hair left at the sides of a bald head */
const sideHair = (x: Cx, fill: string, top = -0.27) => { for (const s of [-1, 1]) { const p = new Path2D(); p.moveTo(s * 0.4, top); p.quadraticCurveTo(s * 0.52, -0.16, s * 0.487, 0.0); p.quadraticCurveTo(s * 0.45, 0.02, s * 0.437, -0.02); p.quadraticCurveTo(s * 0.44, -0.14, s * 0.36, top + 0.02); p.closePath(); inked(x, p, fill, 0.014); } };
/** a pilot's leather flying helmet, painted flat: the front edge stays above the brows, the flaps frame the cheeks */
function drawHelmet(x: Cx, dx: number, h: NonNullable<Look["hair"]>) {
  const e = -0.235, s0 = dx * 0.35, p = new Path2D(); p.moveTo(-0.44, 0.24); p.bezierCurveTo(-0.545, 0.05, -0.545, -0.24, -0.4, -0.4); p.bezierCurveTo(-0.24, -0.555, 0.24, -0.555, 0.4, -0.4); p.bezierCurveTo(0.545, -0.24, 0.545, 0.05, 0.44, 0.24);
  p.quadraticCurveTo(0.385, 0.22, 0.4, 0.1); p.bezierCurveTo(0.425, -0.05, 0.42, -0.14, 0.36 + s0 * 0.3, e + 0.03); p.quadraticCurveTo(0.2 + s0, e - 0.03, s0, e - 0.03); p.quadraticCurveTo(-0.2 + s0, e - 0.03, -0.36 + s0 * 0.3, e + 0.03); p.bezierCurveTo(-0.42, -0.14, -0.425, -0.05, -0.4, 0.1); p.quadraticCurveTo(-0.385, 0.22, -0.44, 0.24); p.closePath();
  const g = x.createLinearGradient(-0.3, -0.55, 0.3, 0); g.addColorStop(0, h.hi); g.addColorStop(0.45, "#7A4A2A"); g.addColorStop(1, "#5E361E"); inked(x, p, g, 0.024); x.save(); x.clip(p); x.strokeStyle = "rgba(255,225,185,0.55)"; x.lineWidth = 0.008; x.setLineDash([0.02, 0.014]); for (const k of [-0.13, 0.13]) { x.beginPath(); x.moveTo(k + s0, e); x.quadraticCurveTo(k * 0.9, -0.45, k * 0.55, -0.56); x.stroke(); } x.setLineDash([]); x.restore();
}
/** goggles: rims with clear pale-blue lenses; the eyes are drawn on top of them, so a face is never covered */
function drawGoggles(x: Cx, dx: number, ey: number, sep: number, comp: number, u: number) {
  const y = -0.335 + (ey + 0.015 + 0.335) * u, rx = 0.104 + 0.032 * u, ry = 0.074 + 0.05 * u, gx = dx * (0.55 + 0.45 * u), d = (sep / 2) * (0.9 + 0.12 * u);
  x.save(); x.beginPath(); x.ellipse(0, 0, 0.52, 0.55, 0, 0, 7); x.clip(); x.strokeStyle = INK; x.lineWidth = 0.085; x.beginPath(); x.moveTo(-0.52, y - 0.0); x.quadraticCurveTo(gx, y + 0.03, 0.52, y); x.stroke(); x.strokeStyle = "#B98A5A"; x.lineWidth = 0.05; x.stroke(); x.restore();
  for (const s of [-1, 1]) { const p = new Path2D(); p.ellipse(gx + s * d, y, rx * comp, ry, 0, 0, 7); inked(x, p, "#C9CED8", 0.02); const q = new Path2D(); q.ellipse(gx + s * d, y, (rx - 0.022) * comp, ry - 0.022, 0, 0, 7); const g = x.createLinearGradient(0, y - ry, 0, y + ry); g.addColorStop(0, "#BFE4F7"); g.addColorStop(1, "#EEF9FF"); inked(x, q, g, 0.007); x.strokeStyle = "#FFFFFF"; x.lineWidth = 0.014; x.beginPath(); x.ellipse(gx + s * d, y, (rx - 0.042) * comp, ry - 0.042, 0, -2.6, -1.9); x.stroke(); }
}
/** a sailor's round white hat with the turned-up brim, high on the head */
function drawSailorHat(x: Cx, dx: number, hop: number) { x.save(); x.translate(dx * 0.4, -hop); x.rotate(0.07);
  const c = new Path2D(); c.moveTo(-0.29, -0.4); c.bezierCurveTo(-0.3, -0.62, -0.16, -0.68, 0, -0.68); c.bezierCurveTo(0.16, -0.68, 0.3, -0.62, 0.29, -0.4); c.closePath(); inked(x, c, "#EDF0F7", 0.024);
  const b = new Path2D(); b.moveTo(-0.36, -0.27); b.lineTo(-0.385, -0.455); b.quadraticCurveTo(0, -0.38, 0.385, -0.455); b.lineTo(0.36, -0.27); b.quadraticCurveTo(0, -0.19, -0.36, -0.27); b.closePath(); inked(x, b, "#FFFFFF", 0.026); x.strokeStyle = "rgba(110,124,165,0.7)"; x.lineWidth = 0.008; for (const k of [0.045, 0.085]) { x.beginPath(); x.moveTo(-0.365, -0.27 - k); x.quadraticCurveTo(0, -0.19 - k, 0.365, -0.27 - k); x.stroke(); } x.restore(); }
/** mouths drawn by this file, centred on (0, 0); the top never rises above -0.035 */
function drawMouth(x: Cx, t: NonNullable<Extras["mouth"]>, tl: number, open = 0) {
  x.save(); x.rotate(tl); x.strokeStyle = "#2B1820"; x.fillStyle = "#5A1522"; x.lineWidth = 0.024; x.lineCap = "round"; x.lineJoin = "round"; const P = (fn: (p: Path2D) => void, fill?: string) => { const p = new Path2D(); fn(p); if (fill) { x.fillStyle = fill; x.fill(p); } return p; };
  if (t === "smirk") { x.beginPath(); x.moveTo(-0.085, 0.006); x.bezierCurveTo(-0.03, 0.034, 0.05, 0.028, 0.105, -0.022); x.stroke(); x.lineWidth = 0.014; x.beginPath(); x.moveTo(0.098, -0.05); x.quadraticCurveTo(0.13, -0.03, 0.118, 0.002); x.stroke(); }
  else if (t === "smile") { x.beginPath(); x.moveTo(-0.115, -0.018); x.quadraticCurveTo(0, 0.07, 0.115, -0.018); x.stroke(); }
  else if (t === "frown") { x.beginPath(); x.moveTo(-0.095, 0.03); x.quadraticCurveTo(0, -0.035, 0.095, 0.03); x.stroke(); }
  else if (t === "wavy") { x.beginPath(); x.moveTo(-0.1, 0.012); x.bezierCurveTo(-0.06, -0.035, -0.035, 0.035, 0, 0.0); x.bezierCurveTo(0.035, -0.035, 0.06, 0.035, 0.1, -0.006); x.stroke(); }
  else if (t === "talk") { const o = Math.max(0, Math.min(1, open)), w = 0.1 - 0.018 * o, h = 0.012 + 0.125 * o; const p = P((q) => { q.moveTo(-w, 0.004); q.quadraticCurveTo(0, -0.03 * o - 0.006, w, 0.004); q.bezierCurveTo(w * 1.02, h * 0.75, w * 0.55, h, 0, h); q.bezierCurveTo(-w * 0.55, h, -w * 1.02, h * 0.75, -w, 0.004); q.closePath(); }, "#5A1522");
    if (o > 0.15) { x.save(); x.clip(p); x.fillStyle = "#EE7F8C"; x.beginPath(); x.ellipse(0, h * 1.02, w * 0.62, h * 0.36, 0, 0, 7); x.fill(); x.fillStyle = "#FFFFFF"; x.fillRect(-w, -0.05, 2 * w, 0.05 + 0.032 * o); x.restore(); } x.stroke(p); }
  else if (t === "gape") { const p = P((q) => q.ellipse(0, 0.055, 0.078, 0.088, 0, 0, 7), "#5A1522"); x.save(); x.clip(p); x.fillStyle = "#EE7F8C"; x.beginPath(); x.ellipse(0, 0.14, 0.058, 0.042, 0, 0, 7); x.fill(); x.restore(); x.stroke(p); }
  else if (t === "grin") { const p = P((q) => { q.moveTo(-0.15, -0.03); q.quadraticCurveTo(0, 0.005, 0.15, -0.03); q.bezierCurveTo(0.135, 0.1, 0.06, 0.13, 0, 0.13); q.bezierCurveTo(-0.06, 0.13, -0.135, 0.1, -0.15, -0.03); q.closePath(); }, "#5A1522"); x.save(); x.clip(p); x.fillStyle = "#EE7F8C"; x.beginPath(); x.ellipse(0, 0.13, 0.07, 0.045, 0, 0, 7); x.fill(); x.fillStyle = "#FFFFFF"; x.fillRect(-0.2, -0.06, 0.4, 0.085); x.lineWidth = 0.008; for (let i = -3; i <= 3; i++) { x.beginPath(); x.moveTo(i * 0.04, -0.05); x.lineTo(i * 0.04, 0.025); x.stroke(); } x.beginPath(); x.moveTo(-0.2, 0.025); x.lineTo(0.2, 0.025); x.stroke(); x.restore(); x.lineWidth = 0.024; x.stroke(p); }
  else if (t === "shout") { const p = P((q) => { q.moveTo(-0.1, -0.02); q.quadraticCurveTo(0, -0.045, 0.1, -0.02); q.quadraticCurveTo(0.15, 0.075, 0.125, 0.15); q.quadraticCurveTo(0, 0.19, -0.125, 0.15); q.quadraticCurveTo(-0.15, 0.075, -0.1, -0.02); q.closePath(); }, "#5A1522"); x.save(); x.clip(p); x.fillStyle = "#EE7F8C"; x.beginPath(); x.ellipse(0, 0.14, 0.07, 0.05, 0, 0, 7); x.fill(); x.fillStyle = "#FFFFFF"; x.fillRect(-0.2, -0.06, 0.4, 0.07); x.fillRect(-0.2, 0.138, 0.4, 0.06); x.lineWidth = 0.008; for (let i = -3; i <= 3; i++) { x.beginPath(); x.moveTo(i * 0.036, -0.05); x.lineTo(i * 0.036, 0.01); x.stroke(); } x.restore(); x.lineWidth = 0.024; x.stroke(p); }
  else { x.beginPath(); x.moveTo(-0.08, 0.002); x.quadraticCurveTo(0, -0.008, 0.08, 0.002); x.stroke(); }
  x.restore();
}
/** the overlay in face coordinates (D, origin = head centre, y down), the same frame as the kit's face canvas; px = canvas size */
export function drawOverlay(look: Look, ex: Extras, face: Face, brows: Face["brows"], dx: number, dy: number, comp: number, f: number, px: number, headSeed = 0, dist = 8): HTMLCanvasElement {
  const c = document.createElement("canvas"); c.width = c.height = px; const x = c.getContext("2d")!, k = px / OV, seed = ex.seed ?? 0;
  x.translate(px / 2, px / 2); x.scale(k, k); x.lineCap = "round"; x.lineJoin = "round";
  const ey = (face.eyesY ?? 0) + dy, sep = 0.285 * comp, mx = 1.2 * dx;
  const inHead = (fn: () => void) => { x.save(); x.beginPath(); x.ellipse(0, 0, RX, RY, 0, 0, 7); x.clip(); fn(); x.restore(); };
  if ((ex.blush ?? 0) > 0) inHead(() => { for (const s of [-1, 1]) { x.globalAlpha = 0.5 * ex.blush!; x.fillStyle = "#FF8FA3"; x.beginPath(); x.ellipse(dx + s * (sep / 2 + 0.09), ey + 0.1, 0.085 * comp, 0.042, 0, 0, 7); x.fill(); } });
  // the big laughing grin: under the moustache when there is one
  const g = ex.grin ?? 0, st = look.stache;
  if (g > 0) inHead(() => { const w = 0.39 * comp * (0.72 + 0.28 * g), top = st ? 0.238 : 0.085, d = (st ? 0.142 : 0.255) * g + 0.03; x.save(); x.translate(mx, top + dy * 1.1);
    const p = new Path2D(); p.moveTo(-w / 2, -0.03); p.quadraticCurveTo(0, 0.02, w / 2, -0.03); p.bezierCurveTo(w * 0.44, d * 0.72, w * 0.22, d * 1.05, 0, d * 1.05); p.bezierCurveTo(-w * 0.22, d * 1.05, -w * 0.44, d * 0.72, -w / 2, -0.03); p.closePath();
    x.fillStyle = "#5A1522"; x.fill(p); x.save(); x.clip(p);
    x.fillStyle = "#EE7F8C"; x.beginPath(); x.ellipse(0, d * 1.04, w * 0.31, d * 0.44, 0, 0, 7); x.fill(); x.fillStyle = "rgba(255,255,255,0.35)"; x.beginPath(); x.ellipse(-w * 0.07, d * 0.78, w * 0.07, d * 0.06, -0.3, 0, 7); x.fill();
    const th = st ? 0.04 : 0.075; x.fillStyle = "#FFFFFF"; const teeth = new Path2D(); teeth.moveTo(-w / 2, -0.06); teeth.lineTo(w / 2, -0.06); teeth.lineTo(w / 2, 0.005); teeth.quadraticCurveTo(0, th + 0.025, -w / 2, 0.005); teeth.closePath(); x.fill(teeth); x.strokeStyle = "#3A1A22"; x.lineWidth = 0.009; x.stroke(teeth);
    for (let i = 1; i < 8; i++) { const u = i / 4 - 1, tx = (u * w) / 2; x.beginPath(); x.moveTo(tx, -0.04); x.lineTo(tx, 0.002 + 0.048 * (1 - u * u)); x.stroke(); }
    if (d > 0.18) { x.fillStyle = "#FFFFFF"; x.beginPath(); x.ellipse(0, d * 1.08, w * 0.2, 0.022, 0, Math.PI, 0); x.fill(); } x.restore();
    x.strokeStyle = "#2B1820"; x.lineWidth = 0.026; x.stroke(p); x.lineWidth = 0.014; for (const s of [-1, 1]) { x.beginPath(); x.moveTo(s * (w / 2 + 0.004), -0.062); x.quadraticCurveTo(s * (w / 2 + 0.04), -0.028, s * (w / 2 + 0.012), 0.004); x.stroke(); } x.restore(); });
  if (look.cap === "flyer" && look.hair) drawHelmet(x, dx, look.hair);
  if (look.hair && look.cap !== "flyer") { if (look.hair.bald || look.cap === "sailor") sideHair(x, look.hair.color); else if (look.own) drawHairFit(x, dx, dy, look.hair, headSeed, dist); else drawHair(x, dx, look.hair); }
  if (ex.goggles !== undefined || look.cap === "flyer") drawGoggles(x, dx, ey, sep, comp, ex.goggles ?? 0);
  const eyes = ex.eyes ?? (look.own ? (face.eyes === "arc" ? "happy" : "dot") : undefined), mouth = ex.mouth ?? (look.own ? (face.mouth === "smirk" ? "smirk" : "line") : st ? "line" : undefined), br = brows ?? { ang: 0, height: 0.02 };
  if (eyes) for (const s of [-1, 1]) { x.save(); x.translate(dx + (s * sep) / 2, ey); x.scale(comp, 1); x.fillStyle = "#2B1820"; x.strokeStyle = "#2B1820";
    // always wide open: a whole round pupil under a thin raised lid; nobody blinks
    if (eyes === "dot") { x.save(); if (ex.gaze) { x.fillStyle = "#FFFFFF"; x.lineWidth = 0.017; x.beginPath(); x.ellipse(0, 0.004, 0.08, 0.086, 0, 0, 7); x.fill(); x.stroke(); x.fillStyle = "#2B1820"; x.translate(0.034 * ex.gaze[0], 0.026 * ex.gaze[1]); x.scale(0.86, 0.8); } x.beginPath(); x.ellipse(0, 0.008, 0.05, 0.068, 0, 0, 7); x.fill(); x.fillStyle = "#FFFFFF"; x.beginPath(); x.arc(-0.014, -0.02, 0.0185, 0, 7); x.fill(); x.beginPath(); x.arc(0.018, 0.034, 0.008, 0, 7); x.fill(); x.restore(); x.lineWidth = 0.017; x.beginPath(); x.moveTo(-0.074, -0.062); x.quadraticCurveTo(0, -0.108, 0.074, -0.062); x.stroke(); }
    else if (eyes === "wide") { x.fillStyle = "#FFFFFF"; x.lineWidth = 0.02; x.beginPath(); x.ellipse(0, 0, 0.088, 0.098, 0, 0, 7); x.fill(); x.stroke(); x.fillStyle = "#2B1820"; x.beginPath(); x.arc(0, -0.01, 0.034, 0, 7); x.fill(); x.fillStyle = "#FFFFFF"; x.beginPath(); x.arc(-0.011, -0.021, 0.011, 0, 7); x.fill(); }
    else if (eyes === "down") { x.fillStyle = "#FFFFFF"; x.lineWidth = 0.02; x.beginPath(); x.ellipse(0, 0.005, 0.072, 0.08, 0, 0, 7); x.fill(); x.stroke(); x.fillStyle = "#2B1820"; x.beginPath(); x.arc(0.0, 0.042, 0.034, 0, 7); x.fill(); x.fillStyle = "#FFFFFF"; x.beginPath(); x.arc(-0.01, 0.032, 0.01, 0, 7); x.fill(); }
    else { x.lineWidth = 0.03; x.beginPath(); x.moveTo(-0.078, 0.028); x.quadraticCurveTo(0, -0.07, 0.078, 0.028); x.stroke(); }
    if (!look.brow) { x.translate(0, (eyes === "wide" ? -0.158 : -0.142) - br.height * 0.8); x.rotate(s * br.ang); const p = new Path2D(); p.moveTo(-s * 0.1, 0.02); p.quadraticCurveTo(-s * 0.05, -0.026, s * 0.03, -0.024); p.quadraticCurveTo(s * 0.09, -0.02, s * 0.115, 0.012); p.quadraticCurveTo(s * 0.03, 0.008, -s * 0.1, 0.02); p.closePath(); x.fillStyle = x.strokeStyle = look.hair && look.old ? "#77726E" : "#33241C"; x.lineWidth = 0.012; x.lineJoin = "round"; x.stroke(p); x.fill(p); } x.restore(); }
  if (look.glasses) for (const s of [-1, 1]) { x.strokeStyle = "#2B1820"; x.lineWidth = 0.018; x.beginPath(); x.ellipse(dx + (s * sep) / 2, ey, 0.118 * comp, 0.112, 0, 0, 7); x.stroke(); if (s > 0) { x.beginPath(); x.moveTo(dx - 0.026 * comp, ey - 0.01); x.quadraticCurveTo(dx, ey - 0.03, dx + 0.026 * comp, ey - 0.01); x.stroke(); } }
  if (mouth && !(g > 0)) { x.save(); x.translate(mx, (st ? 0.262 : 0.215) + dy); x.scale(comp, 1); if (st && (mouth === "gape" || mouth === "shout")) x.scale(0.95, 0.8); drawMouth(x, mouth, face.mouthTilt ?? 0, ex.open); if (!st && (mouth === "smirk" || mouth === "line")) { x.strokeStyle = "#2B1820"; x.lineWidth = 0.013; x.beginPath(); x.moveTo(-0.028, 0.072); x.quadraticCurveTo(0, 0.082, 0.028, 0.072); x.stroke(); } x.restore(); }
  if (look.old) inHead(() => { x.strokeStyle = "rgba(60,44,60,0.75)"; x.lineWidth = 0.009; for (const s of [-1, 1]) { x.save(); x.translate(dx + (s * sep) / 2, ey); x.scale(comp, 1); x.beginPath(); x.moveTo(-0.055, 0.112); x.quadraticCurveTo(0, 0.135, 0.055, 0.112); x.stroke(); for (const k of [-0.03, 0.012]) { x.beginPath(); x.moveTo(s * 0.115, k * 0.7); x.lineTo(s * 0.15, k * 1.6); x.stroke(); } x.restore(); } });
  if (st) inHead(() => drawStache(x, mx, 0.13 + dy * 1.1, comp));
  // bushy brows (white with an ink edge) replace the kit's strokes
  let browTop = ey - 0.13;
  if (brows) { const hw = 0.095 * (look.brow?.w ?? 1), th = 0.024 * (look.brow?.w ?? 1); browTop = ey - 0.118 - brows.height - Math.abs(Math.sin(brows.ang)) * hw - (look.brow ? 0.05 : 0.02);
    if (look.brow) for (const s of [-1, 1]) { x.save(); x.translate(dx + (s * sep) / 2, ey - 0.122 - brows.height); x.scale(comp, 1); x.rotate(s * brows.ang); const p = new Path2D(); p.moveTo(-hw, 0.012); p.quadraticCurveTo(-hw * 0.6, -th * 1.5, 0, -th * 1.6); p.quadraticCurveTo(hw * 0.6, -th * 1.5, hw, 0.012); p.quadraticCurveTo(hw * 0.5, th * 0.7, 0, th * 0.55); p.quadraticCurveTo(-hw * 0.5, th * 0.7, -hw, 0.012); p.closePath(); inked(x, p, look.brow.fill, 0.013); x.restore(); } }
  if (look.cap === "sailor") drawSailorHat(x, dx, ex.hatHop ?? 0);
  if (look.cap === "admiral") {   // grey hair at the temples, then the cap; the visor stops above the current brows
    if (ex.capHeld) drawHair(x, dx, { color: "#C9CDD8", hi: "#F4F6FB" }); else sideHair(x, "#D7DBE6");
    if (ex.capHeld) { x.save(); x.translate(ex.capHeld[0], ex.capHeld[1] - 0.45); x.rotate(ex.capHeld[2]); x.translate(0, 0.45); drawCap(x, 0, -0.15, 0); x.restore(); }   // both hands hold it (scene 13 only)
    else drawCap(x, dx, Math.min(-0.205, browTop - 0.022), ex.hatHop ?? 0); }
  // tears: two jets squirting sideways in arcs, a stream and drops down the cheeks
  const T = ex.tears ?? 0;
  if (T > 0) for (const s of [-1, 1]) { const cx = dx + s * (sep / 2 + 0.09 * comp), cy = ey + 0.01;
    x.save(); x.globalAlpha = 0.95; inHead(() => { const p = new Path2D(); p.moveTo(cx - s * 0.02, cy + 0.03); p.quadraticCurveTo(cx + s * 0.02, cy + 0.15 * T, cx - s * 0.0, cy + 0.23 * T); p.quadraticCurveTo(cx - s * 0.05, cy + 0.14 * T, cx - s * 0.05, cy + 0.03); p.closePath(); x.fillStyle = TEAR; x.strokeStyle = TEAR_D; x.lineWidth = 0.016; x.stroke(p); x.fill(p); }); x.restore();
    for (let i = 0; i < 6; i++) { const u = (((f + seed * 3.7 + s * 2.1) / 15 + i / 6) % 1 + 1) % 1, vx = 0.9 + 0.22 * Math.sin(i * 2.3 + seed), vy = 0.55 + 0.2 * Math.cos(i * 1.7);
      drop(x, cx + s * vx * u * 0.52 * T, cy - vy * u * 0.4 + 1.1 * u * u * 0.44, (0.026 + 0.014 * (1 - u)) * (0.6 + 0.4 * T), Math.atan2(-vy + 2.2 * u, s * vx) + Math.PI / 2, Math.min(1, (1 - u) * 3) * Math.min(1, u * 8)); }
    const v = (((f + seed * 5 + (s > 0 ? 7 : 0)) / 18) % 1 + 1) % 1; drop(x, cx - s * 0.012, cy + 0.08 + 0.3 * v, 0.024, 0, Math.min(1, (1 - v) * 3)); }
  if ((ex.sweat ?? 0) > 0) drop(x, dx + 0.36 * comp, -0.14 + 0.1 * ((f % 40) / 40), 0.04, 0.1, ex.sweat!);
  return c;
}

// ---------------------------------------------------------------- hands, cuffs, finger ----
const HAND_R = 0.115, HAND_INK = 0.035;
type Kit = { white: THREE.Material; ink: THREE.Material; ball: THREE.BufferGeometry; cyl: THREE.BufferGeometry; caps: THREE.BufferGeometry; col: (c: string) => THREE.Material };
const kits = new Map<string, Kit>();
const kitOf = (light: V3): Kit => { const key = light.join(","); let h = kits.get(key); if (!h) { const m = new Map<string, THREE.Material>();
  h = { white: paintMat({ color: "#FFFFFF", shade: [0.88, 0.86, 0.94], bright: 0.02, rim: 0, paint: 0.3, light }), ink: inkMat(INK, THREE.BackSide), ball: new THREE.SphereGeometry(1, 28, 18), cyl: new THREE.CylinderGeometry(1, 1, 1, 24), caps: new THREE.CapsuleGeometry(1, 2.2, 8, 16),
    col: (c) => { let q = m.get(c); if (!q) { q = paintMat({ color: c, shade: [0.82, 0.77, 0.82], bright: 0.06, rim: 0.16, paint: 0.3, light }); m.set(c, q); } return q; } }; kits.set(key, h); } return h; };
/** white skin and ink of the hands, for fingers made elsewhere (lib/grip.ts) */
export const handKit = (light: V3) => { const k = kitOf(light); return { white: k.white, ink: k.ink }; };
const UP = new THREE.Vector3(0, 1, 0), legInk = inkMat(INK);
/** the outline of a hand ball: only the bowl of the hull that lies behind the ball (seen from the camera), without its last hair-thin rim.
 *  Same outer size as the full hull; where a hand sinks into a coat the full hull's rim showed as a broken, dotted ring. */
const RIM = 0.17, bowl = new THREE.SphereGeometry(1 / Math.sqrt(1 - RIM * RIM), 72, 16, 0, Math.PI * 2, 0, Math.PI / 2 - Math.asin(RIM));
const outline = (g: THREE.Group, ink: THREE.Material, p: THREE.Vector3, s: [number, number, number], cam: V3) => { const o = new THREE.Group(), m = new THREE.Mesh(bowl, ink), v = p.clone().sub(new THREE.Vector3(...cam)); o.position.copy(p); o.scale.set(...s); m.quaternion.setFromUnitVectors(UP, v.divide(o.scale).normalize()); o.add(m); g.add(o); };
/** legs through given knees and ankles, and shoes flat on the floor (the kit's own leg strokes are children 8–13, its hook feet 14–19) */
function legsAndShoes(g: THREE.Group, env: Env, pose: Pose3, ex: Extras) {
  const jt = g.userData.joints; if (!jt || (!ex.legs && !ex.shoes)) return; const h = kitOf(env.light), trash = g.userData.trash as { dispose: () => void }[];
  if (ex.legs) { for (let i = 8; i < 14; i++) g.children[i].visible = false;
    for (const S of ["R", "L"] as const) { const hip = jt[`hip${S}`] as THREE.Vector3, [k, a] = ex.legs[S].map((q) => new THREE.Vector3(...q)), r = 0.13, u = hip.clone().sub(k).normalize(), w = a.clone().sub(k).normalize(), p = k.clone().addScaledVector(u, r), q = k.clone().addScaledVector(w, r), m = k.clone().multiplyScalar(0.5).add(p.clone().add(q).multiplyScalar(0.25)), cv = new THREE.CatmullRomCurve3([hip.clone(), hip.clone().lerp(p, 0.5), p, m, q, q.clone().lerp(a, 0.5), a], false, "centripetal"), t = new THREE.TubeGeometry(cv, 48, 0.036, 12); trash.push(t); g.add(new THREE.Mesh(t, legInk)); jt[`knee${S}`] = k; jt[`ankle${S}`] = a; jt[`toe${S}`] = a.clone().add(new THREE.Vector3(Math.sin(ex.legs.heading), 0, Math.cos(ex.legs.heading)).multiplyScalar(0.2)); } }
  if (ex.shoes) { for (let i = 14; i < 20; i++) g.children[i].visible = false;
    for (const S of ["R", "L"] as const) { const a = jt[`ankle${S}`] as THREE.Vector3, t = (jt[`toe${S}`] as THREE.Vector3).clone().sub(a), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), t.clone().normalize()), c = a.clone().addScaledVector(t.normalize(), 0.075); c.y += 0.036;
      const add = (geo: THREE.BufferGeometry, m: THREE.Material, s: V3, y = 0) => { const o = new THREE.Mesh(geo, m); o.position.copy(c); o.position.y += y; o.scale.set(...s); o.quaternion.copy(q); g.add(o); }; add(h.ball, h.col(ex.shoes), [0.098, 0.07, 0.17]); add(h.ball, h.ink, [0.12, 0.092, 0.192]); } }
}
function handsAndCuffs(g: THREE.Group, env: Env, m: Member, ex: Extras) {
  const jt = g.userData.joints; if (!jt) return; const h = kitOf(env.light);
  const balls = g.children.filter((c) => { const q = c as THREE.Mesh; return q.isMesh && Math.abs(q.scale.x - 0.08) < 0.03 && Math.abs(q.scale.x - q.scale.y) < 1e-6 && (q.position.distanceTo(jt.handR) < 1e-4 || q.position.distanceTo(jt.handL) < 1e-4); }) as THREE.Mesh[];
  const add = (geo: THREE.BufferGeometry, mat: THREE.Material, p: THREE.Vector3, s: [number, number, number], q?: THREE.Quaternion) => { const o = new THREE.Mesh(geo, mat); o.position.copy(p); o.scale.set(...s); if (q) o.quaternion.copy(q); g.add(o); return o; };
  if (ex.sleeves) { // thick jacket sleeves: shoulder, bent elbow, cuff (the kit's line arms are hidden: tube + two end balls each)
    const u = m.uniform, coat = h.col(u.coat ?? "#CDAE6E"), trash = g.userData.trash as { dispose: () => void }[]; for (let i = 2; i < 8; i++) g.children[i].visible = false;
    for (const S of ["R", "L"] as const) { const sh = jt[`shoulder${S}`] as THREE.Vector3, ha = jt[`hand${S}`] as THREE.Vector3, ot = jt[S === "R" ? "shoulderL" : "shoulderR"] as THREE.Vector3, ax = ha.clone().sub(sh), d = ax.length(); ax.divideScalar(d);
      const out = sh.clone().sub(ot).normalize().multiplyScalar(0.55).add(new THREE.Vector3(0, -0.6, 0)); out.addScaledVector(ax, -out.dot(ax)).normalize(); const el = sh.clone().lerp(ha, 0.52).addScaledVector(out, Math.min(0.34, Math.sqrt(Math.max(0.01, 0.62 * 0.62 - (d / 2) ** 2)))); jt[`elbow${S}`] = el;
      const end = ha.clone().addScaledVector(ha.clone().sub(el).normalize(), -HAND_R - 0.1), cv = new THREE.CatmullRomCurve3([sh, sh.clone().lerp(el, 0.55).addScaledVector(out, 0.035), el, end], false, "centripetal"), N = 30;
      const tube = (extra: number) => { const t = new THREE.TubeGeometry(cv, N, 1, 20), p = t.attributes.position, c = new THREE.Vector3(), v = new THREE.Vector3(); for (let i = 0; i <= N; i++) { cv.getPointAt(i / N, c); const w = i / N, rr = 0.142 - 0.038 * w + 0.008 * Math.sin(w * 19) * (1 - w) + extra; for (let j = 0; j <= 20; j++) { const k = i * 21 + j; v.fromBufferAttribute(p, k).sub(c).multiplyScalar(rr).add(c); p.setXYZ(k, v.x, v.y, v.z); } } trash.push(t); return t; };
      g.add(new THREE.Mesh(tube(0), coat), new THREE.Mesh(tube(0.03), h.ink)); add(h.ball, coat, sh, [0.142, 0.142, 0.142]); add(h.ball, h.ink, sh, [0.172, 0.172, 0.172]); } }
  for (const b of balls) {
    const isR = b.position.distanceTo(jt.handR) < 1e-4, hand = b.position.clone(), dir = hand.clone().sub(isR ? jt.elbowR : jt.elbowL).normalize(), s = HAND_R, c = hand.clone().addScaledVector(dir, ex.sleeves || ex.grip ? 0 : s * 0.35);
    b.material = h.white; b.geometry = h.ball; b.position.copy(c); b.scale.set(s, s * 0.92, s); b.renderOrder = 1;
    outline(g, h.ink, c, [s + HAND_INK, s * 0.92 + HAND_INK, s + HAND_INK], env.cam);
    const tgt = isR ? ex.pointR : ex.pointL;
    if (tgt) { // a clear pointing finger towards the target
      const d = new THREE.Vector3(...tgt).sub(c).normalize(), fin = ex.finger, r = fin ? 0.027 : 0.043, l = fin ? 0.05 * fin : r * 1.25, w = fin ? 0.02 : 0.028, p = c.clone().addScaledVector(d, fin ? s + 0.12 * fin - 2.1 * l : s * 1.35), q = new THREE.Quaternion().setFromUnitVectors(UP, d);   // `finger` = the slim one: half a hand long
      add(h.caps, h.white, p, [r, l, r], q); add(h.caps, h.ink, p, [r + w, l + w * 0.6, r + w], q); }
    const side = new THREE.Vector3().crossVectors(dir, UP); if (side.lengthSq() < 1e-4) side.set(1, 0, 0); side.normalize().multiplyScalar(isR ? -1 : 1);
    const tp = c.clone().addScaledVector(side, s * 0.8).addScaledVector(dir, -s * 0.1), ts = s * 0.42, thumb = !ex.grip && ex.noThumb !== (isR ? "R" : "L"); if (thumb) add(h.ball, h.white, tp, [ts, ts, ts]); if (thumb) outline(g, h.ink, tp, [ts + HAND_INK * 0.8, ts + HAND_INK * 0.8, ts + HAND_INK * 0.8], env.cam);
    if (ex.sleeves) { const v = new THREE.Vector3(...env.cam).sub(c).normalize(), rt = new THREE.Vector3().crossVectors(UP, v).normalize(), up = new THREE.Vector3().crossVectors(v, rt); for (const i of [-1, 0, 1]) { const o = v.clone().multiplyScalar(0.8).addScaledVector(rt, i * 0.3).addScaledVector(up, -0.42).normalize(); add(h.caps, inkMat(INK), c.clone().add(new THREE.Vector3(o.x * s, o.y * s * 0.92, o.z * s)), [0.0065, 0.013, 0.0065], new THREE.Quaternion().setFromUnitVectors(UP, up)); } }   // finger creases
    // sleeve cuff in the coat's colour with the rank stripes
    const u = m.uniform, coat = u.coat ?? { navy: "#2B4C8E", army: "#CDAE6E", leather: "#8A5530", sailor: "#F4F6FB", suit: "#6E5A48" }[u.t], q = new THREE.Quaternion().setFromUnitVectors(UP, dir), L = ex.sleeves ? 0.13 : 0.2, r = ex.sleeves ? 0.122 : 0.078, p0 = hand.clone().addScaledVector(dir, -L / 2 - (ex.sleeves ? 0.075 : 0.02));
    add(h.cyl, h.col(coat), p0, [r, L, r], q); add(h.cyl, h.ink, p0, [r + 0.028, L + 0.04, r + 0.028], q);
    const n = u.t === "navy" ? u.rank ?? 2 : 1, gold = { navy: "#FFD34D", army: "#8A6A34", leather: "#4A2C1A", sailor: "#2B4C8E", suit: "#FFFFFF" }[u.t];
    for (let i = 0; i < n; i++) add(h.cyl, h.col(gold), p0.clone().addScaledVector(dir, L / 2 - 0.045 - i * 0.042), [r + 0.006, i === 0 && u.t === "navy" ? 0.034 : 0.02, r + 0.006], q);
  }
}

/** a kit character with this short's uniform, hands and face overlay. pxPerD = screen pixels per D at the head (overlay sharpness) */
export function buildMember(m: Member, pose: Pose3, env: Env, f: number, over: Extras = {}, pxPerD = 400): THREE.Group {
  const own = !!m.look.brow || !!m.look.own, brows = pose.face.brows, face: Face = own ? { ...pose.face, brows: null, ...(m.look.stache ? { mouth: "line" as const, mouthScale: 0.001 } : {}) } : pose.face;
  const g = buildCharacter({ ...pose, face }, m.style, env);
  (g.children[0] as THREE.Mesh).material = uniformMat(m.uniform, env.light); legsAndShoes(g, env, pose, over); handsAndCuffs(g, env, m, over);
  const faceMesh = g.children.find((c) => c.renderOrder === 5) as THREE.Mesh | undefined;
  if (faceMesh) { if (m.look.own || over.eyes) faceMesh.visible = false;
    const jt = g.userData.joints, toCam = new THREE.Vector3(...env.cam).sub(jt.head).normalize(), headTurn = pose.head?.turn ?? pose.turn; let rel = headTurn - Math.atan2(toCam.x, toCam.z); rel = Math.atan2(Math.sin(rel), Math.cos(rel));
    const a = Math.abs(rel), slide = 0.5 * Math.sin(Math.min(a, Math.PI / 3)), comp = Math.max(0.3, 1 - 0.5 * Math.min(1, Math.sin(Math.min(a, Math.PI / 2))));
    const px = Math.min(2048, Math.max(512, Math.ceil((pxPerD * OV * 1.15) / 256) * 256));
    const t = new THREE.CanvasTexture(drawOverlay(m.look, over, pose.face, brows, (Math.sign(rel) * slide) / 2, pose.head?.faceY ?? 0, comp, f, px, seedOf(m.style), new THREE.Vector3(...env.cam).distanceTo(jt.head))); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    const mat = new THREE.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false, depthWrite: false }), pl = new THREE.Mesh(new THREE.PlaneGeometry(OV, OV), mat);
    pl.position.copy(faceMesh.position).addScaledVector(toCam, 0.004 * faceMesh.scale.x); pl.quaternion.copy(faceMesh.quaternion); pl.scale.copy(faceMesh.scale); pl.renderOrder = 6; g.add(pl);
    (g.userData.trash as { dispose: () => void }[]).push(t, mat, pl.geometry);
  }
  return g;
}
