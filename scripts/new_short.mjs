// A new short from the template:  node scripts/new_short.mjs <name>      (small letters, e.g. "tesla" → shorts/tesla, composition "Tesla")
import fs from "node:fs";
import path from "node:path";
const name = process.argv[2] ?? "", from = "shorts/_template", to = `shorts/${name}`, Name = name && name[0].toUpperCase() + name.slice(1);
if (!/^[a-z][a-z0-9]*$/.test(name)) { console.error("say a name: node scripts/new_short.mjs <name>  (small letters and digits)"); process.exit(1); }
if (!fs.existsSync(from)) { console.error("run it from the folder of the repo"); process.exit(1); }
if (fs.existsSync(to)) { console.error(`${to} is there already, nothing changed`); process.exit(1); }
fs.cpSync(from, to, { recursive: true, filter: (p) => !p.includes("__pycache__") });
for (const f of fs.readdirSync(to, { recursive: true })) { const p = path.join(to, String(f)); if (fs.statSync(p).isFile()) fs.writeFileSync(p, fs.readFileSync(p, "utf8").replaceAll("_template", name).replaceAll("Template", Name)); }
console.log(`${to} is there. Next:
  1. read docs/DERSLER.md from start to end, CLAUDE.md, docs/ARACLAR.md; write the user's order into ${to}/PLAN.md
  2. python3 shorts/parker/tools/fetch_assets.py   (once in a new container; also shorts/violet/tools/fetch_assets.py)
  3. python3 kit/cards/tools/words.py <voice.mp3> <script.txt> ${to}/words_en.json   and set FRAMES in ${to}/timing.ts and music.py
  4. draw NEW characters in ${to}/cast.ts: the dummy and the people of older videos are never used`);
