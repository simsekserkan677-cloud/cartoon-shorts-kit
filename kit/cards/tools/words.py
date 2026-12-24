# word times of the narration:  python3 kit/cards/tools/words.py <voice.mp3> <script.txt> <words_en.json>      (pip install faster-whisper)
# The user's file is only read, never changed. ffmpeg decodes it (faster-whisper's own reader failed on the mp3). Then compare every word with the script by hand:
# Whisper writes names and numbers its own way; the caption shows exactly what this file says.
import json, subprocess, sys
import numpy as np
from faster_whisper import WhisperModel
voice, script, out = sys.argv[1:4]; text = open(script, encoding="utf-8").read()
pcm = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", voice, "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32)
seg, _ = WhisperModel("small.en", device="cpu", compute_type="int8").transcribe(pcm, word_timestamps=True, language="en", initial_prompt=text[:800])
w = [{"w": x.word.strip(), "a": round(x.start, 3), "b": round(x.end, 3)} for s in seg for x in s.words]; json.dump(w, open(out, "w"), indent=0)
norm = lambda t: "".join(c for c in t.lower() if c.isalnum()); a, b = [norm(x["w"]) for x in w], [norm(x) for x in text.split() if norm(x)]
print(f"{len(w)} words, script {len(b)}, voice {len(pcm) / 16000:.3f} s = {round(len(pcm) / 16000 * 30)} frames")
import difflib
for op, i0, i1, j0, j1 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
    if op != "equal": print(f"  #{i0} at {w[min(i0, len(w) - 1)]['a']:.2f} s: heard {[x['w'] for x in w[i0:i1]]}, script {b[j0:j1]}")
