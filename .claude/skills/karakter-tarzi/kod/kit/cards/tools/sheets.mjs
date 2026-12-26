// renders stills of several compositions with ONE bundle:  SHORT=<folder> node kit/cards/tools/sheets.mjs <outdir> <scale> Nine:0-1 Body:0-8/2 Faces:3,5
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition, openBrowser } from "@remotion/renderer";
import path from "node:path";
import { entryPoint } from "./short.mjs";
import fs from "node:fs";
const [out, scale, ...list] = process.argv.slice(2), J = Number(process.env.JOBS ?? 4), chromiumOptions = { gl: "swangle" }, queue = [];
for (const a of list) { const [c, fr = "0"] = a.split(":"); for (const s of fr.split(",")) { const m = s.match(/^(\d+)(?:-(\d+)(?:\/(\d+))?)?$/); for (let f = +m[1]; f <= +(m[2] ?? m[1]); f += +(m[3] ?? 1)) queue.push([c, f]); } }
const serveUrl = await bundle({ entryPoint: entryPoint, publicDir: path.resolve("public") }), t0 = Date.now(); let bad = 0;
process.on("exit", () => { if (serveUrl.startsWith("/tmp/remotion-webpack-bundle-")) fs.rmSync(serveUrl, { recursive: true, force: true }); }); for (const s of ["SIGTERM", "SIGINT"]) process.on(s, () => process.exit(1));
await Promise.all(Array.from({ length: Math.min(J, queue.length) }, async () => { const b = await openBrowser("chrome", { browserExecutable: ["/opt/pw-browsers/chromium_headless_shell"].find((p) => fs.existsSync(p)) ?? null, chromiumOptions, logLevel: "error" });
  while (queue.length) { const [id, f] = queue.shift(); let ok = false; const composition = await selectComposition({ serveUrl, id, puppeteerInstance: b, chromiumOptions, logLevel: "error" });
    await renderStill({ serveUrl, composition, frame: f, output: `${out}/${id}${String(f).padStart(3, "0")}.png`, scale: Number(scale), puppeteerInstance: b, timeoutInMilliseconds: 600000, chromiumOptions, logLevel: "error", onBrowserLog: (l) => { if (l.text.startsWith("QC ")) { ok = true; const q = JSON.parse(l.text.slice(3)); if (q.fail.length) { bad++; console.log(id, f, "FAIL", q.fail.join("; ")); } } else if (/PLACE FAILED|Error/.test(l.text)) console.log(id, f, l.text.slice(0, 900)); } }); if (!ok) console.log(id, f, "NO QC"); }
  await b.close({ silent: true }); }));
console.log(`done, ${bad} fail, ${((Date.now() - t0) / 1000).toFixed(0)} s`);
