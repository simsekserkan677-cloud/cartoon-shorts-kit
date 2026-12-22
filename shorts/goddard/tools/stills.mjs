// renders a list of frames as PNGs from one bundle (much faster than one `remotion still` per frame)
//   node shorts/goddard/tools/stills.mjs <outdir> <scale> <comp> f1 f2 ...
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition, openBrowser } from "@remotion/renderer";
import path from "node:path";
const [out, scale, comp, ...frames] = process.argv.slice(2);
const serveUrl = await bundle({ entryPoint: path.resolve("shorts/goddard/index.ts"), publicDir: path.resolve("public") });
const browser = await openBrowser("chrome", { browserExecutable: "/opt/pw-browsers/chromium_headless_shell", chromiumOptions: { gl: "swangle" } });
const composition = await selectComposition({ serveUrl, id: comp, puppeteerInstance: browser, chromiumOptions: { gl: "swangle" } });
let last = null;
for (const f of frames) {
  const t = Date.now();
  await renderStill({ serveUrl, composition, frame: Number(f), output: `${out}/f${String(f).padStart(4, "0")}.png`, scale: Number(scale), puppeteerInstance: browser, timeoutInMilliseconds: 600000, chromiumOptions: { gl: "swangle" }, onBrowserLog: (l) => { if (l.text.startsWith("QC ")) { const q = JSON.parse(l.text.slice(3)); last = q; } } });
  console.log(`QC f${f}: ${last && last.fail.length ? "FAIL " + last.fail.join("; ") : "PASS"}`); if (last?.pick) console.log(last.pick.join("\n")); if (process.env.HEADS && last?.heads) console.log(`  heads ${last.heads.join("  ")}`); last = null;
  console.log(`frame ${f} ${((Date.now() - t) / 1000).toFixed(1)}s`);
}
await browser.close({ silent: true });
