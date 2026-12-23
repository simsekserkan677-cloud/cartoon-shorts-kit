# checks the finished MP4: format, black / empty / frozen frames, every frame against the approved preview, drift of the voice, loudness
#   python3 shorts/violet/tools/check_mp4.py <final.mp4> <preview.mp4> <voice file> [frames]
import json, re, subprocess as sp, sys
import numpy as np
V, P, A = sys.argv[1:4]; bad = []
info = json.loads(sp.check_output(["ffprobe", "-v", "error", "-count_packets", "-show_streams", "-show_format", "-of", "json", V])); v = next(s for s in info["streams"] if s["codec_type"] == "video"); a = next(s for s in info["streams"] if s["codec_type"] == "audio")
N = int(sys.argv[4]) if len(sys.argv) > 4 else int(v["nb_read_packets"])
want = {"codec_name": "h264", "profile": "High", "width": 1080, "height": 1920, "pix_fmt": "yuv420p", "avg_frame_rate": "30/1", "color_space": "bt709", "color_primaries": "bt709", "color_transfer": "bt709", "nb_read_packets": str(N)}
bad += [f"{k} is {v.get(k)}, not {x}" for k, x in want.items() if v.get(k) != x] + [f"audio {k} is {a.get(k)}, not {x}" for k, x in {"codec_name": "aac", "sample_rate": "48000"}.items() if a.get(k) != x]
print(f"{v['width']}x{v['height']} {v['avg_frame_rate']} {v['nb_read_packets']} frames {float(info['format']['duration']):.2f} s, video {int(v['bit_rate']) / 1e6:.1f} Mbit/s, audio {int(a['bit_rate']) // 1000} kbit/s, {int(info['format']['size']) / 1e6:.1f} MB")
# picture
W, H = 108, 192; dec = lambda p: sp.Popen(["ffmpeg", "-v", "error", "-i", p, "-vf", f"scale={W}:{H}:flags=area", "-pix_fmt", "rgb24", "-f", "rawvideo", "-"], stdout=sp.PIPE).stdout
x, y = dec(V), dec(P); D = []; last = None
while True:
    p, q = x.read(W * H * 3), y.read(W * H * 3)
    if not p and not q: break
    if len(p) != len(q): bad.append(f"final and preview differ in length after {len(D)} frames"); break
    p, q = (np.frombuffer(b, np.uint8).astype(np.float32) for b in (p, q)); f = len(D); D.append(float(np.abs(p - q).mean()))
    if p.mean() < 25 or p.std() < 18: bad.append(f"f{f} ({f / 30:.1f} s) black or empty")
    if last is not None and np.abs(p - last).mean() < 0.02: bad.append(f"f{f} ({f / 30:.1f} s) frozen")
    if D[-1] > 10: bad.append(f"f{f} ({f / 30:.1f} s) differs from the preview by {D[-1]:.1f}")
    last = p
print(f"{len(D)} frames compared with the preview: mean difference {np.mean(D):.2f}, largest {max(D):.2f} at f{int(np.argmax(D))} (of 255)")
# voice: the voice file is looked for in the mix at eight places
au = lambda p: np.frombuffer(sp.check_output(["ffmpeg", "-v", "error", "-i", p, "-vn", "-ac", "1", "-ar", "48000", "-f", "f32le", "-"]), np.float32)
m, s = au(V), au(A); n, r = 3 * 48000, 2400; ds = []
for t in np.linspace(0.5, len(s) / 48000 - 3.6, 8):
    i = int(t * 48000); lo = max(0, i - r); q, p = s[i:i + n], m[lo:i + n + r]; c = np.fft.irfft(np.fft.rfft(p, 2 ** 19) * np.conj(np.fft.rfft(q, 2 ** 19)))[: len(p) - n + 1]; ds.append((int(c.argmax()) - (i - lo)) / 48)
print("voice drift (ms): " + " ".join(f"{d:.1f}" for d in ds)); bad += [f"voice drift {d:.1f} ms" for d in ds if abs(d) > 10]
e = sp.run(["ffmpeg", "-hide_banner", "-i", V, "-vn", "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr; print("loudness " + re.findall(r"I:\s+(\S+ LUFS)", e)[-1] + ", peak " + re.findall(r"Peak:\s+(\S+ dBFS)", e)[-1])
print("\n".join("FAIL " + b for b in bad) or "PASS"); sys.exit(bool(bad))
