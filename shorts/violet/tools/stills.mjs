// renders a list of frames as PNGs (3 browsers in parallel, one bundle) and prints QC per frame, in order
//   node shorts/violet/tools/stills.mjs <outdir> <scale> <comp> f1 f2 ... (a-b/step also works: 0-134/6; another short: SHORT=<folder>)
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition, openBrowser } from "@remotion/renderer";
import path from "node:path";
import fs from "node:fs";
import { entryPoint } from "./short.mjs";
const [out, scale, comp, ...list] = process.argv.slice(2), J = Number(process.env.JOBS ?? 3), chromiumOptions = { gl: "swangle" };
const frames = [...new Set(list.flatMap((s) => { const m = s.match(/^(\d+)-(\d+)(?:\/(\d+))?$/); if (!m) return [Number(s)]; const r = []; for (let f = +m[1]; f <= +m[2]; f += +(m[3] ?? 1)) r.push(f); return r; }))].sort((a, b) => a - b);
const serveUrl = await bundle({ entryPoint, publicDir: path.resolve("public") });
// every run makes its own 280 MB copy of the bundle: take it away again, or the disk fills up
const clean = () => { if (serveUrl.startsWith("/tmp/remotion-webpack-bundle-")) fs.rmSync(serveUrl, { recursive: true, force: true }); };
process.on("exit", clean); for (const s of ["SIGTERM", "SIGINT"]) process.on(s, () => process.exit(1));
const res = new Map(), queue = [...frames], t0 = Date.now(); let bad = 0;
await Promise.all(Array.from({ length: Math.min(J, frames.length) }, async () => {
  const browser = await openBrowser("chrome", { browserExecutable: "/opt/pw-browsers/chromium_headless_shell", chromiumOptions, logLevel: "error" });
  const composition = await selectComposition({ serveUrl, id: comp, puppeteerInstance: browser, chromiumOptions, logLevel: "error" });
  while (queue.length) { const f = queue.shift(); let q = null; const errs = [];
    await renderStill({ serveUrl, composition, frame: f, output: `${out}/f${String(f).padStart(4, "0")}.png`, scale: Number(scale), puppeteerInstance: browser, timeoutInMilliseconds: 600000, chromiumOptions, logLevel: "error", onBrowserLog: (l) => { if (l.text.startsWith("QC ")) q = JSON.parse(l.text.slice(3)); else if (/PLACE FAILED|Error/.test(l.text)) errs.push(l.text.slice(0, 300)); if (/Shader Error/.test(l.text)) console.log("SHADER f" + f + ": " + l.text.slice(0, 1500)); } });
    res.set(f, q ? (q.fail.length ? "FAIL " + q.fail.join("; ") : "PASS") + ` (mv ${q.mv})` : "NO QC " + errs.join(" | ")); }
  await browser.close({ silent: true });
}));
for (const f of frames) { const r = res.get(f); if (!r.startsWith("PASS")) bad++; console.log(`QC f${f}: ${r}`); }
console.log(`${frames.length} frames, ${bad} not PASS, ${((Date.now() - t0) / 1000).toFixed(0)} s`);
