// Mitchell short · PAINTED THINGS: oil paintings of battleships, a chart, documents, name plates, flags, the rug. All text is English.
import * as THREE from "three";
import { canvasTex } from "../../goddard/lib/paper";
import { mesh, rbox, std, rand } from "../../goddard/lib/set";
const cv = (w: number, h: number) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return [c, c.getContext("2d")!] as const; };

/** oil painting: a battleship steaming at sunset (seed changes light, sea and course) */
export function seaPainting(seed = 1, W = 1400, H = 860) {
  const [c, x] = cv(W, H), warm = seed % 2 === 1, hz = H * 0.56;
  const g = x.createLinearGradient(0, 0, 0, hz); (warm ? ["#3F6FA8", "#9CC3DD", "#FFD9A0", "#FFB870"] : ["#2E5F9E", "#6FA6D6", "#BFE0F0", "#F4F1DE"]).forEach((k, i) => g.addColorStop(i / 3, k)); x.fillStyle = g; x.fillRect(0, 0, W, hz);
  for (let i = 0; i < 46; i++) { const px = rand(seed * 9 + i) * W, py = rand(seed * 5 + i * 3) * hz * 0.72, r = 40 + rand(i * 7 + seed) * 120, k = x.createRadialGradient(px, py, 0, px, py, r); k.addColorStop(0, warm ? "rgba(255,240,214,0.6)" : "rgba(255,255,255,0.65)"); k.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = k; x.save(); x.translate(px, py); x.scale(2.1, 0.62); x.translate(-px, -py); x.fillRect(px - r, py - r, r * 2, r * 2); x.restore(); }
  const s = x.createLinearGradient(0, hz, 0, H); s.addColorStop(0, warm ? "#7FA9B5" : "#5E9CB8"); s.addColorStop(0.4, "#2C6B8C"); s.addColorStop(1, "#143F5E"); x.fillStyle = s; x.fillRect(0, hz, W, H - hz);
  for (let i = 0; i < 900; i++) { const v = rand(i + seed), yy = hz + v * v * (H - hz), w = 12 + 90 * v; x.strokeStyle = `rgba(${i % 3 ? "225,242,245" : "12,44,70"},${0.12 + 0.3 * rand(i * 3)})`; x.lineWidth = 1 + 4 * v; x.beginPath(); const px = rand(i * 11 + seed) * W; x.moveTo(px, yy); x.quadraticCurveTo(px + w / 2, yy - 4 - 8 * v, px + w, yy); x.stroke(); }
  x.save(); x.translate(W * 0.5, hz + 46); const k = W / 1500; x.scale(seed % 3 === 0 ? -k : k, k);
  const P = (pts: number[][], col: string) => { x.beginPath(); pts.forEach(([a, b], i) => (i ? x.lineTo(a, b) : x.moveTo(a, b))); x.closePath(); x.fillStyle = col; x.fill(); };
  P([[-470, 0], [-490, -62], [-120, -70], [430, -84], [500, -104], [462, 0]], "#6D7A87"); P([[-470, 0], [462, 0], [470, -22], [-476, -18]], "#7C2F2B"); P([[-480, -40], [490, -62], [500, -104], [-490, -62]], "#8D9BA8");
  P([[-180, -68], [-180, -112], [250, -122], [250, -74]], "#98A6B2"); P([[190, -120], [190, -196], [262, -196], [272, -120]], "#8896A2"); for (const a of [-90, 10, 105]) { P([[a - 24, -112], [a - 21, -262], [a + 21, -262], [a + 24, -112]], "#A3B0BB"); P([[a - 22, -262], [a - 22, -286], [a + 22, -286], [a + 22, -262]], "#2A2D33"); }
  for (const a of [160, -170]) { x.strokeStyle = "#4C5661"; x.lineWidth = 8; x.beginPath(); x.moveTo(a, -110); x.lineTo(a, -430); x.stroke(); x.lineWidth = 4; x.beginPath(); x.moveTo(a - 56, -360); x.lineTo(a + 56, -360); x.stroke(); }
  for (const [a, d] of [[330, 1], [-330, -1], [-240, -1]]) { P([[a - 46, -84], [a - 40, -124], [a + 40, -124], [a + 46, -84]], "#7F8D99"); x.strokeStyle = "#4C5661"; x.lineWidth = 9; x.beginPath(); x.moveTo(a + d * 36, -108); x.lineTo(a + d * 120, -122); x.stroke(); }
  for (let j = 0; j < 3; j++) for (let i = 0; i < 16; i++) { const px = [-90, 10, 105][j] - 14 * i - i * i * 0.9, py = -300 - i * 11 - 20 * rand(i + j), r = 20 + i * 7, q = x.createRadialGradient(px, py, 0, px, py, r); q.addColorStop(0, "rgba(58,56,62,0.42)"); q.addColorStop(1, "rgba(58,56,62,0)"); x.fillStyle = q; x.fillRect(px - r, py - r, 2 * r, 2 * r); }
  x.fillStyle = "rgba(245,252,255,0.92)"; for (let i = 0; i < 60; i++) { x.beginPath(); x.ellipse(-480 + i * 17, 4 + 5 * rand(i), 18 + 8 * rand(i * 2), 5 + (i > 52 ? 12 : 3) * rand(i * 5), 0, 0, 7); x.fill(); } x.restore();
  for (let i = 0; i < 2600; i++) { x.fillStyle = i % 2 ? "rgba(255,240,210,0.035)" : "rgba(30,20,10,0.04)"; x.fillRect(rand(i * 1.3) * W, rand(i * 2.7) * H, 18 * rand(i), 2); }
  return canvasTex(c);
}
/** a gold frame with a picture in it, hanging in the XY plane */
export function framed(tex: THREE.Texture, w: number, h: number, wide = 0.11, glow = 0.3) {
  const g = new THREE.Group(), gold = std("#C99B3F", 0.35, 0.65), gold2 = std("#8F6A26", 0.45, 0.6);
  const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.5, emissive: "#ffffff", emissiveMap: tex, emissiveIntensity: glow })); p.position.z = 0.022; p.receiveShadow = true; g.add(p);
  for (const s of [-1, 1]) { mesh(rbox(wide, h + 2 * wide, 0.07, 0.02), gold, [s * (w / 2 + wide / 2), 0, 0.035], g); mesh(rbox(w + 0.002, wide, 0.066, 0.02), gold, [0, s * (h / 2 + wide / 2), 0.033], g); mesh(rbox(0.022, h, 0.05, 0.008), gold2, [s * (w / 2 - 0.004), 0, 0.03], g); mesh(rbox(w - 0.03, 0.022, 0.046, 0.008), gold2, [0, s * (h / 2 - 0.004), 0.03], g); }
  return g;
}
/** a sea chart: coastlines, depth lines, a compass rose, a plotted course */
export function seaChart(title = "ATLANTIC OCEAN", W = 1400, H = 900) {
  const [c, x] = cv(W, H); x.fillStyle = "#EADFBE"; x.fillRect(0, 0, W, H); x.strokeStyle = "rgba(60,90,120,0.35)"; x.lineWidth = 2; for (let i = 0; i <= 14; i++) { x.beginPath(); x.moveTo((i * W) / 14, 0); x.lineTo((i * W) / 14, H); x.stroke(); x.beginPath(); x.moveTo(0, (i * H) / 9); x.lineTo(W, (i * H) / 9); x.stroke(); }
  const land = (pts: number[][]) => { for (const [w, a] of [[46, 0.12], [26, 0.18], [10, 0.3]]) { x.beginPath(); pts.forEach(([a1, b], i) => (i ? x.lineTo(a1 * W, b * H) : x.moveTo(a1 * W, b * H))); x.closePath(); x.lineJoin = "round"; x.strokeStyle = `rgba(80,140,180,${a})`; x.lineWidth = w; x.stroke(); } x.fillStyle = "#CDB27A"; x.fill(); x.strokeStyle = "#5A4326"; x.lineWidth = 4; x.stroke(); };
  land([[0, 0], [0.24, 0], [0.33, 0.1], [0.27, 0.2], [0.22, 0.26], [0.18, 0.38], [0.15, 0.5], [0.16, 0.6], [0.11, 0.56], [0.07, 0.6], [0.09, 0.74], [0, 0.72]]); land([[1, 0.1], [0.86, 0.14], [0.83, 0.26], [0.77, 0.3], [0.78, 0.4], [0.84, 0.42], [0.8, 0.52], [0.74, 0.62], [0.75, 0.78], [0.83, 0.86], [1, 0.9]]); land([[0.7, 0.12], [0.74, 0.1], [0.76, 0.2], [0.72, 0.24]]);
  x.strokeStyle = "#B4322A"; x.lineWidth = 6; x.setLineDash([22, 14]); x.beginPath(); x.moveTo(0.19 * W, 0.42 * H); x.quadraticCurveTo(0.48 * W, 0.2 * H, 0.77 * W, 0.34 * H); x.stroke(); x.setLineDash([]);
  x.save(); x.translate(0.47 * W, 0.7 * H); for (let i = 0; i < 16; i++) { x.save(); x.rotate((i * Math.PI) / 8); const L = i % 4 === 0 ? 120 : i % 2 ? 48 : 80; x.fillStyle = i % 4 === 0 ? "#7C2F2B" : "#3A4E66"; x.beginPath(); x.moveTo(0, -L); x.lineTo(10, -16); x.lineTo(-10, -16); x.fill(); x.restore(); } x.strokeStyle = "#3A4E66"; x.lineWidth = 3; x.beginPath(); x.arc(0, 0, 92, 0, 7); x.stroke(); x.restore();
  x.fillStyle = "#33291C"; x.textAlign = "center"; x.font = "64px Playfair"; x.fillText(title, W * 0.5, H * 0.13); x.font = "30px OldStd"; x.fillText("NAVIGATION CHART", W * 0.5, H * 0.18); x.strokeStyle = "#33291C"; x.lineWidth = 8; x.strokeRect(14, 14, W - 28, H - 28); return canvasTex(c);
}
/** a typed document with a letterhead */
export function docTex(head: string, title: string, seed = 1, stamp?: string) {
  const [c, x] = cv(620, 860); x.fillStyle = "#FBF7EA"; x.fillRect(0, 0, 620, 860); x.fillStyle = "#1D2A48"; x.textAlign = "center"; x.font = "38px Playfair"; x.fillText(head, 310, 78, 540); x.fillRect(60, 98, 500, 4); x.fillStyle = "#2A2420"; x.font = "46px Oswald"; x.fillText(title, 310, 170, 520);
  for (let i = 0; i < 19; i++) { if (i % 6 === 5) continue; x.fillStyle = "rgba(42,36,32,0.62)"; let p = 60; while (p < 540 * (i % 6 === 4 ? 0.6 : 1)) { const w = 18 + 56 * rand(seed * 31 + i * 17 + p); x.fillRect(p, 220 + i * 29, Math.min(w, 560 - p), 8); p += w + 11; } }
  if (stamp) { x.save(); x.translate(400, 740); x.rotate(-0.22); x.strokeStyle = x.fillStyle = "rgba(190,40,34,0.85)"; x.lineWidth = 7; x.strokeRect(-140, -44, 280, 82); x.font = "54px Oswald"; x.fillText(stamp, 0, 18, 250); x.restore(); } return canvasTex(c);
}
/** an engraved brass name plate on a wooden wedge, readable from +z */
export function namePlate(text: string, w = 0.36, h = 0.075) {
  const g = new THREE.Group(), [c, x] = cv(1024, Math.round((1024 * h) / w)), H = c.height, gr = x.createLinearGradient(0, 0, 1024, H); gr.addColorStop(0, "#F7DE8C"); gr.addColorStop(0.5, "#FFF3C4"); gr.addColorStop(1, "#E2B84E"); x.fillStyle = gr; x.fillRect(0, 0, 1024, H); x.strokeStyle = "#5C3F12"; x.lineWidth = 9; x.strokeRect(16, 16, 1024 - 32, H - 32);
  x.fillStyle = "#23180C"; x.textAlign = "center"; x.textBaseline = "middle"; x.font = `${Math.round(H * 0.56)}px Oswald`; x.fillText(text, 512, H * 0.54, 930); const t = canvasTex(c);
  mesh(rbox(w + 0.03, h + 0.03, 0.035, 0.008), std("#5A2F1B", 0.35), [0, h / 2 + 0.012, 0], g, [-0.2, 0, 0]);
  const p = mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, roughness: 0.4, emissive: "#ffffff", emissiveMap: t, emissiveIntensity: 0.35 }), [0, h / 2 + 0.012 + 0.0045, 0.0215], g, [-0.2, 0, 0]); p.castShadow = false; return g;
}
export function usFlagTex() { const [c, x] = cv(1140, 600), h = 600 / 13; for (let i = 0; i < 13; i++) { x.fillStyle = i % 2 ? "#F6F3EA" : "#C5352E"; x.fillRect(0, i * h, 1140, h + 1); } x.fillStyle = "#2B4583"; x.fillRect(0, 0, 456, h * 7); x.fillStyle = "#FFFFFF";
  for (let r = 0; r < 6; r++) for (let k = 0; k < 8; k++) { x.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? 7 : 18; x.lineTo(34 + k * 55.5 + Math.cos(a) * q, 30 + r * 52 + Math.sin(a) * q); } x.fill(); } return canvasTex(c); }
export function navyFlagTex() { const [c, x] = cv(900, 600); x.fillStyle = "#24427F"; x.fillRect(0, 0, 900, 600); x.strokeStyle = "#F2C64B"; x.lineWidth = 22; x.strokeRect(22, 22, 856, 556); x.save(); x.translate(450, 300); x.strokeStyle = "#FFFFFF"; x.lineWidth = 26; x.lineCap = "round"; x.beginPath(); x.arc(0, -150, 34, 0, 7); x.stroke(); x.beginPath(); x.moveTo(0, -116); x.lineTo(0, 160); x.moveTo(-80, -70); x.lineTo(80, -70); x.moveTo(-150, 60); x.quadraticCurveTo(-110, 160, 0, 164); x.quadraticCurveTo(110, 160, 150, 60); x.stroke(); x.restore(); return canvasTex(c); }
/** a flag hanging from an indoor pole: cloth gathered in soft folds */
export function poleFlag(tex: THREE.Texture, H = 2.5) { const g = new THREE.Group(), wood = std("#6B3F20", 0.4), brass = std("#D9A93F", 0.28, 0.85); mesh(new THREE.CylinderGeometry(0.017, 0.017, H, 14), wood, [0, H / 2, 0], g); mesh(new THREE.CylinderGeometry(0.15, 0.18, 0.06, 28), brass, [0, 0.03, 0], g); mesh(new THREE.SphereGeometry(0.035, 18, 12), brass, [0, H + 0.02, 0], g); mesh(new THREE.ConeGeometry(0.03, 0.13, 14), brass, [0, H + 0.1, 0], g);
  const geo = new THREE.PlaneGeometry(1, 1, 60, 40), p = geo.attributes.position, L = 1.55; for (let i = 0; i < p.count; i++) { const u = p.getX(i) + 0.5, v = 0.5 - p.getY(i), spread = 0.09 + 0.2 * Math.pow(v, 0.8); p.setXYZ(i, u * spread * 1.6 + 0.015, H - 0.12 - v * L - u * (0.16 + 0.1 * v), 0.062 * Math.sin(u * 17 + v * 1.4) * (0.35 + 0.75 * v) + 0.02 * Math.sin(u * 7)); } geo.computeVertexNormals();
  const uv = geo.attributes.uv; for (let i = 0; i < uv.count; i++) { const u = uv.getX(i), v = uv.getY(i); uv.setXY(i, 1 - v, 1 - u); } mesh(geo, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.75, side: THREE.DoubleSide }), [0, 0, 0], g); return g; }
/** the rug: navy blue with a gold border and an anchor medallion */
export function rugTex() { const [c, x] = cv(1536, 1024); x.fillStyle = "#274172"; x.fillRect(0, 0, 1536, 1024); for (let i = 0; i < 26000; i++) { x.fillStyle = i % 2 ? "rgba(255,255,255,0.035)" : "rgba(0,0,20,0.06)"; x.fillRect(rand(i) * 1536, rand(i * 1.7) * 1024, 4, 2); }
  const fr = (d: number, w: number, col: string) => { x.strokeStyle = col; x.lineWidth = w; x.strokeRect(d, d, 1536 - 2 * d, 1024 - 2 * d); }; fr(16, 32, "#8E2B2B"); fr(44, 10, "#E2B84E"); fr(98, 5, "#E2B84E"); fr(112, 3, "#E2B84E"); x.fillStyle = "#E2B84E"; for (let i = 0; i < 40; i++) for (const yy of [72, 952]) { x.beginPath(); x.arc(72 + i * 35.7, yy, 9, 0, 7); x.fill(); } for (let i = 1; i < 25; i++) for (const xx of [72, 1464]) { x.beginPath(); x.arc(xx, 72 + i * 35.2, 9, 0, 7); x.fill(); } return canvasTex(c); }
