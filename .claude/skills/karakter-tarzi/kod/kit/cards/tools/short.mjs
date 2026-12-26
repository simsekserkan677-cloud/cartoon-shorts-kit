// which short the tools work on: SHORT=<folder under shorts/>
import fs from "node:fs";
import path from "node:path";
if (!process.env.SHORT) throw new Error("say which short: SHORT=<folder under shorts/> node …");
export const root = `shorts/${process.env.SHORT}`, entryPoint = path.resolve(root, "index.ts");
if (!fs.existsSync(entryPoint)) throw new Error(`no such short (run it from the folder of the repo): ${entryPoint}`);
/** the movement code: the short's own copy if it has one */
export const engine = [`${root}/lib/move.ts`, "shorts/parker/lib/move.ts"].find((p) => fs.existsSync(p));
