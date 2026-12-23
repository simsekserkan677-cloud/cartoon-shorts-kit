// which short the tools render: SHORT = folder under shorts/ (default violet), COMP = composition (default: the folder name with a capital),
// NIGHT = frames of the scenes that need several GB each, e.g. NIGHT=86-223,600-843 (final.mjs draws at most HEAVY of them at once)
import fs from "node:fs";
import path from "node:path";
export const SHORT = process.env.SHORT ?? "violet", COMP = process.env.COMP ?? SHORT[0].toUpperCase() + SHORT.slice(1), entryPoint = path.resolve(`shorts/${SHORT}/index.ts`);
if (!fs.existsSync(entryPoint)) throw new Error(`no such short: ${entryPoint}`);
const night = (process.env.NIGHT ?? (SHORT === "violet" ? "86-223,600-843" : "")).split(",").filter(Boolean).map((s) => s.split("-").map(Number));
export const heavy = (f) => night.some(([a, b]) => f >= a && f <= b);
