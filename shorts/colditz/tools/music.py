"""Colditz short: an original score, effects of things (nobody makes a sound), and the mix with the untouched voice.
python3 shorts/colditz/tools/music.py <voice.mp3> <mix.wav> [<music only.wav> [<approved mix.wav>]]        (needs numpy and scipy)
The voice gets the longer pause of timing.ts (VOICE_GAP) and is written next to the mix as voice_gap.wav (for sound_check.py and check_mp4.py).
With an approved mix its samples are kept as they are up to KEEP seconds; only the end after it is new."""
import os, re, sys
import numpy as np
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../../kit/cards/tools"))
import sound as S  # noqa: E402
from sound import C, SR, bp, hp, lp, tt  # noqa: E402
FRAMES = 2124; KEEP = 64.62
GAP, ADD = map(float, re.search(r"VOICE_GAP = \{ at: ([\d.]+), add: ([\d.]+) \}", open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "../timing.ts")).read()).groups())
B = S.orchestra(FRAMES); rng = np.random.default_rng(1945)
cl = lambda v, s=-0.5: lambda t, l, n: B["clar"].add(t, S.clar(n, l, v, s if l > 0.3 else 0))
xy = lambda v: lambda t, l, n: B["xylo"].add(t, S.xylo(n, v))
tp = lambda v: lambda t, l, n: B["horn"].add(t, S.horn(n - 12, l, v))
pz = lambda v: lambda t, l, n: (B["pizz"].add(t, S.pizz(n, v)), B["pizz"].add(t, S.pizz(n - 12, v * 0.7)))
pn = lambda v: lambda t, l, n: B["pno"].add(t, S.piano(n, v))
st = lambda t, l, ms, v=0.6, tr=0, a=0.35: B["str"].add(t, S.strings(ms, l, v, tr, a))
bass = lambda t, r, l=0.4, v=0.8: B["tuba"].add(t, S.tuba(C[r][0], l, v))
# ---- themes: (beat, length, note) ----
SNEAK = [(0, .5, 72), (1, .5, 75), (1.5, .5, 74), (2, .5, 72), (3, .5, 67), (4, .5, 68), (5, .5, 72), (5.5, .5, 71), (6, 1, 67)]                     # on tiptoe through the attic
CAPER = [(0, .5, 67), (.5, .5, 72), (1, .5, 75), (1.5, .5, 79), (2, 1, 78), (3, .5, 77), (3.5, .5, 75), (4, .5, 74), (4.5, .5, 77), (5, .5, 75), (5.5, .5, 72), (6, 1.5, 71)]
FLY = [(0, 1.5, 70), (1.5, .5, 75), (2, 2, 79), (4, 1.5, 77), (5.5, .5, 75), (6, 2, 72), (8, 1.5, 68), (9.5, .5, 72), (10, 1.5, 75), (11.5, .5, 77), (12, 4, 79)]     # the wish to fly, E flat
def tiptoe(t0, t1, bt, ch, v=0.8):
    i = 0
    while t0 + i * bt < t1 - 0.1:
        c = C[ch[(i // 4) % len(ch)]]; t = t0 + i * bt
        if i % 2 == 0: B["pizz"].add(t, S.pizz(c[0] + 12 if i % 4 else c[1] + 12, v))
        else: [B["pizz"].add(t + 0.004 * k, S.pizz(n, v * 0.42)) for k, n in enumerate(c[2])]; B["perc"].add(t, S.block(760 if i % 4 == 1 else 980, 0.35 * v))
        i += 1
def warm(t0, bt, ch, v=0.5, l=4):
    for i, c in enumerate(ch): r, f, up = C[c]; st(t0 + i * l * bt, l * bt * 0.96, (r + 12, f + 12) + up, v); B["tuba"].add(t0 + i * l * bt, S.tuba(r, l * bt * 0.8, v * 0.55))
# 1 · the attic: on tiptoe, the men at work, the guards who notice nothing
b = 60 / 112; st(0.0, 1.6, (48, 55, 60, 63), 0.55, 1, 0.05); B["perc"].add(0, S.cym(0.45))
tiptoe(0.0, 4.5, b, ["Cm", "Cm", "Fm", "G7"]); S.tune(0.0, 4.5, b, SNEAK, 8, cl(0.85)); S.tune(2.1, 4.5, b, SNEAK, 8, xy(0.35), 12)
[B["pno"].add(4.57 + 0.09 * i, S.piano(n, 0.55)) for i, n in enumerate((60, 63, 67, 72, 75, 79))]; st(4.6, 1.3, (48, 55, 63, 67), 0.6)
for i, (t, n) in enumerate(((6.2, 48), (6.74, 47), (7.28, 46), (7.82, 45))): B["tuba"].add(t, S.tuba(n, 0.34, 1.0)); B["horn"].add(t + 0.27, S.horn(n + 12, 0.2, 0.45, 0, 1))
S.tune(6.2, 8.3, b, [(0, .5, 63), (1, .5, 62), (2, .5, 61), (3, .5, 60)], 4, cl(0.6), 0)
# 2 · the castle, then the caper of the escapes
st(8.5, 2.7, (36, 48, 55, 60, 63), 0.8, 0, 0.12); B["horn"].add(8.55, S.horn(60, 0.8, 0.7)); B["horn"].add(9.4, S.horn(63, 0.7, 0.7)); B["horn"].add(10.15, S.horn(58, 1.0, 0.7)); B["perc"].add(8.5, S.drum(1.0)); B["perc"].add(9.95, S.drum(0.8))
b = 60 / 126; S.stride(B, 11.4, 17.0, b, ["Cm", "Fm", "G7", "Cm"], 0.8, False); S.tune(11.4, 17.0, b, CAPER, 8, cl(0.9)); S.tune(14.5, 17.0, b, CAPER, 8, xy(0.45), 12)
[B["xylo"].add(17.05 + 0.06 * i, S.xylo(88 - 2 * i, 0.6)) for i in range(11)]; st(17.1, 1.1, (54, 60, 63, 66), 0.6, 1, 0.04); B["tuba"].add(17.7, S.tuba(36, 0.5, 1.0)); B["horn"].add(17.72, S.horn(48, 0.55, 0.7, -3, 1))
# 3 · Bill at the table, then the snow that flies up
[B["pno"].add(t, S.piano(n, v)) for t, n, v in ((18.7, 63, 0.7), (19.2, 60, 0.6), (19.75, 58, 0.6), (20.25, 60, 0.6), (20.7, 65, 0.6), (21.2, 67, 0.7))]; st(18.7, 2.6, (48, 56, 60), 0.35)
st(21.6, 1.7, (56, 60, 63), 0.45); st(22.3, 1.1, (58, 62, 65), 0.45, 1)
st(23.3, 1.6, (51, 58, 63, 67, 70), 0.75, 0, 0.2); [B["xylo"].add(23.3 + 0.075 * i, S.xylo((63, 67, 70, 75)[i % 4] + 12 * (i // 4), 0.42)) for i in range(12)]; [B["pno"].add(23.3 + 0.15 * i, S.piano((51, 58, 63, 67, 70, 75, 79, 82)[i], 0.6)) for i in range(8)]
# 4 · the wish to fly
b = 60 / 104; warm(24.75, b, ["Eb", "Fm", "Ab"], 0.5, 3); S.tune(24.75, 29.7, b, FLY, 16, cl(0.8, 0)); S.tune(24.75, 29.7, b, FLY, 16, tp(0.42)); st(28.75, 1.3, (51, 58, 63, 67, 70), 0.6)
# 5 · the secret workshop
b = 60 / 108; tiptoe(30.1, 33.45, b, ["Cm", "G7"], 0.85); S.tune(30.1, 33.4, b, SNEAK, 8, cl(0.7), -12); st(32.45, 1.0, (54, 60, 63, 66), 0.5, 1, 0.05)
# 6 · floor boards, sheets, porridge: the work goes on
b = 60 / 132; S.stride(B, 33.55, 38.35, b, ["Cm", "Fm", "Ab", "G7"], 0.85); S.tune(33.55, 38.35, b, CAPER, 8, cl(0.85)); S.tune(35.4, 38.35, b, CAPER, 8, pz(0.7)); S.tune(36.3, 38.35, b, CAPER, 8, xy(0.4), 12)
# 7 · the plan: it climbs step by step, the fall, the plane in the air
st(38.5, 1.3, (51, 58, 63), 0.55); [B["horn"].add(38.6 + 0.42 * i, S.horn(n, 0.36, 0.6)) for i, n in enumerate((63, 67, 70))]
b = 60 / 116; tiptoe(39.85, 42.4, b, ["Cm", "Fm"], 0.8); [B["pizz"].add(39.85 + b * i, S.pizz(60 + i, 0.8)) for i in range(5)]
[B["str"].add(42.4 + 0.33 * i, S.strings((48 + i, 55 + i, 60 + i), 0.36, 0.55, 1, 0.05)) for i in range(8)]; [B["perc"].add(42.4 + 0.165 * i, S.snare(0.18 + 0.03 * i)) for i in range(16)]; [B["xylo"].add(42.7 + 0.055 * i, S.xylo(92 - 2 * i, 0.5)) for i in range(12)]
st(45.05, 0.95, (51, 58, 63, 67, 70, 75), 0.85, 0, 0.04); B["perc"].add(45.1, S.cym(0.7)); B["horn"].add(45.1, S.horn(70, 0.24, 0.6)); B["horn"].add(45.36, S.horn(75, 0.6, 0.7))
# 8 · ready; then the march of the free men
b = 60 / 100; warm(46.1, b, ["Eb", "Ab"], 0.5, 2); S.tune(46.1, 48.6, b, FLY, 16, tp(0.6)); S.tune(46.1, 48.6, b, FLY, 16, pn(0.6), 12)
b = 60 / 128; S.stride(B, 48.75, 51.5, b, ["Eb", "Bb7", "Eb"], 1.0); S.tune(48.75, 51.5, b, [(0, .5, 70), (.5, .5, 70), (1, 1, 75), (2, .5, 74), (2.5, .5, 75), (3, 1, 77), (4, .5, 79), (4.5, .5, 77), (5, 1, 75)], 6, tp(0.95)); S.tune(48.75, 51.5, b, [(0, 1, 82), (1, 1, 87), (2, 1, 86), (3, 1, 89), (4, 1, 91), (5, 1, 87)], 6, xy(0.45)); B["perc"].add(48.75, S.cym(0.7))
# 9 · the empty attic; the museum
[B["pno"].add(t, S.piano(n, 0.65)) for t, n in ((51.7, 72), (52.05, 71), (52.4, 67))]; st(51.7, 1.2, (47, 55, 62), 0.4)
b = 60 / 116; tiptoe(52.9, 55.0, b, ["Eb", "Bb7"], 0.75); S.tune(52.9, 55.0, b, [(0, .5, 75), (.5, .5, 79), (1, 1, 82), (2, .5, 80), (2.5, .5, 79), (3, 1, 77)], 4, cl(0.7))
# 10 · the bright workshop; old Bill
b = 60 / 124; S.stride(B, 55.1, 58.9, b, ["Eb", "Ab", "Bb7", "Eb"], 0.75, False); S.tune(55.1, 58.9, b, FLY, 16, xy(0.6), 12); S.tune(55.1, 58.9, b, FLY, 16, cl(0.6, 0)); [B["perc"].add(55.1 + b * (i + 0.5), S.block(900, 0.4)) for i in range(7)]
st(59.2, 2.3, (44, 51, 60, 63), 0.6); [B["pno"].add(t, S.piano(n, 0.75)) for t, n in ((59.3, 72), (59.7, 75), (60.1, 79), (60.6, 77), (61.0, 75))]
# 11 · the rope, the run, the flight
[B["str"].add(61.75 + 0.42 * i, S.strings(m, 0.46, 0.45 + 0.05 * i, 1, 0.06)) for i, m in enumerate(((46, 53, 58), (46, 53, 58), (47, 53, 59), (47, 55, 59), (48, 55, 60), (49, 56, 61), (50, 56, 62), (50, 58, 65)))]; [B["perc"].add(61.8 + 0.21 * i, S.drum(0.35 + 0.03 * i)) for i in range(15)]; [B["perc"].add(63.3 + 0.105 * i, S.snare(0.12 + 0.015 * i)) for i in range(17)]
# the flight: the wheel leaves the ground at 64.9 s, the music climbs through the long pause; "flies!" at 67.62 s; then home, softer and softer
[B["str"].add(65.11 + 0.42 * i, S.strings(m, 0.5, 0.95 + 0.1 * i, 1 - 0.2 * i, 0.08)) for i, m in enumerate(((51, 58, 63, 67), (51, 58, 63, 70), (53, 60, 65, 68), (53, 58, 65, 74)))]; st(64.95, 2.2, (39, 46, 58), 1.15, 0, 1.7)
[B["pno"].add(65.05 + 0.115 * i, S.piano(n, 0.34 + 0.026 * i)) for i, n in enumerate((51, 58, 63, 67, 70, 75, 70, 75, 79, 75, 79, 82, 79, 82, 87))]; [B["horn"].add(t, S.horn(n, l, v)) for t, l, n, v in ((65.1, 0.75, 58, 0.62), (65.94, 0.36, 63, 0.75), (66.36, 0.62, 67, 0.82))]
[B["perc"].add(65.1 + 0.21 * i, S.drum(0.42 + 0.03 * i)) for i in range(9)]; [B["perc"].add(65.94 + 0.105 * i, S.snare(0.1 + 0.02 * i)) for i in range(10)]; st(67.05, 0.5, (46, 53, 58, 62, 68), 0.7, 1, 0.05)
st(67.62, 0.95, (39, 51, 58, 63, 67, 70), 0.66, 0, 0.03); B["tuba"].add(67.62, S.tuba(39, 0.9, 0.75)); B["perc"].add(67.62, S.cym(0.7)); B["perc"].add(67.62, S.drum(0.7)); [B["horn"].add(67.62 + 0.14 * i, S.horn(n, 0.2 if i < 3 else 0.62, 0.45)) for i, n in enumerate((63, 67, 70, 75))]; [B["xylo"].add(67.62 + 0.05 * i, S.xylo(75 + (0, 4, 7)[i % 3] + 12 * (i // 3), 0.4)) for i in range(9)]
st(68.45, 1.05, (44, 51, 60, 63, 68), 0.95, 0, 0.3); st(69.45, 1.6, (39, 51, 58, 63, 67), 0.85, 0, 0.3); [B["horn"].add(t, S.horn(n, l, v)) for t, l, n, v in ((68.6, 0.56, 72, 0.6), (69.2, 0.2, 70, 0.5), (69.45, 1.1, 67, 0.55))]
[B["pno"].add(t, S.piano(n, v)) for t, n, v in ((68.6, 68, 0.5), (68.78, 72, 0.5), (68.96, 75, 0.52), (69.14, 80, 0.5), (69.45, 63, 0.5), (69.6, 70, 0.48), (69.75, 75, 0.46), (69.9, 79, 0.44), (70.08, 82, 0.4), (70.28, 87, 0.34))]


# ---- things that make a sound here ----
def e_saw(l=0.27): n = int(l * SR); t = tt(n); return bp(700, 3600, rng.standard_normal(n)) * (0.55 + 0.45 * np.sign(np.sin(2 * np.pi * 95 * t))) * np.sin(np.pi * t / l) ** 0.7
def e_wind(l, lo=250, hi=1100):
    n = int(l * SR); t = tt(n); x = rng.standard_normal(n); return (bp(lo, hi, x) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.55 * t + 1)) + 0.4 * bp(hi, 2.2 * hi, x) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.8 * t))) * np.clip(t / (0.35 * l), 0, 1) * np.clip((l - t) / (0.4 * l), 0, 1)
def e_crack(): n = int(0.5 * SR); t = tt(n); return np.pad(S.e_knock(240), (0, n - int(0.25 * SR))) + 0.9 * bp(500, 5200, rng.standard_normal(n)) * np.exp(-t * 34)
def e_chalk(): n = int(0.16 * SR); t = tt(n); return bp(2200, 6500, rng.standard_normal(n)) * np.sin(np.pi * t / 0.16)
def e_flap(l=0.5): n = int(l * SR); t = tt(n); return bp(250, 2600, rng.standard_normal(n)) * np.sin(np.pi * t / l) * (0.35 + 0.65 * np.abs(np.sin(2 * np.pi * 9 * t)))
def e_snow(): n = int(0.16 * SR); t = tt(n); return bp(900, 4800, rng.standard_normal(n)) * np.sin(np.pi * t / 0.16) ** 0.6 * (0.6 + 0.4 * rng.random(n))
def e_rope(l=0.7): n = int(l * SR); t = tt(n); return 0.7 * np.pad(S.e_creak(min(0.65, l - 0.05)), (0, n))[:n] + 0.5 * bp(300, 1500, rng.standard_normal(n)) * np.sin(np.pi * t / l)
def e_thud(): n = int(0.7 * SR); t = tt(n); return np.sin(2 * np.pi * np.cumsum(42 + 70 * np.exp(-t * 26)) / SR) * np.exp(-t * 9) + 0.5 * bp(160, 900, rng.standard_normal(n)) * np.exp(-t * 26)
def e_wheels(l): n = int(l * SR); t = tt(n); return bp(90, 700, rng.standard_normal(n)) * (0.6 + 0.4 * np.sin(2 * np.pi * (7 * t + 3 * t * t))) * np.clip(t / 0.5, 0, 1) * np.clip((l - t) / 0.35, 0, 1)
def e_clunk(): return S.e_knock(180) + 0.5 * S.e_knock(520)
FX = [(4, lambda: S.e_creak(0.45), -16, -0.2), (6, lambda: S.e_whoosh(0.4, 300, 1500), -18, 0.1)] + [(62.5 + 9 * i, e_saw, -13 - (i > 5), 0.25) for i in range(8)]                                    # the saw
FX += [(258, lambda: e_wind(2.7), -14, 0)] + [(338 + 9 * i, e_snow, -17, (-0.15, 0.15)[i % 2]) for i in range(4)] + [(386, e_chalk, -14, 0.2), (425, e_snow, -9, 0.05), (428, S.e_pop, -14, 0.05), (491, S.e_pop, -14, 0.2), (510, e_clunk, -10, -0.3)]
FX += [(607, lambda: e_wind(4.3), -12, 0.1), (745, lambda: e_wind(4.2), -14, 0), (790, lambda: S.e_whoosh(0.7, 500, 3000), -13, 0.2), (822, lambda: S.e_whoosh(0.6, 500, 2600), -16, 0.4)]
FX += [(910, lambda: S.e_creak(1.1), -11, 0.1), (977, lambda: S.e_step(700), -13, 0.4), (1009, lambda: S.e_creak(0.35), -9, 0), (1017, e_crack, -6, 0), (1060, lambda: e_flap(0.35), -10, 0.1), (1074, lambda: e_flap(0.5), -9, 0.1), (1096, lambda: S.e_whoosh(0.18, 300, 1200), -15, 0), (1108, lambda: S.e_whoosh(0.18, 300, 1200), -15, 0), (1131, S.e_ting, -20, 0.1)]
FX += [(1153, lambda: e_wind(1.3), -16, 0.2), (1195 + 58 + 14, e_clunk, -9, 0.1), (1195 + 58 + 20, lambda: S.e_whoosh(0.9, 200, 1500), -9, 0.3), (1195 + 58 + 24, lambda: e_rope(0.9), -13, 0), (1195 + 58 + 62, lambda: S.e_whoosh(0.8, 600, 3600), -11, 0.2)]
FX += [(1387.5 + 9 * i, S.e_nail, -10, -0.35) for i in range(3)] + [(1460, lambda: S.e_creak(0.85), -10, 0)] + [(1470 + 8.6 * i, lambda: S.e_step(1200), -13, 0) for i in range(4)] + [(q, lambda: S.e_whoosh(0.3, 500, 2600), -13, p) for q, p in ((1505, 0.3), (1508, -0.3), (1511, 0))]
FX += [(1549, lambda: e_wind(1.2), -18, 0), (1586, lambda: S.e_whoosh(0.4), -19, 0), (1700, lambda: e_flap(0.4), -11, 0.1), (1716, lambda: e_flap(0.4), -12, 0.1)] + [(1768, lambda: e_wind(2.2), -19, 0)]
FX += [(1858, lambda: e_rope(0.55), -11, 0.1), (1870, e_clunk, -12, 0), (1879, lambda: e_wheels(2.0), -11, 0), (1941, lambda: S.e_whoosh(1.0, 350, 2400), -11, 0.2), (1966, lambda: e_wind(1.4), -14, 0.2), (2002, lambda: S.e_whoosh(1.1, 300, 2000), -13, -0.2), (2012, lambda: e_wind(1.8), -16, 0.1), (2064, lambda: e_wind(1.8), -20, 0)]
def gap_voice(src, dst):
    """the voice as it is, only the pause after "forward..." longer: silence goes in where the voice is silent"""
    v, _ = S.read_audio(src, SR); v = np.atleast_2d(v); k = int(round(GAP * SR)); n = int(0.012 * SR); r = np.linspace(1, 0, n); a, b = v[:, :k].copy(), v[:, k:].copy(); a[:, -n:] *= r; b[:, :n] *= r[::-1]
    print(f"loudest sample 60 ms around the cut: {20 * np.log10(np.abs(v[:, k - int(0.03 * SR):k + int(0.03 * SR)]).max() + 1e-9):.0f} dB"); S.write_wav(dst, np.concatenate([a, np.zeros((v.shape[0], int(round(ADD * SR)))), b], 1)); return dst
def soft_end(x, t0=69.3, t1=70.74):
    t = np.arange(x.shape[1]) / SR; return x * np.cos(np.clip((t - t0) / (t1 - t0), 0, 1) * np.pi / 2) ** 1.5
if __name__ == "__main__":
    out = sys.argv[2]; voice = gap_voice(sys.argv[1], os.path.join(os.path.dirname(out) or ".", "voice_gap.wav")); S.mix(voice, S.room(B), FX, out, *(sys.argv[3:4])); x, _ = S.read_audio(out, SR); x = soft_end(np.atleast_2d(x))
    if len(sys.argv) > 4:   # the approved sound stays sample for sample; the new end gets the same level and starts inside the drum roll
        old, _ = S.read_audio(sys.argv[4], SR); old = np.atleast_2d(old); k, f = int(KEEP * SR), int(0.06 * SR); lv = lambda y: S.integrated(y[:, int(40 * SR):k]); g = S.db_to_gain(lv(old) - lv(x)); r = np.sin(np.linspace(0, np.pi / 2, f)); new = x * g; new[:, :k] = old[:, :k]; new[:, k:k + f] = old[:, k:k + f] * np.cos(np.linspace(0, np.pi / 2, f)) ** 2 + x[:, k:k + f] * g * r ** 2; x = new; print(f"kept up to {KEEP} s, the new end {20 * np.log10(g):+.2f} dB")
    S.write_wav(out, x); print(f"{x.shape[1] / SR:.3f} s, mix {S.integrated(x):.1f} LUFS, true peak {S.true_peak(x):.1f} dBTP")
