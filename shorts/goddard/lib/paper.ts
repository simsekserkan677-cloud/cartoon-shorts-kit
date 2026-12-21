// Goddard short · PAINTED SURFACES drawn on canvases: newspaper pages, the chalkboard drawings, signs, wallpaper.
// All text is in English (signs that belong to the world). Fonts are loaded before any place is built (assets.fontsReady).
import * as THREE from "three";

const cv = (w: number, h: number) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
export const canvasTex = (c: HTMLCanvasElement, o: { srgb?: boolean; aniso?: number } = {}) => { const t = new THREE.CanvasTexture(c); t.colorSpace = o.srgb === false ? THREE.NoColorSpace : THREE.SRGBColorSpace; t.anisotropy = o.aniso ?? 8; return t; };
const rnd = (s: number) => { let x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

/** fake body text: grey word blocks in justified lines */
function columns(x: CanvasRenderingContext2D, x0: number, y0: number, w: number, h: number, n: number, seed: number, lineH = 11) {
  const gap = 14, cw = (w - gap * (n - 1)) / n;
  x.fillStyle = "rgba(40,36,34,0.55)";
  for (let c = 0; c < n; c++) {
    const cx = x0 + c * (cw + gap);
    for (let y = y0, i = 0; y < y0 + h; y += lineH, i++) {
      let px = cx, k = 0;
      if (rnd(seed + c * 91 + i * 7) < 0.06) continue; // paragraph gap
      while (px < cx + cw - 6) { const ww = 8 + rnd(seed + c * 13 + i * 17 + k * 3) * 30; x.fillRect(px, y, Math.min(ww, cx + cw - px), lineH * 0.45); px += ww + 4; k++; }
    }
    if (c < n - 1) { x.fillStyle = "rgba(30,26,24,0.5)"; x.fillRect(cx + cw + gap / 2 - 0.5, y0, 1, h); x.fillStyle = "rgba(40,36,34,0.55)"; }
  }
}
export type Page = { masthead?: string; date?: string; headline: string[]; sub?: string; seed?: number; photo?: "rocket" | "moon" | "none"; tint?: string; correction?: boolean; modern?: boolean };
/** a broadsheet front page, 1000 × 1400 px (about 0.38 × 0.53 m) */
export function newspaper(p: Page): HTMLCanvasElement {
  const W = 1000, H = 1400, c = cv(W, H), x = c.getContext("2d")!, s = p.seed ?? 1;
  x.fillStyle = p.tint ?? "#EFE8D6"; x.fillRect(0, 0, W, H);
  // paper grain and a soft yellowing toward the edges
  for (let i = 0; i < 2500; i++) { x.fillStyle = `rgba(120,100,70,${0.04 * rnd(s + i)})`; x.fillRect(rnd(s * 3 + i) * W, rnd(s * 7 + i) * H, 2, 2); }
  const g = x.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.75); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(150,110,50,0.16)"); x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.fillStyle = "#1B1716"; x.textAlign = "center"; x.textBaseline = "alphabetic";
  if (!p.modern) { x.font = "120px Fraktur"; x.fillText(p.masthead ?? "The Times", W / 2, 140); }
  else { x.font = "900 104px Playfair"; x.fillText(p.masthead ?? "THE TIMES", W / 2, 130); }
  x.fillRect(40, 168, W - 80, 4); x.fillRect(40, 210, W - 80, 2);
  x.font = "26px OldStd"; x.fillText(p.date ?? "NEW YORK, TUESDAY, JANUARY 13, 1920", W / 2, 199);
  let y = 300;
  for (const l of p.headline) { x.font = `900 ${p.correction ? 64 : 92}px Playfair`; const m = x.measureText(l).width, k = Math.min(1, (W - 90) / m); x.save(); x.translate(W / 2, y); x.scale(k, 1); x.fillText(l, 0, 0); x.restore(); y += p.correction ? 74 : 100; }
  if (p.sub) { x.font = "italic 34px OldStd"; const words = p.sub.split(" "); let line = "", yy = y + 8; for (const w of words) { const t = line ? line + " " + w : w; if (x.measureText(t).width > W - 160) { x.fillText(line, W / 2, yy); yy += 42; line = w; } else line = t; } x.fillText(line, W / 2, yy); y = yy + 30; }
  x.fillRect(40, y, W - 80, 2); y += 22;
  if (p.photo && p.photo !== "none") {   // an engraving-style picture box
    const bx = 60, bw = 440, bh = 380; x.fillStyle = "#DCD3BE"; x.fillRect(bx, y, bw, bh); x.strokeStyle = "#1B1716"; x.lineWidth = 3; x.strokeRect(bx, y, bw, bh);
    x.save(); x.beginPath(); x.rect(bx, y, bw, bh); x.clip(); x.strokeStyle = "rgba(30,26,24,0.35)"; x.lineWidth = 1.5; for (let i = -bh; i < bw; i += 7) { x.beginPath(); x.moveTo(bx + i, y + bh); x.lineTo(bx + i + bh, y); x.stroke(); }
    x.fillStyle = "#EFE8D6";
    if (p.photo === "moon") { x.beginPath(); x.arc(bx + 300, y + 120, 70, 0, Math.PI * 2); x.fill(); }
    x.fillStyle = "#1B1716"; x.save(); x.translate(bx + 150, y + 280); x.rotate(-0.6); x.fillRect(-14, -90, 28, 150); x.beginPath(); x.moveTo(-14, -90); x.lineTo(0, -130); x.lineTo(14, -90); x.fill(); x.fillRect(-30, 40, 16, 30); x.fillRect(14, 40, 16, 30); x.restore(); x.restore();
    columns(x, bx + bw + 24, y, W - 60 - (bx + bw + 24), bh, 1, s + 5); y += bh + 24;
  }
  columns(x, 60, y, W - 120, H - y - 50, 4, s);
  if (p.correction) { // the small correction box at the bottom right
    const bx = W - 400, by = H - 360, bw = 340, bh = 300; x.fillStyle = p.tint ?? "#F3EFE6"; x.fillRect(bx - 10, by - 10, bw + 20, bh + 20); x.strokeStyle = "#1B1716"; x.lineWidth = 3; x.strokeRect(bx, by, bw, bh);
    x.fillStyle = "#1B1716"; x.font = "900 34px Playfair"; x.fillText("A Correction", bx + bw / 2, by + 50);
    x.font = "21px OldStd"; const txt = "It is now definitely established that a rocket can function in a vacuum as well as in an atmosphere. The Times regrets the error.".split(" ");
    let line = "", yy = by + 92; for (const w of txt) { const t = line ? line + " " + w : w; if (x.measureText(t).width > bw - 36) { x.fillText(line, bx + bw / 2, yy); yy += 28; line = w; } else line = t; } x.fillText(line, bx + bw / 2, yy);
  }
  return c;
}
export const pageMat = (p: Page, o: { emissive?: number } = {}) => { const t = canvasTex(newspaper(p)); return new THREE.MeshStandardMaterial({ map: t, roughness: 0.92, side: THREE.DoubleSide, emissive: new THREE.Color("#ffffff"), emissiveMap: t, emissiveIntensity: o.emissive ?? 0.06 }); };

/** chalkboard: green slate with chalk drawings */
export function chalkboard(kind: "moon" | "mock", w = 2048, h = 1024): HTMLCanvasElement {
  const c = cv(w, h), x = c.getContext("2d")!;
  const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, "#2F4A3B"); g.addColorStop(1, "#253D31"); x.fillStyle = g; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 60; i++) { x.fillStyle = `rgba(235,240,230,${0.03 + 0.04 * rnd(i)})`; x.beginPath(); x.ellipse(rnd(i * 3) * w, rnd(i * 5) * h, 80 + 200 * rnd(i * 7), 20 + 50 * rnd(i * 11), rnd(i) * 3, 0, Math.PI * 2); x.fill(); } // old erased smudges
  const chalk = (lw: number, col = "rgba(246,246,238,0.92)") => { x.strokeStyle = col; x.fillStyle = col; x.lineWidth = lw; x.lineCap = "round"; x.lineJoin = "round"; };
  const S = w / 2048;
  if (kind === "moon") {
    // Earth at the bottom left, a dotted path arcing up to the Moon at the top right, a rocket on its way, labels and sums
    chalk(7 * S); x.beginPath(); x.arc(330 * S, 800 * S, 210 * S, 0, Math.PI * 2); x.stroke();
    chalk(5 * S, "rgba(150,210,255,0.85)"); for (const [a, b, r] of [[250, 740, 60], [390, 840, 70], [300, 900, 40]]) { x.beginPath(); x.ellipse(a * S, b * S, r * S, r * 0.6 * S, 0.4, 0, Math.PI * 2); x.stroke(); }
    chalk(8 * S, "rgba(255,240,170,0.95)"); x.beginPath(); x.arc(1730 * S, 230 * S, 150 * S, 0, Math.PI * 2); x.stroke();
    chalk(5 * S, "rgba(255,240,170,0.8)"); for (const [a, b, r] of [[1680, 190, 30], [1780, 280, 22], [1760, 170, 14]]) { x.beginPath(); x.arc(a * S, b * S, r * S, 0, Math.PI * 2); x.stroke(); }
    chalk(6 * S); x.setLineDash([26 * S, 22 * S]); x.beginPath(); x.moveTo(470 * S, 640 * S); x.bezierCurveTo(800 * S, 200 * S, 1300 * S, 120 * S, 1570 * S, 230 * S); x.stroke(); x.setLineDash([]);
    // rocket on the path
    x.save(); x.translate(980 * S, 300 * S); x.rotate(0.95); chalk(7 * S);
    x.beginPath(); x.moveTo(0, -120 * S); x.quadraticCurveTo(45 * S, -60 * S, 40 * S, 70 * S); x.lineTo(-40 * S, 70 * S); x.quadraticCurveTo(-45 * S, -60 * S, 0, -120 * S); x.stroke();
    x.beginPath(); x.moveTo(-40 * S, 20 * S); x.lineTo(-80 * S, 90 * S); x.lineTo(-40 * S, 70 * S); x.moveTo(40 * S, 20 * S); x.lineTo(80 * S, 90 * S); x.lineTo(40 * S, 70 * S); x.stroke();
    x.beginPath(); x.arc(0, -40 * S, 16 * S, 0, Math.PI * 2); x.stroke();
    chalk(6 * S, "rgba(255,190,120,0.9)"); x.beginPath(); x.moveTo(-26 * S, 80 * S); x.quadraticCurveTo(0, 220 * S, 26 * S, 80 * S); x.stroke(); x.beginPath(); x.moveTo(-12 * S, 85 * S); x.quadraticCurveTo(0, 160 * S, 12 * S, 85 * S); x.stroke();
    x.restore();
    chalk(0, "rgba(246,246,238,0.92)"); x.font = `${86 * S}px Chalk`; x.textAlign = "center"; x.fillText("EARTH", 330 * S, 560 * S); x.fillText("MOON", 1730 * S, 470 * S);
    x.font = `${70 * S}px Chalk`; x.textAlign = "left"; x.fillText("v = 11.2 km/s", 700 * S, 820 * S); x.fillText("F = m · a", 700 * S, 920 * S); x.fillText("238,000 miles", 1150 * S, 560 * S);
    chalk(5 * S); x.beginPath(); x.moveTo(1150 * S, 580 * S); x.lineTo(1580 * S, 580 * S); x.stroke();
  } else {
    // the newsroom's mocking doodle: a rocket pushing against "NOTHING", a big cross, MOON MAN
    chalk(9 * S); x.save(); x.translate(620 * S, 560 * S); x.rotate(-0.35);
    x.beginPath(); x.moveTo(0, -200 * S); x.quadraticCurveTo(70 * S, -100 * S, 60 * S, 120 * S); x.lineTo(-60 * S, 120 * S); x.quadraticCurveTo(-70 * S, -100 * S, 0, -200 * S); x.stroke();
    x.beginPath(); x.moveTo(-60 * S, 50 * S); x.lineTo(-120 * S, 160 * S); x.lineTo(-60 * S, 120 * S); x.moveTo(60 * S, 50 * S); x.lineTo(120 * S, 160 * S); x.lineTo(60 * S, 120 * S); x.stroke();
    // a little face on the rocket: X eyes
    for (const s of [-1, 1]) { x.beginPath(); x.moveTo(s * 25 * S - 12 * S, -70 * S); x.lineTo(s * 25 * S + 12 * S, -50 * S); x.moveTo(s * 25 * S + 12 * S, -70 * S); x.lineTo(s * 25 * S - 12 * S, -50 * S); x.stroke(); }
    x.restore();
    chalk(0); x.font = `${120 * S}px Chalk`; x.textAlign = "center"; x.fillText("NEEDS AIR!", 1450 * S, 380 * S);
    x.font = `${150 * S}px Chalk`; x.fillStyle = "rgba(255,225,140,0.95)"; x.fillText("MOON MAN", 1450 * S, 650 * S);
    chalk(10 * S, "rgba(255,120,110,0.9)"); x.beginPath(); x.moveTo(420 * S, 280 * S); x.lineTo(840 * S, 860 * S); x.moveTo(840 * S, 280 * S); x.lineTo(420 * S, 860 * S); x.stroke();
    chalk(7 * S); x.beginPath(); x.moveTo(980 * S, 340 * S); x.quadraticCurveTo(900 * S, 380 * S, 880 * S, 470 * S); x.stroke(); x.beginPath(); x.moveTo(860 * S, 440 * S); x.lineTo(880 * S, 470 * S); x.lineTo(910 * S, 445 * S); x.stroke();
    x.font = `${64 * S}px Chalk`; x.fillStyle = "rgba(246,246,238,0.9)"; x.fillText("ha ha ha", 1450 * S, 860 * S);
  }
  return c;
}

/** a painted sign: bold lettering on a board (emissive so the light does not wash it out) */
export function sign(text: string, o: { w?: number; h?: number; bg?: string; fg?: string; font?: string; border?: string; size?: number } = {}): HTMLCanvasElement {
  const W = o.w ?? 1024, H = o.h ?? 256, c = cv(W, H), x = c.getContext("2d")!;
  x.fillStyle = o.bg ?? "#1F2A24"; x.fillRect(0, 0, W, H);
  if (o.border) { x.strokeStyle = o.border; x.lineWidth = H * 0.06; x.strokeRect(H * 0.06, H * 0.06, W - H * 0.12, H - H * 0.12); }
  x.fillStyle = o.fg ?? "#F2D58A"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = `${o.size ?? Math.round(H * 0.52)}px ${o.font ?? "Oswald"}`;
  const m = x.measureText(text).width, k = Math.min(1, (W * 0.88) / m); x.save(); x.translate(W / 2, H / 2 + H * 0.03); x.scale(k, 1); x.fillText(text, 0, 0); x.restore();
  return c;
}
export const signMesh = (text: string, w: number, h: number, o: Parameters<typeof sign>[1] = {}, glow = 0.55) => {
  const t = canvasTex(sign(text, { ...o, w: 1024, h: Math.round((1024 * h) / w) }));
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, emissive: "#ffffff", emissiveMap: t, emissiveIntensity: glow, roughness: 0.7 }));
};

/** a scrolling strip of printed paper (the web running through the press) */
export function printedWeb(): HTMLCanvasElement {
  const c = cv(2048, 512), x = c.getContext("2d")!; x.fillStyle = "#F1EBDD"; x.fillRect(0, 0, 2048, 512);
  for (let p = 0; p < 4; p++) { const x0 = p * 512; x.fillStyle = "#1B1716"; x.fillRect(x0 + 30, 30, 452, 40); x.fillRect(x0 + 30, 90, 300, 22); columns(x, x0 + 30, 130, 452, 350, 3, p * 7 + 3, 9); }
  return c;
}
