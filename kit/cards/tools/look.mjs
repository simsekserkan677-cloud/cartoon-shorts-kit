// Every n-th frame of a composition as pictures, one page load (contact sheets: 5 = six pictures a second):
//   SHORT=<folder> node kit/cards/tools/look.mjs <outdir> <Comp> <scale> <from> <to> [every=5]      QC of the shown frames goes to <outdir>/qc.log
import { bundle } from "@remotion/bundler";
import { openBrowser, renderFrames, selectComposition } from "@remotion/renderer";
import fs from "node:fs";
import path from "node:path";
import { entryPoint } from "./short.mjs";
const [out, id, sc, a, b, n = "5"] = process.argv.slice(2), chromiumOptions = { gl: "swangle" }, envVariables = { REMOTION_DRAFT: process.env.DRAFT ?? "1" }; fs.mkdirSync(out, { recursive: true }); const t0 = Date.now();
const serveUrl = await bundle({ entryPoint: entryPoint, publicDir: path.resolve("public") }); process.on("exit", () => { if (serveUrl.startsWith("/tmp/remotion-webpack-bundle-")) fs.rmSync(serveUrl, { recursive: true, force: true }); }); for (const s of ["SIGTERM", "SIGINT"]) process.on(s, () => process.exit(1));
const browser = await openBrowser("chrome", { browserExecutable: "/opt/pw-browsers/chromium_headless_shell", chromiumOptions, logLevel: "error" }), composition = await selectComposition({ serveUrl, id, puppeteerInstance: browser, chromiumOptions, timeoutInMilliseconds: 600000, envVariables, logLevel: "error" });
await renderFrames({ serveUrl, composition, outputDir: null, inputProps: composition.defaultProps ?? {}, onFrameBuffer: (buf, f) => { const p = `${out}/f${String(f).padStart(4, "0")}.jpg`; fs.writeFileSync(p, buf); }, imageFormat: "jpeg", jpegQuality: 88, scale: Number(sc), frameRange: [Number(a), Math.min(Number(b), composition.durationInFrames - 1)], everyNthFrame: Number(n), concurrency: 1, puppeteerInstance: browser, chromiumOptions, envVariables, timeoutInMilliseconds: 600000, logLevel: "error", muted: true, onStart: () => undefined, onFrameUpdate: () => undefined, onBrowserLog: (l) => { if (l.text.startsWith("QC ")) { const q = JSON.parse(l.text.slice(3)); if (q.fail?.length) fs.appendFileSync(`${out}/qc.log`, `f${q.f}: ${q.fail.join("; ")}\n`); } else if (/PLACE FAILED|Shader Error|TypeError/.test(l.text)) { console.log(l.text.slice(0, 600)); } } });
await browser.close({ silent: true }); console.log(`DONE ${((Date.now() - t0) / 1000).toFixed(0)} s`);
