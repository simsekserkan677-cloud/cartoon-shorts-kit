// Morgan short · things in a hand. The origin is the middle of the hand ball: the ball is drawn after the thing and lies on its edge.
import { curve, dark, dot, INK, light, oval, rng, rrect, shape, soft, stroke, type Ctx } from "./pen";
export type PropKind = "card" | "card1" | "card2" | "card3" | "cardBack" | "coin" | "ring" | "clip" | "paddle" | "paddleL" | "mic" | "camera" | "wheel" | "key" | "tissue";
const grad = (c: Ctx, x: number, y0: number, y1: number, a: string, b: string) => { const g = c.createLinearGradient(x, y0, x, y1); g.addColorStop(0, a); g.addColorStop(1, b); return g; };
/** the lottery card: own design, no real brand */
export const card = (c: Ctx, o: { open?: number } = {}) => {
  const W = 46, H = 31; c.save(); c.translate(-W / 2, -H - 3); const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, "#FFD34A"); g.addColorStop(0.55, "#FF9A3C"); g.addColorStop(1, "#E8486A"); rrect(c, 0, 0, W, H, 3, g, 2.6); c.save(); c.beginPath(); c.roundRect(1, 1, W - 2, H - 2, 2); c.clip();
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; c.beginPath(); c.moveTo(W / 2, 12); c.lineTo(W / 2 + 50 * Math.cos(a), 12 + 50 * Math.sin(a)); c.lineTo(W / 2 + 50 * Math.cos(a + 0.24), 12 + 50 * Math.sin(a + 0.24)); c.fillStyle = "rgba(255,255,255,.2)"; c.fill(); } c.restore();
  c.fillStyle = "#6A1236"; c.font = "900 4.5px Montserrat, sans-serif"; c.textAlign = "center"; c.fillText("LUCKY SCRATCH", W / 2, 8);
  for (let i = 0; i < 3; i++) { const x = 4 + i * 13.3, op = (o.open ?? 0) > i; rrect(c, x, 11.6, 11.4, 11.4, 2, op ? "#FFFBEA" : grad(c, 0, 11, 23, "#E6E8EE", "#9AA0AE"), 1.4); if (op) { c.fillStyle = "#1E8A4C"; c.font = "900 8px Montserrat, sans-serif"; c.fillText("$", x + 5.7, 20.2); } else for (const k of [2.4, 5.2, 8]) stroke(c, [[x + k, 21], [x + k + 2, 13.6]], 0.8, "rgba(255,255,255,.75)"); }
  rrect(c, 4, 25.2, W - 8, 3.4, 1.4, "#FFF1C4"); c.restore();
};
export const drawProp = (c: Ctx, k: PropKind) => {
  c.save(); c.lineJoin = c.lineCap = "round";
  if (k === "card") card(c);
  if (k === "card1" || k === "card2" || k === "card3") card(c, { open: Number(k[4]) }); // fields scratched open
  if (k === "cardBack") { rrect(c, -23, -34, 46, 31, 3, "#F4EBDC", 2.6); for (const y of [-28, -24, -20, -16, -12]) stroke(c, [[-18, y], [y < -14 ? 18 : 4, y]], 1.2, "#C9B9A4"); }
  if (k === "coin") { dot(c, 0, -10.5, 6.6, "#E9C04A", 2.2); dot(c, 0, -10.5, 4.3, "#F8DE86", 1, "#A87B1C"); }
  if (k === "ring") { // an open box, the hinge at the back
    shape(c, [[-14, -11, 1], [-13, -28], [0, -31], [13, -28], [14, -11, 1]], grad(c, 0, -31, -11, "#7A2140", "#4E1028"), 2.6); shape(c, [[-10.4, -13, 1], [-9.8, -25], [0, -27.4], [9.8, -25], [10.4, -13, 1]], "#F6EDE6", 1.4); rrect(c, -15, -12, 30, 13, 3.4, grad(c, 0, -12, 1, "#8E2A4C", "#561430"), 2.6); oval(c, 0, -11, 11, 2.6, "#F6EDE6", 1.2);
    c.beginPath(); c.ellipse(0, -14, 5, 5.4, 0, Math.PI * 0.95, Math.PI * 2.05); c.strokeStyle = INK; c.lineWidth = 3.8; c.stroke(); c.strokeStyle = "#F0C552"; c.lineWidth = 2; c.stroke(); shape(c, [[-4, -21.6, 1], [-2.2, -24, 1], [2.2, -24, 1], [4, -21.6, 1], [0, -17.6, 1]], "#CDF2FF", 1.4); for (const [x, y, l] of [[9, -30, 3.4], [-9.4, -31, 2.4]]) { stroke(c, [[x - l, y], [x + l, y]], 1.3, "#FFFFFF"); stroke(c, [[x, y - l], [x, y + l]], 1.3, "#FFFFFF"); }
  }
  if (k === "clip") { rrect(c, -20, -50, 40, 52, 3, grad(c, 0, -50, 2, "#A9744A", "#7C4E2E"), 2.8); rrect(c, -16.4, -44, 32.8, 43, 1.5, "#FBFAF5", 1.6); rrect(c, -8, -53, 16, 8, 2.4, "#B9C0C9", 2.2); for (let i = 0; i < 6; i++) stroke(c, [[-12.6, -36 + i * 5], [i % 3 === 2 ? 2 : 12.4, -36 + i * 5]], 1.3, "#9AA5B4"); stroke(c, [[-12, -6], [-7, -6], [-5, -11], [-2, -2.6], [1, -6], [12, -6]], 1.5, "#C8405A"); }
  if (k === "paddle" || k === "paddleL") { // defibrillator paddle: grip in the hand, the plate below
    rrect(c, -9, -7, 18, 14, 5, "#E2553A", 2.6); rrect(c, -5.6, 5, 11.2, 8, 2, "#3A3F4A", 2); rrect(c, -17, 12, 34, 9, 4, grad(c, 0, 12, 21, "#F2F4F7", "#9BA4B2"), 2.8); stroke(c, [[-11, 15], [11, 15]], 1.4, "#FFFFFF"); dot(c, 11, 8, 2, "#FFE066", 1.2);
  }
  if (k === "mic") { stroke(c, [[0, 14], [0, -16]], 9.6); stroke(c, [[0, 13], [0, -15]], 4.8, "#5A6070"); shape(c, [[-8, -15, 1], [8, -15, 1], [6.4, -7, 1], [-6.4, -7, 1]], "#F2B632", 2); oval(c, 0, -24, 9.4, 11, "#3E434F", 2.8); c.save(); c.beginPath(); c.ellipse(0, -24, 8, 9.6, 0, 0, 7); c.clip(); const r = rng(4); for (let i = 0; i < 90; i++) dot(c, -9 + r() * 18, -35 + r() * 22, 0.75, r() > 0.5 ? "#6B7282" : "#262A33"); c.restore(); }
  if (k === "key") { stroke(c, [[0, -8], [0, -26]], 5.6); stroke(c, [[0, -8], [0, -26]], 2.6, "#C9CED6"); for (const y of [-25, -21]) stroke(c, [[0, y], [5, y]], 3, "#C9CED6"); rrect(c, -6, -12, 12, 11, 4, "#2C5FA8", 2.2); }
  if (k === "tissue") shape(c, [[-7, -4, 1], [-13, -20, 1], [-4, -16, 1], [2, -25, 1], [6, -15, 1], [14, -18, 1], [8, -3, 1]], "#FFFFFF", 2.2);
  if (k === "wheel") { // seen from three quarters; held at its lower rim, the other hand lies on the upper rim 16 to the right and 52 higher
    c.translate(9, -26); c.rotate(0.3); c.beginPath(); c.ellipse(0, 0, 15, 30, 0, 0, 7); c.lineWidth = 10.4; c.strokeStyle = INK; c.stroke(); c.lineWidth = 5; c.strokeStyle = "#7A6E7E"; c.stroke(); for (const y of [-26, 26]) { stroke(c, [[3, 0], [0, y]], 6.4); stroke(c, [[3, 0], [0, y]], 2.6, "#5A5360"); } stroke(c, [[4, 0], [30, 8]], 11); oval(c, 3, 0, 6.6, 9, "#5A5360", 2.6);
  }
  if (k === "camera") { // shoulder camera of the nineties, the lens to the right; the hand is under the front of the body
    c.translate(-30, -26); rrect(c, -34, -20, 70, 34, 5, grad(c, 0, -20, 14, "#5C6472", "#2F3440"), 3); rrect(c, -30, -15, 26, 24, 3, "#262A34", 1.8); rrect(c, 2, -10, 14, 6, 2, "#8B94A3", 1.4); dot(c, 24, -7, 2.4, "#FF4438", 1.2); for (let i = 0; i < 4; i++) stroke(c, [[2, 1 + i * 2.8], [16, 1 + i * 2.8]], 1.1, "#8B94A3");
    rrect(c, 36, -13, 17, 22, 3, "#3B414E", 2.8); rrect(c, 53, -17, 11, 30, 3, "#20232B", 2.8); oval(c, 64.5, -2, 3.4, 12, "#8FC4E8", 1.8); rrect(c, -26, -28, 40, 7, 3, "#3B414E", 2.6); stroke(c, [[-18, -28], [-16, -21]], 4); stroke(c, [[8, -28], [7, -21]], 4); rrect(c, 12, -32, 32, 8, 4, "#4A505E", 2.4); rrect(c, 30, 14, 9, 14, 3, "#2F3440", 2.4); soft(c, [[-30, -16], [34, -16]], 5, "#FFFFFF", 0.22);
  }
  c.restore();
};
void curve; void dark; void light;
