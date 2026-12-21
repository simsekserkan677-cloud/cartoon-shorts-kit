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

/** a 1920s school poster: the Sun and the planets on their orbits, titled in English */
export function solarPoster(W = 768, H = 1024): HTMLCanvasElement {
  const c = cv(W, H), x = c.getContext("2d")!;
  x.fillStyle = "#EFE3C4"; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 1800; i++) { x.fillStyle = `rgba(120,90,50,${0.05 * rnd(i)})`; x.fillRect(rnd(i * 3) * W, rnd(i * 7) * H, 2, 2); }
  x.fillStyle = "#1E2A44"; x.fillRect(40, 150, W - 80, H - 270);
  for (let i = 0; i < 160; i++) { x.fillStyle = `rgba(255,250,230,${0.4 + 0.6 * rnd(i * 5)})`; x.beginPath(); x.arc(40 + rnd(i * 11) * (W - 80), 150 + rnd(i * 13) * (H - 270), 1 + 1.6 * rnd(i), 0, Math.PI * 2); x.fill(); }
  const cx = W / 2, cy = 150 + (H - 270) / 2;
  const sun = x.createRadialGradient(cx, cy, 6, cx, cy, 70); sun.addColorStop(0, "#FFF2B0"); sun.addColorStop(1, "#F0A020"); x.fillStyle = sun; x.beginPath(); x.arc(cx, cy, 58, 0, Math.PI * 2); x.fill();
  const pl: [number, number, string, number][] = [[95, 7, "#B9A48A", 0.3], [130, 11, "#E8C27A", 2.2], [170, 12, "#4F8FD8", 4.1], [210, 9, "#D0613A", 5.3], [260, 24, "#D9A86A", 1.1], [305, 20, "#E3CB8A", 3.0]];
  for (const [r, s, col, a] of pl) { x.strokeStyle = "rgba(240,230,200,0.35)"; x.lineWidth = 2; x.beginPath(); x.ellipse(cx, cy, r, r * 0.78, 0, 0, Math.PI * 2); x.stroke();
    x.fillStyle = col; x.beginPath(); x.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.78, s, 0, Math.PI * 2); x.fill(); }
  x.strokeStyle = "rgba(240,220,170,0.9)"; x.lineWidth = 3; x.beginPath(); x.ellipse(cx + 305 * Math.cos(3.0), cy + 305 * 0.78 * Math.sin(3.0), 36, 9, -0.3, 0, Math.PI * 2); x.stroke();
  x.fillStyle = "#3A2418"; x.textAlign = "center"; x.font = "bold 64px Playfair, serif"; x.fillText("THE SOLAR SYSTEM", W / 2, 105);
  x.font = "34px OldStd, serif"; x.fillText("Eight Worlds Around the Sun", W / 2, H - 70);
  x.strokeStyle = "#3A2418"; x.lineWidth = 6; x.strokeRect(14, 14, W - 28, H - 28);
  return c;
}
/** a hand-painted globe map (equirectangular): ocean, rough continents, a graticule */
export function globeMap(W = 1024, H = 512): HTMLCanvasElement {
  const c = cv(W, H), x = c.getContext("2d")!;
  x.fillStyle = "#6FA3C2"; x.fillRect(0, 0, W, H);
  const land = "#D8C38E";
  const blob = (pts: [number, number][]) => { x.fillStyle = land; x.strokeStyle = "#7A5E3A"; x.lineWidth = 2; x.beginPath(); pts.forEach(([u, v], i) => (i ? x.lineTo(u * W, v * H) : x.moveTo(u * W, v * H))); x.closePath(); x.fill(); x.stroke(); };
  blob([[0.12, 0.2], [0.28, 0.16], [0.32, 0.3], [0.26, 0.42], [0.22, 0.5], [0.17, 0.4], [0.1, 0.3]]);          // N America
  blob([[0.25, 0.52], [0.32, 0.55], [0.34, 0.68], [0.29, 0.85], [0.26, 0.7]]);                               // S America
  blob([[0.46, 0.2], [0.56, 0.18], [0.58, 0.28], [0.52, 0.32], [0.47, 0.3]]);                                 // Europe
  blob([[0.48, 0.36], [0.58, 0.36], [0.6, 0.5], [0.55, 0.72], [0.51, 0.6], [0.47, 0.46]]);                    // Africa
  blob([[0.58, 0.16], [0.8, 0.14], [0.9, 0.26], [0.82, 0.4], [0.7, 0.44], [0.62, 0.34]]);                     // Asia
  blob([[0.8, 0.62], [0.9, 0.6], [0.92, 0.72], [0.83, 0.74]]);                                                // Australia
  x.strokeStyle = "rgba(40,50,60,0.35)"; x.lineWidth = 1.5;
  for (let i = 1; i < 12; i++) { x.beginPath(); x.moveTo((i * W) / 12, 0); x.lineTo((i * W) / 12, H); x.stroke(); }
  for (let j = 1; j < 6; j++) { x.beginPath(); x.moveTo(0, (j * H) / 6); x.lineTo(W, (j * H) / 6); x.stroke(); }
  return c;
}

/** deep space for an inside-out sky sphere: navy-to-black gradient, soft nebulae and ~3500 stars (a few with glow crosses) */
export function spaceSky(W = 4096, H = 2048): HTMLCanvasElement {
  const c = cv(W, H), x = c.getContext("2d")!;
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#04050E"); g.addColorStop(0.5, "#0B1030"); g.addColorStop(1, "#05060F"); x.fillStyle = g; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 14; i++) { const px = rnd(i * 5 + 1) * W, py = H * (0.25 + 0.5 * rnd(i * 7 + 3)), r = 200 + 520 * rnd(i * 11), col = ["120,70,180", "40,120,170", "190,80,140", "60,90,200"][i % 4];
    const rg = x.createRadialGradient(px, py, 0, px, py, r); rg.addColorStop(0, `rgba(${col},0.22)`); rg.addColorStop(1, `rgba(${col},0)`); x.fillStyle = rg; x.fillRect(px - r, py - r, 2 * r, 2 * r); }
  for (let i = 0; i < 3500; i++) { const px = rnd(i * 3.1) * W, py = rnd(i * 5.7 + 2) * H, b = rnd(i * 9.3), s = b > 0.985 ? 3.2 : b > 0.93 ? 2.1 : 1.2;
    x.fillStyle = `rgba(${b > 0.6 ? "255,250,235" : "210,225,255"},${0.35 + 0.65 * b})`; x.beginPath(); x.arc(px, py, s, 0, Math.PI * 2); x.fill();
    if (b > 0.993) { x.strokeStyle = "rgba(255,250,230,0.55)"; x.lineWidth = 1.2; x.beginPath(); x.moveTo(px - 14, py); x.lineTo(px + 14, py); x.moveTo(px, py - 14); x.lineTo(px, py + 14); x.stroke(); } }
  return c;
}

/** the Earth seen from space: deep blue oceans, green-brown continents with soft coasts, swirls of white cloud (no globe grid) */
export function earthMap(W = 2048, H = 1024): HTMLCanvasElement {
  const c = cv(W, H), x = c.getContext("2d")!;
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#1F4E86"); g.addColorStop(0.5, "#1C5FA3"); g.addColorStop(1, "#1F4E86"); x.fillStyle = g; x.fillRect(0, 0, W, H);
  const blob = (pts: [number, number][], col: string) => { x.fillStyle = col; x.beginPath(); pts.forEach(([u, v], i) => { const px = u * W, py = v * H; if (i) { const [pu, pv] = pts[i - 1]; x.quadraticCurveTo(pu * W, pv * H, (px + pu * W) / 2, (py + pv * H) / 2); } else x.moveTo(px, py); }); x.closePath(); x.fill(); };
  const lands: [number, number][][] = [[[0.12, 0.2], [0.28, 0.15], [0.33, 0.3], [0.26, 0.43], [0.22, 0.5], [0.16, 0.4], [0.09, 0.3]], [[0.25, 0.52], [0.33, 0.55], [0.35, 0.68], [0.29, 0.86], [0.26, 0.7]],
    [[0.46, 0.2], [0.56, 0.17], [0.59, 0.28], [0.52, 0.33], [0.47, 0.3]], [[0.47, 0.36], [0.58, 0.35], [0.61, 0.5], [0.55, 0.73], [0.51, 0.6], [0.46, 0.46]],
    [[0.58, 0.15], [0.8, 0.13], [0.91, 0.26], [0.83, 0.41], [0.7, 0.45], [0.62, 0.34]], [[0.8, 0.62], [0.9, 0.6], [0.93, 0.72], [0.83, 0.75]], [[0.0, 0.92], [1.0, 0.92], [1.0, 1.0], [0.0, 1.0]]];
  x.filter = "blur(6px)"; lands.forEach((p, i) => blob(p, i === 6 ? "#EEF3F8" : "#4E8A3E")); x.filter = "none";
  lands.slice(0, 6).forEach((p, i) => { for (let k = 0; k < 40; k++) { const [u, v] = p[k % p.length], px = (u + (rnd(i * 50 + k) - 0.5) * 0.05) * W, py = (v + (rnd(i * 70 + k) - 0.5) * 0.05) * H;
    x.fillStyle = k % 3 ? "rgba(150,120,70,0.35)" : "rgba(40,90,40,0.35)"; x.beginPath(); x.arc(px, py, 10 + 25 * rnd(k * 3 + i), 0, Math.PI * 2); x.fill(); } });
  x.filter = "blur(5px)"; for (let i = 0; i < 70; i++) { x.strokeStyle = `rgba(255,255,255,${0.35 + 0.4 * rnd(i * 13)})`; x.lineWidth = 8 + 20 * rnd(i * 7); x.beginPath();
    const px = rnd(i * 3.3) * W, py = H * (0.12 + 0.76 * rnd(i * 4.4)), r = 40 + 140 * rnd(i * 5.5); x.arc(px, py, r, rnd(i) * 6, rnd(i) * 6 + 1.5 + 2 * rnd(i * 2)); x.stroke(); } x.filter = "none";
  return c;
}
