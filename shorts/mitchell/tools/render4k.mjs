// final quality: every frame is drawn at 2160x3840 as PNG, then shrunk to 1080x1920 PNG with Lanczos. Resumable: finished frames are kept.
//   node shorts/mitchell/tools/render4k.mjs <outdir> [workers=4] [first] [last]      QC of every frame: <outdir>/qc.log
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition, openBrowser } from "@remotion/renderer";
import { spawn } from "node:child_process";
import readline from "node:readline";
import fs from "node:fs";
import path from "node:path";
const [out, W = "4", A = "0", B] = process.argv.slice(2), chromiumOptions = { gl: "swangle" }, big = `${out}/4k`, small = `${out}/png`;
fs.mkdirSync(big, { recursive: true }); fs.mkdirSync(small, { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve("shorts/mitchell/index.ts"), publicDir: path.resolve("public") });
const open = () => openBrowser("chrome", { browserExecutable: "/opt/pw-browsers/chromium_headless_shell", chromiumOptions, logLevel: "error" });
const name = (f) => `f${String(f).padStart(4, "0")}.png`, log = fs.createWriteStream(`${out}/qc.log`, { flags: "a" }), t0 = Date.now(); let done = 0, queue = null;
await Promise.all(Array.from({ length: Number(W) }, async () => {
  let browser = await open(), composition = await selectComposition({ serveUrl, id: "Mitchell", puppeteerInstance: browser, chromiumOptions, logLevel: "error" });
  if (!queue) { const last = B === undefined ? composition.durationInFrames - 1 : Number(B); queue = []; for (let f = Number(A); f <= last; f++) if (!fs.existsSync(`${small}/${name(f)}`)) queue.push(f); console.log(`${queue.length} frames to do`); }
  const py = spawn("python3", ["shorts/mitchell/tools/shrink.py"], { stdio: ["pipe", "pipe", "inherit"] }), answers = readline.createInterface({ input: py.stdout })[Symbol.asyncIterator](); let n = 0;
  while (queue.length) { const f = queue.shift(); let q = null; const errs = [];
    if (++n % 80 === 0) { await browser.close({ silent: true }); browser = await open(); }
    const shot = () => renderStill({ serveUrl, composition, frame: f, output: `${big}/${name(f)}`, imageFormat: "png", scale: 2, overwrite: true, puppeteerInstance: browser, timeoutInMilliseconds: 600000, chromiumOptions, logLevel: "error", onBrowserLog: (l) => { if (l.text.startsWith("QC ")) q = JSON.parse(l.text.slice(3)); else if (/PLACE FAILED|Error/.test(l.text)) errs.push(l.text.slice(0, 300)); } });
    try { await shot(); } catch (e) { console.log(`retry f${f}: ${String(e).slice(0, 160)}`); await browser.close({ silent: true }).catch(() => {}); browser = await open(); await shot(); }
    py.stdin.write(`${path.resolve(big, name(f))}\t${path.resolve(small, name(f))}\n`); const a = await answers.next(); if (a.done) throw new Error("shrink.py stopped");
    log.write(`f${f}: ${q ? (q.fail.length ? "FAIL " + q.fail.join("; ") : "PASS") : "NO QC " + errs.join(" | ")}\n`); if (++done % 30 === 0) console.log(`${done} done, ${((Date.now() - t0) / 1000 / done).toFixed(2)} s each, ${queue.length} left`); }
  py.stdin.end(); await browser.close({ silent: true });
}));
log.end(); console.log("DONE");
