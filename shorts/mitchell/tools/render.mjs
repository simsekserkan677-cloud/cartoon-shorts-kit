// renders the whole short in chunks (resumable: a finished chunk is kept) as near-lossless H.264, logging QC per frame
//   node shorts/mitchell/tools/render.mjs <outdir> [chunk=150] [concurrency=3]
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition, openBrowser } from "@remotion/renderer";
import fs from "node:fs";
import path from "node:path";
const [out, chunkS = "150", concS = "3"] = process.argv.slice(2);
const chunk = Number(chunkS), concurrency = Number(concS);
fs.mkdirSync(out, { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve("shorts/mitchell/index.ts"), publicDir: path.resolve("public") });
const chromiumOptions = { gl: "swangle" };
const browser = await openBrowser("chrome", { browserExecutable: "/opt/pw-browsers/chromium_headless_shell", chromiumOptions });
const composition = await selectComposition({ serveUrl, id: "Mitchell", puppeteerInstance: browser, chromiumOptions });
const N = composition.durationInFrames;
const qcLog = fs.createWriteStream(`${out}/qc.log`, { flags: "a" });
for (let a = 0; a < N; a += chunk) {
  const b = Math.min(N - 1, a + chunk - 1), file = `${out}/part${String(a).padStart(4, "0")}.mp4`;
  if (fs.existsSync(file)) { console.log(`skip ${file}`); continue; }
  const t = Date.now();
  await renderMedia({ serveUrl, composition, codec: "h264", crf: 10, pixelFormat: "yuv420p", frameRange: [a, b], outputLocation: file + ".tmp.mp4", puppeteerInstance: browser, concurrency, chromiumOptions, timeoutInMilliseconds: 600000, muted: true,
    onBrowserLog: (l) => { if (l.text.startsWith("QC ")) { try { const q = JSON.parse(l.text.slice(3)); if (q.fail?.length) qcLog.write(`f${q.f ?? "?"}: ${q.fail.join("; ")}\n`); } catch { /* */ } } } });
  fs.renameSync(file + ".tmp.mp4", file);
  console.log(`${file} frames ${a}-${b} in ${((Date.now() - t) / 1000).toFixed(0)}s`);
}
await browser.close({ silent: true });
console.log("DONE");
