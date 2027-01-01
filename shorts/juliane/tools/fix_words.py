# the words of the script with the times of the voice; a word after a silence starts where the sound starts:  python3 fix_words.py <voice> <script> <words_en.json>
import json, re, subprocess, sys
import numpy as np
voice, script, out = sys.argv[1:4]; W = json.load(open(out)); S = open(script, encoding="utf-8").read().split()
n = lambda t: re.sub(r"[^a-z0-9]", "", t.lower())
if W[22]["w"].startswith("ITV"): W[22]["w"] = "It's"
i = next((k for k, w in enumerate(W) if w["w"] == "Seventeen"), None)
if i is not None and n(W[i + 1]["w"]) == "year": W[i:i + 3] = [{"w": "x", "a": W[i]["a"], "b": W[i + 2]["b"]}]
assert len(W) == len(S), (len(W), len(S))
for w, s in zip(W, S): w["w"] = s
pcm = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", voice, "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32)
h = 160; e = np.array([np.sqrt(np.mean(pcm[k:k + h] ** 2)) for k in range(0, len(pcm) - h, h)]); db = 20 * np.log10(e + 1e-6); quiet = db < db.max() - 38
runs = []; k = 0
while k < len(quiet):
    if quiet[k]:
        j = k
        while j < len(quiet) and quiet[j]: j += 1
        if j - k >= 12: runs.append((k / 100, j / 100))
        k = j
    k += 1
print("silences", [(round(a, 2), round(b, 2)) for a, b in runs])
for a, b in runs:
    for w in W:
        if a - 0.02 <= w["a"] < b and w["b"] > b: print("moved", w["w"], w["a"], "->", b); w["a"] = round(b, 3)
        if a < w["b"] < b: w["b"] = round(max(a, w["a"] + 0.05), 3)
json.dump(W, open(out, "w"), indent=0)
for i, w in enumerate(W): print(i, w["w"], w["a"], w["b"], end=" | ")
