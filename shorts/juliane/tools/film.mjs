// the whole film as a preview, one part per shot, several browsers at once; finished parts are kept, so a changed shot is drawn alone again (delete its part)
//   SHORT=lustig DRAFT=1 node shorts/juliane/tools/film.mjs <outdir> <scale> [lanes=2] [shot,shot,…]      -> <outdir>/p0000.mp4 …, QC of every frame in <outdir>/qc.log
process.env.SHORT ??= "juliane";
import { bundle } from "@remotion/bundler";
import { openBrowser, renderMedia, selectComposition } from "@remotion/renderer";
import fs from "node:fs";
import path from "node:path";
const { entryPoint } = await import("../../violet/tools/short.mjs");
const [out, sc, J = "2", only = ""] = process.argv.slice(2), chromiumOptions = { gl: "swangle" }, envVariables = process.env.DRAFT ? { REMOTION_DRAFT: process.env.DRAFT } : {}, t0 = Date.now(), logLevel = "error", timeoutInMilliseconds = 600000, id = "Juliane"; fs.mkdirSync(out, { recursive: true });
// the shots, read from timing.ts, so the parts always end at a cut; long shots in pieces of at most 46 frames
const src = fs.readFileSync(new URL("../timing.ts", import.meta.url), "utf8"), T = [...src.match(/T = \{([\s\S]*?)\}/)[1].matchAll(/(\w+):\s*(\d+)/g)].map((m) => [m[1], +m[2]]), end = +src.match(/FRAMES = (\d+)/)[1], S = T.filter((q) => q[0] !== "end").sort((a, b) => a[1] - b[1]), want = only ? only.split(",") : null, queue = [];
S.forEach(([n, a], i) => { if (want && !want.includes(n)) return; const b = i + 1 < S.length ? S[i + 1][1] : end, k = Math.ceil((b - a) / 46); for (let j = 0; j < k; j++) queue.push([n, a + Math.round(((b - a) * j) / k), a + Math.round(((b - a) * (j + 1)) / k) - 1]); });
const todo = queue.filter(([, a]) => !fs.existsSync(`${out}/p${String(a).padStart(4, "0")}.mp4`)), all = todo.reduce((s, q) => s + q[2] - q[1] + 1, 0); let done = 0; if (todo.length === 0) { console.log("nothing to draw"); process.exit(0); }
const serveUrl = await bundle({ entryPoint, publicDir: path.resolve("public") }); process.on("exit", () => { if (serveUrl.startsWith("/tmp/remotion-webpack-bundle-")) fs.rmSync(serveUrl, { recursive: true, force: true }); }); for (const s of ["SIGTERM", "SIGINT"]) process.on(s, () => process.exit(1));
const draw = async ([n, a, b]) => { const file = `${out}/p${String(a).padStart(4, "0")}.mp4`, t = Date.now(), puppeteerInstance = await openBrowser("chrome", { browserExecutable: "/opt/pw-browsers/chromium_headless_shell", chromiumOptions, logLevel });
  try { const composition = await selectComposition({ serveUrl, id, puppeteerInstance, chromiumOptions, timeoutInMilliseconds, envVariables, logLevel }), log = [];
    await renderMedia({ serveUrl, composition, codec: "h264", crf: 12, scale: Number(sc), pixelFormat: "yuv420p", imageFormat: "png", frameRange: [a, b], outputLocation: `${file}.tmp.mp4`, puppeteerInstance, concurrency: 1, chromiumOptions, envVariables, timeoutInMilliseconds, muted: true, logLevel, onBrowserLog: (l) => { if (l.text.startsWith("QC ")) { const q = JSON.parse(l.text.slice(3)); if (q.fail?.length) log.push(`${n} f${String(q.f ?? "?").padStart(4, "0")}: ${q.fail.join("; ")}\n`); } else if (/PLACE FAILED|Shader Error/.test(l.text)) log.push(`${n} ERROR ${a}: ${l.text.slice(0, 300)}\n`); } });
    if (log.length) fs.appendFileSync(`${out}/qc.log`, log.join("")); fs.renameSync(`${file}.tmp.mp4`, file); done += b - a + 1; console.log(`${n} ${a}-${b} ${((Date.now() - t) / 1000).toFixed(0)} s · ${done}/${all} after ${((Date.now() - t0) / 60000).toFixed(1)} min`); } finally { await puppeteerInstance.close({ silent: true }); } };
await Promise.all(Array.from({ length: Math.min(+J, todo.length) }, async () => { while (todo.length) { const q = todo.shift(); try { await draw(q); } catch (e) { console.log("AGAIN", q.join(" "), String(e).slice(0, 200)); try { await draw(q); } catch (x) { console.log("LOST", q.join(" "), String(x).slice(0, 200)); } } } }));
console.log(`DONE ${done}/${all} frames, ${((Date.now() - t0) / 60000).toFixed(1)} min`);
