// final quality: every frame is drawn at 2160x3840 as PNG, then shrunk to 1080x1920 PNG with Lanczos (tools/shrink.py). The page of a scene is kept
// from frame to frame (render4k.mjs builds it anew for each), every lane has its own browser. Resumable: finished frames are kept, one by one.
//   node shorts/violet/tools/final.mjs <outdir> [lanes=3] [chunk=20] [first] [last]   (env HEAVY=1: night chunks at once; SHORT, COMP, NIGHT: see short.mjs; final.sh starts it again until all is there)      QC of every frame: <outdir>/qc.log, times: <outdir>/time.log
import { bundle } from "@remotion/bundler";
import { renderFrames, selectComposition, openBrowser, makeCancelSignal } from "@remotion/renderer";
import { spawn } from "node:child_process";
import readline from "node:readline";
import fs from "node:fs";
import path from "node:path";
import { COMP, entryPoint, heavy } from "./short.mjs";
if (process.env.REMOTION_DRAFT || process.env.DRAFT) throw new Error("no draft settings in the final");
const [out, W = "3", C = "20", A = "0", B] = process.argv.slice(2), chromiumOptions = { gl: "swangle" }, big = `${out}/4k`, small = `${out}/png`, serveUrl = path.resolve(out, "bundle");
fs.mkdirSync(big, { recursive: true }); fs.mkdirSync(small, { recursive: true }); fs.mkdirSync(`${out}/bad`, { recursive: true });
if (!fs.existsSync(`${serveUrl}/ok`)) { fs.rmSync(serveUrl, { recursive: true, force: true }); await bundle({ entryPoint, publicDir: path.resolve("public"), outDir: serveUrl }); fs.writeFileSync(`${serveUrl}/ok`, ""); }   // one bundle for the whole final, also after a restart
const open = () => openBrowser("chrome", { browserExecutable: "/opt/pw-browsers/chromium_headless_shell", chromiumOptions, logLevel: "error" }), name = (f) => `f${String(f).padStart(4, "0")}.png`, has = (f) => fs.existsSync(`${small}/${name(f)}`), say = (file, s) => fs.appendFileSync(`${out}/${file}`, s + "\n");
const T = 3600000, busy = new Set(); let composition = null;
/** the next frames without a picture, at most C in a row, never across a multiple of C (so the cuts between chunks stay the same after a restart) */
const H = Number(process.env.HEAVY ?? 1); let nHeavy = 0;   // the night scenes need several GB each: at most H at once, and they go first
const next = (night) => { const last = B === undefined ? composition.durationInFrames - 1 : Number(B); for (let f = Number(A); f <= last; f++) { if (has(f) || busy.has(f) || heavy(f) !== night) continue; const r = [f]; while (r.length < Number(C) && (f + r.length) % Number(C) !== 0 && f + r.length <= last && !has(f + r.length) && !busy.has(f + r.length) && heavy(f + r.length) === night) r.push(f + r.length); r.forEach((x) => busy.add(x)); return r; } return null; };
await Promise.all(Array.from({ length: Number(W) }, async (_, lane) => {
  await new Promise((r) => setTimeout(r, lane * 4000)); let tries = 0, r = null;
  const py = spawn("python3", ["shorts/violet/tools/shrink.py"], { stdio: ["pipe", "pipe", "inherit"] }), answers = readline.createInterface({ input: py.stdout })[Symbol.asyncIterator]();
  for (;;) { const browser = await open(); if (!composition) composition = await selectComposition({ serveUrl, id: COMP, puppeteerInstance: browser, chromiumOptions, logLevel: "error", timeoutInMilliseconds: T });
    if (!r) { if (nHeavy < H && (r = next(true))) nHeavy++; else r = next(false) ?? (r = next(true), r && nHeavy++, r); } if (!r) { await browser.close({ silent: true }); break; }
    let work = Promise.resolve(), t = Date.now(), broken = ""; const { cancel, cancelSignal } = makeCancelSignal(), stop = (s) => { if (!broken) { broken = s; cancel(); } };   // a broken frame ends the chunk; it is drawn again in a new browser
    try {
      await renderFrames({ cancelSignal, serveUrl, composition, inputProps: {}, frameRange: [r[0], r[r.length - 1]], outputDir: null, imageFormat: "png", scale: 2, concurrency: 1, muted: true, puppeteerInstance: browser, chromiumOptions, logLevel: "error", timeoutInMilliseconds: T, onStart: () => undefined, onFrameUpdate: () => undefined,
        onFrameBuffer: (buf, f) => { work = work.then(async () => { if (broken) return; const a = path.resolve(big, name(f)); fs.writeFileSync(a, buf); py.stdin.write(`${a}\t${path.resolve(small, name(f))}\n`); const ans = await answers.next(); if (ans.done) throw new Error("shrink.py stopped"); const [res, diff] = ans.value.split(" "); if (res !== "ok") { stop(`f${f} differs from the preview by ${diff}`); return; } say("time.log", `f${f} lane ${lane} ${((Date.now() - t) / 1000).toFixed(1)} s diff ${diff}`); t = Date.now(); }); },
        onBrowserLog: (l) => { if (l.text.startsWith("QC ")) { const q = JSON.parse(l.text.slice(3)); say("qc.log", `f${q.f}: ${q.fail?.length ? "FAIL " + q.fail.join("; ") : "PASS"}`); } else if (/PLACE FAILED|Shader Error|Context Lost/i.test(l.text)) { if (!broken) say("qc.log", `ERROR ${r[0]}-${r[r.length - 1]}: ${l.text.slice(0, 300)}`); stop(l.text.slice(0, 80)); } } });
      await work; if (broken) throw new Error(broken); if (heavy(r[0])) nHeavy--; r = null; tries = 0;
    } catch (e) { await work.catch(() => {}); say("time.log", `RETRY ${r[0]}-${r[r.length - 1]}: ${broken || String(e).slice(0, 200)}`); const h = heavy(r[0]); r = r.filter((f) => !has(f)); if (!r.length) { r = null; if (h) nHeavy--; } else if (++tries > 4) throw e; }
    await browser.close({ silent: true }).catch(() => {}); }
  py.stdin.end();
}));
say("time.log", "DONE"); console.log("DONE");
