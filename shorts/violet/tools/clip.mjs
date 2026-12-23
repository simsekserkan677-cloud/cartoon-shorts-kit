// a short test clip of one composition, in resumable parts (nothing here is committed: *.mp4 is ignored)
//   node shorts/violet/tools/clip.mjs <outdir> <Comp> <scale> <from> <to> [part=30] [concurrency=3]   (every frame's QC goes to <outdir>/qc.log; another short: SHORT=<folder>)
import { bundle } from "@remotion/bundler";
import { openBrowser, renderMedia, selectComposition } from "@remotion/renderer";
import fs from "node:fs";
import path from "node:path";
import { entryPoint } from "./short.mjs";
const [out, id, sc, a0, b0, part = "30", conc = "3"] = process.argv.slice(2), chromiumOptions = { gl: "swangle" }, envVariables = process.env.DRAFT ? { REMOTION_DRAFT: process.env.DRAFT } : {}; fs.mkdirSync(out, { recursive: true });
const serveUrl = await bundle({ entryPoint, publicDir: path.resolve("public") });
const clean = () => { if (serveUrl.startsWith("/tmp/remotion-webpack-bundle-")) fs.rmSync(serveUrl, { recursive: true, force: true }); }; process.on("exit", clean); for (const s of ["SIGTERM", "SIGINT"]) process.on(s, () => process.exit(1));
const browser = await openBrowser("chrome", { browserExecutable: "/opt/pw-browsers/chromium_headless_shell", chromiumOptions }), composition = await selectComposition({ serveUrl, id, puppeteerInstance: browser, chromiumOptions, timeoutInMilliseconds: 600000, envVariables });
for (let a = Number(a0); a <= Number(b0); a += Number(part)) { const b = Math.min(Number(b0), a + Number(part) - 1), file = `${out}/p${String(a).padStart(4, "0")}.mp4`; if (fs.existsSync(file)) continue; const t = Date.now(); await renderMedia({ serveUrl, composition, codec: "h264", crf: 14, scale: Number(sc), pixelFormat: "yuv420p", imageFormat: "png", frameRange: [a, b], outputLocation: `${file}.tmp.mp4`, puppeteerInstance: browser, concurrency: Number(conc), chromiumOptions, envVariables, timeoutInMilliseconds: 600000, muted: true, onBrowserLog: (l) => { if (l.text.startsWith("QC ")) { const q = JSON.parse(l.text.slice(3)); if (q.fail?.length) fs.appendFileSync(`${out}/qc.log`, `f${q.f ?? "?"}: ${q.fail.join("; ")}\n`); } else if (/PLACE FAILED|Shader Error/.test(l.text)) fs.appendFileSync(`${out}/qc.log`, `ERROR ${a}: ${l.text.slice(0, 300)}\n`); }, onProgress: ({ renderedFrames }) => fs.writeFileSync(`${out}/progress${a}.txt`, `${renderedFrames} ${((Date.now() - t) / 1000).toFixed(0)}`) }); fs.renameSync(`${file}.tmp.mp4`, file); console.log(`${a}-${b} ${((Date.now() - t) / 1000).toFixed(0)} s`); }
await browser.close({ silent: true }); console.log("DONE");
