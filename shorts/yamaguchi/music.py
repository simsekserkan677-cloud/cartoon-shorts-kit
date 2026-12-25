"""Yamaguchi short: a quiet original score (piano, strings, a little clarinet and horn), soft ambience of things and animals, and the mix with the untouched voice.
python3 shorts/yamaguchi/music.py <voice.mp3> <mix.wav> [<music only.wav>]        (needs numpy and scipy)
Nobody makes a sound: only the narrator speaks. Frames of the effects come from timing.ts."""
import os, re, sys
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, "../../kit/cards/tools"))
import sound as S  # noqa: E402
from sound import SR, bp, hp, lp, tt  # noqa: E402
FRAMES = 1943; END = FRAMES / 30
T = {k: int(v) for k, v in re.findall(r"(\w+): (\d+)", open(os.path.join(HERE, "timing.ts")).read().split("T = {")[1].split("};")[0])}
B = S.orchestra(FRAMES); rng = np.random.default_rng(1945)
pn = lambda t, n, v=0.6: B["pno"].add(t, S.piano(n, v))
st = lambda t, l, ms, v=0.5, tr=0, a=0.5: B["str"].add(t, S.strings(ms, l, v, tr, a))
cl = lambda t, l, n, v=0.5: B["clar"].add(t, S.clar(n, l, v))
hn = lambda t, l, n, v=0.4: B["horn"].add(t, S.horn(n, l, v))
pz = lambda t, n, v=0.5: B["pizz"].add(t, S.pizz(n, v))
heart = lambda t, v=0.4: (B["perc"].add(t, S.drum(v)), B["perc"].add(t + 0.24, S.drum(0.6 * v)))
def arp(t0, t1, bt, chords, v=0.42):
    """broken chords on the piano, four notes a beat pair, one chord every 4 steps"""
    i = 0
    while t0 + i * bt < t1 - 0.05: c = chords[(i // 4) % len(chords)]; pn(t0 + i * bt, c[(0, 1, 2, 1)[i % 4]], v * (1.15 if i % 4 == 0 else 0.85)); i += 1
def sing(t0, bt, notes, play, tr=0, v=1.0): [play(t0 + b * bt, l * bt * 0.95, n + tr, v) for b, l, n in notes]
P = lambda t, l, n, v: pn(t, n, 0.72 * v)
K = lambda t, l, n, v: cl(t, l, n, 0.42 * v)
H = lambda t, l, n, v: hn(t, l, n, 0.36 * v)
# the theme of the way home, F major / D minor (beat, length, note)
HOME = [(0, 1, 69), (1, 1, 72), (2, 2, 77), (4, 1, 76), (5, 1, 72), (6, 2, 74), (8, 1, 70), (9, 1, 74), (10, 1.5, 72), (11.5, .5, 70), (12, 4, 69)]
F, DM, BB, C7, AM, GM, A7 = (53, 60, 65), (50, 57, 65), (46, 58, 65), (48, 58, 64), (45, 57, 64), (43, 58, 62), (45, 57, 61)
# 1 · the hook: a heart that beats, low strings, three single notes for three places
st(0.0, 4.5, (38, 45, 50, 57), 0.62, 0, 0.12); [heart(t, 0.55) for t in (0.0, 0.95, 1.9, 2.85, 3.75)]; [pn(t, n, 0.75) for t, n in ((0.05, 62), (0.5, 65), (0.95, 69), (1.42, 74), (1.9, 72), (2.35, 69), (3.1, 70), (3.55, 69), (4.0, 64))]; st(3.1, 1.4, (45, 52, 57, 61), 0.45, 0, 0.3)
# 2 · the summer morning: light, an open melody
arp(4.6, 9.9, 0.27, [F, AM, BB, C7, F], 0.45); st(4.6, 5.2, (53, 60, 69), 0.3, 0, 0.9); sing(5.1, 0.46, [(0, 1.5, 72), (1.5, .5, 74), (2, 2, 77), (4, 1, 76), (5, 1, 74), (6, 2, 72), (8.2, 1.4, 69)], K, 0, 1.1)
# 3 · the plane, the parachutes: the melody stops, a thin high line waits; the bomb: it sinks, everything waits
st(9.95, 2.6, (57, 64, 69), 0.36, 1, 0.8); st(11.2, 1.9, (53, 60, 74), 0.32, 1, 0.5); [pn(t, n, 0.5) for t, n in ((10.05, 76), (11.0, 81), (11.5, 79), (11.95, 74), (12.35, 72))]; st(12.75, 1.75, (38, 45, 50, 53), 0.55, 1, 0.7); st(13.6, 1.3, (50, 57, 62, 65, 69), 0.7, 1, 0.9); [heart(t, 0.5) for t in (12.8, 13.5, 14.1)]
# 4 · the white light is silent: one high soft chord; then the leap; the blast: deep strings
st(14.65, 1.1, (81, 88), 0.2, 0, 0.3); [B["str"].add(15.25 + 0.34 * i, S.strings(m, 0.42, 0.5 + 0.07 * i, 1, 0.05)) for i, m in enumerate(((50, 57), (51, 58), (52, 59), (53, 60)))]; st(16.95, 1.5, (26, 38, 45, 53), 0.95, 1, 0.1); st(18.3, 1.5, (38, 46, 53, 58), 0.7, 0, 0.3); st(19.7, 1.4, (36, 43, 52, 58), 0.6, 0, 0.3); [pn(17.95 + 0.17 * i, n, 0.42) for i, n in enumerate((62, 65, 69, 74, 77, 74, 81, 77, 74, 69, 65))]; pn(20.72, 38, 0.8); pn(20.74, 50, 0.6)
# 5 · dazed, then alive
st(21.3, 2.4, (38, 45, 53), 0.4, 0, 0.6); [pn(t, n, 0.5) for t, n in ((21.6, 65), (22.15, 64), (22.7, 57), (23.3, 62))]; st(23.75, 1.6, (46, 53, 58, 62, 65), 0.55, 0, 0.35); [pn(23.8 + 0.2 * i, n, 0.55) for i, n in enumerate((58, 62, 65, 70, 74))]
# 6 · only one thing: to go home
sing(25.2, 0.44, HOME[:7], P); st(25.2, 1.8, (53, 57, 60), 0.35, 0, 0.6); st(26.95, 1.5, (46, 53, 62, 65), 0.62, 0, 0.35)
# 7 · he walks; the train; Nagasaki
[pz(28.3 + 0.42 * i, (38, 45, 41, 45)[i % 4] + 12, 0.55) for i in range(6)]; st(28.3, 2.2, (50, 57, 62), 0.42, 0, 0.5); sing(28.4, 0.42, [(0, 1.5, 69), (1.5, .5, 67), (2, 2, 65), (4, 1, 64)], K, 0, 1.0)
[pz(30.3 + 0.21 * i, (53, 60, 57, 60)[i % 4], 0.45 + (i % 4 == 0) * 0.15) for i in range(9)]; st(30.3, 1.9, (53, 60, 65, 69), 0.45, 0, 0.6); arp(32.2, 35.3, 0.24, [BB, C7, F, DM], 0.42); st(32.2, 3.0, (53, 58, 65), 0.35, 0, 0.6); sing(32.3, 0.48, [(0, 1, 74), (1, 1, 77), (2, 1.5, 76), (3.5, .5, 72), (4, 2, 69)], H)
# 8 · the office: he tells; one bomb, one whole city; the boss
[pn(t, n, 0.5) for t, n in ((35.45, 57), (35.9, 62), (36.35, 65), (36.8, 64))]; st(35.4, 1.7, (50, 57), 0.32, 0, 0.6); st(37.1, 1.2, (45, 52, 61), 0.38, 0, 0.5); st(38.2, 1.9, (38, 45, 53, 57), 0.68, 0, 0.6); pn(38.25, 38, 0.6); [pn(t, n, 0.45) for t, n in ((38.7, 69), (39.15, 65), (39.6, 62))]
[pz(40.35 + 0.4 * i, (50, 49, 48, 47)[i % 4], 0.6) for i in range(4)]; sing(40.4, 0.4, [(0, .5, 65), (1, .5, 64), (2, 1, 61)], K)
# 9 · the same light: the strings climb, then nothing but one high chord
[B["str"].add(41.95 + 0.5 * i, S.strings(m, 0.6, 0.4 + 0.07 * i, 1, 0.1)) for i, m in enumerate(((50, 57), (50, 58), (52, 58), (53, 59), (53, 60, 65), (55, 62, 67)))]; [heart(t, 0.4 + 0.04 * i) for i, t in enumerate((42.1, 42.8, 43.45, 44.0, 44.5))]; st(44.9, 1.0, (81, 86), 0.22, 0, 0.35)
st(45.55, 2.0, (38, 44, 53), 0.5, 1, 0.5); [pn(t, n, 0.42) for t, n in ((45.75, 62), (46.3, 65), (46.85, 68), (47.35, 65))]; st(47.75, 1.6, (46, 53, 58, 65), 0.5, 0, 0.5); [pn(47.85 + 0.22 * i, n, 0.5) for i, n in enumerate((58, 65, 70, 74))]
# 10 · the house; he runs; they are alive
st(49.4, 1.9, (43, 50, 58), 0.5, 0, 0.6); [pn(t, n, 0.55) for t, n in ((49.55, 70), (50.05, 69), (50.6, 62))]; [pz(51.3 + 0.17 * i, (50, 57, 53, 57, 51, 58, 55, 58)[(i // 1) % 8], 0.62) for i in range(11)]; [B["str"].add(51.3 + 0.48 * i, S.strings(m, 0.56, 0.45 + 0.08 * i, 1, 0.07)) for i, m in enumerate(((50, 57, 62), (51, 58, 63), (52, 58, 64), (53, 60, 65)))]
st(53.25, 1.7, (41, 53, 60, 65, 69, 77), 0.75, 0, 0.18); [pn(53.28 + 0.12 * i, n, 0.6) for i, n in enumerate((53, 60, 65, 69, 72, 77, 81))]
arp(54.5, 57.6, 0.26, [BB, F, GM, C7], 0.42); st(54.4, 3.1, (58, 62, 65), 0.33, 0, 0.7); sing(54.6, 0.5, [(0, 1, 74), (1, 1, 72), (2, 1.5, 70), (3.5, .5, 69), (4, 1.6, 67)], K, 0, 1.0)
# 11 · his burns may have saved them; ninety-three years; never again
sing(57.7, 0.42, HOME[:6], P); st(57.7, 2.4, (50, 57, 65), 0.42, 0, 0.5); st(60.1, 1.6, (46, 53, 62, 65), 0.5, 0, 0.6); sing(60.25, 0.4, HOME[:7], H, 0, 1.1); arp(60.25, 63.6, 0.2, [BB, F, DM, C7], 0.4); st(61.7, 1.6, (48, 55, 64, 70), 0.55, 0, 0.5); st(63.25, 1.5, (41, 53, 60, 65, 69), 0.6, 0, 0.35); [pn(t, n, v) for t, n, v in ((63.3, 72, 0.6), (63.75, 77, 0.55), (64.2, 81, 0.4))]


# ---- ambience: wind, insects, engine, train, gulls. Nothing sharp, nothing human ----
def env(n, a, b): t = tt(n); l = n / SR; return np.clip(t / a, 0, 1) * np.clip((l - t) / b, 0, 1)
def e_wind(l, lo=180, hi=900): n = int(l * SR); t = tt(n); x = rng.standard_normal(n); return (bp(lo, hi, x) * (0.65 + 0.35 * np.sin(2 * np.pi * 0.37 * t + 1)) + 0.25 * bp(hi, 2 * hi, x) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.6 * t))) * env(n, 0.35 * min(l, 2), 0.4 * min(l, 2))
def e_cicada(l): n = int(l * SR); t = tt(n); return bp(3600, 6200, rng.standard_normal(n)) * (0.5 + 0.5 * np.sin(2 * np.pi * 62 * t)) * (0.55 + 0.45 * np.sin(2 * np.pi * 0.9 * t)) * env(n, 0.6, 0.7)
def e_plane(l, near=1.0): n = int(l * SR); t = tt(n); f = 88 + 1.2 * np.sin(2 * np.pi * 0.5 * t); p = 2 * np.pi * np.cumsum(f) / SR; return lp(420 + 500 * near, sum(np.sin(k * p * d + k) / k for k in range(1, 6) for d in (1.0, 1.011))) * (0.8 + 0.2 * np.sin(2 * np.pi * 1.9 * t)) * env(n, 0.45, 0.5)
def e_blast(l=4.6): n = int(l * SR); t = tt(n); x = rng.standard_normal(n); return (lp(75, x) * 5.0 * np.exp(-t * 0.75) + 0.8 * bp(70, 340, x) * np.exp(-t * 1.0)) * np.clip(t / 0.16, 0, 1) * env(n, 0.1, 1.4)
def e_rush(l): n = int(l * SR); t = tt(n); return bp(260, 1700, rng.standard_normal(n)) * np.sin(np.pi * np.clip(t / l, 0, 1)) ** 1.5
def e_ring(l): n = int(l * SR); t = tt(n); return (np.sin(2 * np.pi * 3150 * t) + 0.5 * np.sin(2 * np.pi * 3163 * t)) * env(n, 0.5, 1.2)
def e_splash(): n = int(0.55 * SR); t = tt(n); return bp(500, 4200, rng.standard_normal(n)) * np.exp(-t * 11) * np.clip(t / 0.01, 0, 1)
def e_thud(): n = int(0.6 * SR); t = tt(n); return np.sin(2 * np.pi * np.cumsum(44 + 60 * np.exp(-t * 26)) / SR) * np.exp(-t * 10) + 0.35 * bp(160, 800, rng.standard_normal(n)) * np.exp(-t * 26)
def e_steam(l): n = int(l * SR); return bp(1500, 6800, rng.standard_normal(n)) * env(n, 0.12, 0.6 * l)
def e_chuff(): n = int(0.34 * SR); t = tt(n); return bp(160, 1500, rng.standard_normal(n)) * np.clip(t / 0.02, 0, 1) * np.exp(-t * 11)
def e_rail(): return np.concatenate([S.e_knock(150), np.zeros(int(0.03 * SR)), 0.8 * S.e_knock(140)])
def e_paper(l=0.5): n = int(l * SR); t = tt(n); return bp(1800, 6500, rng.standard_normal(n)) * np.sin(np.pi * t / l) * (0.4 + 0.6 * np.abs(np.sin(2 * np.pi * 7 * t)))
def e_tick(): n = int(0.05 * SR); t = tt(n); return np.sin(2 * np.pi * 1900 * t) * np.exp(-t * 120) + 0.5 * bp(2500, 6000, rng.standard_normal(n)) * np.exp(-t * 160)
def e_waves(l): n = int(l * SR); t = tt(n); return bp(200, 1500, rng.standard_normal(n)) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.35 * t - 1.2)) * env(n, 0.6, 0.6)
sec = lambda a, b: (T[b] - T[a]) / 30
FX = [(0, lambda: e_wind(4.4), -17, 0)] + [(12 + 24 * i, lambda: S.e_step(700), -21, 0) for i in range(5)]
FX += [(T["b1"], lambda: e_cicada(sec("b1", "c1")), -24, 0.35)] + [(T["b1"] + 8 + 15.4 * i, lambda: S.e_step(800), -20, 0.05) for i in range(8)]
FX += [(T["c1"] + 4, lambda: e_plane(sec("c1", "c2") + 0.2, 0.1), -24, 0.2), (T["c2"] - 3, lambda: e_plane(sec("c2", "c3") + 0.5, 1), -17, 0), (T["c3"], lambda: e_wind(1.7, 300, 1300), -22, 0), (T["c4"], lambda: e_wind(1.7, 160, 600), -21, 0)]
FX += [(478, lambda: S.e_whoosh(0.5, 300, 1500), -20, 0.1), (486, e_splash, -15, 0.15), (508, e_blast, -7, -0.1), (518, lambda: e_rush(2.6), -13, 0.1), (620, e_thud, -9, 0.15), (T["e3"] + 40, lambda: e_wind(3.4), -20, 0), (T["g1"], lambda: e_ring(2.2), -31, 0), (T["g3"], lambda: e_wind(1.8), -22, 0)]
FX += [(T["h1"] + 2, lambda: e_cicada(1.25), -28, -0.3), (T["i1"] - 2, lambda: e_wind(1.7), -18, 0.1)] + [(T["i1"] + 6 + 17 * i, lambda: S.e_step(600), -20, 0) for i in range(3)]
FX += [(T["j1"] + 2, lambda: e_steam(1.0), -20, 0.3)] + [(q, e_chuff, -14, 0.25) for q in (T["j2"], T["j2"] + 9, T["j2"] + 17)] + [(q, e_rail, -19, 0) for q in (T["k1"] + 1, T["k1"] + 13)] + [(T["k1"] - 2, lambda: e_wind(0.95, 90, 420), -18, 0)]
FX += [(T["l1"], lambda: e_waves(3.2), -23, 0), (T["l1"] + 9, S.e_gull, -23, 0.4), (T["l1"] + 24, S.e_gull, -26, 0.55)] + [(T["l2"] + 5 + 16 * i, lambda: S.e_step(900), -21, 0) for i in range(4)]
FX += [(q, e_tick, -26, 0.2) for q in range(T["m1"] + 6, T["n1"], 15)] + [(T["n1"], lambda: e_wind(1.35), -17, 0)] + [(q, e_tick, -26, 0.2) for q in range(T["m3"] + 4, T["m5"] + 50, 15)]
FX += [(1318, lambda: e_blast(3.4), -13, -0.2), (T["o1"] + 4, lambda: e_paper(0.8), -21, 0.3), (T["o1"] + 34, lambda: e_paper(0.6), -23, -0.3), (T["o2"] + 20, lambda: e_paper(0.6), -24, 0.2), (T["o3"] + 24, lambda: S.e_creak(0.6), -24, 0.4)]
FX += [(T["p1"], lambda: e_wind(1.9), -18, 0), (T["p2"] + 8, lambda: S.e_creak(0.7), -23, -0.4)] + [(T["q1"] + 4 + 9.4 * i, lambda: S.e_step(1000), -16, 0) for i in range(7)]
FX += [(T["r1"], lambda: e_waves(0.95), -25, 0), (T["r1"] + 8, S.e_gull, -27, -0.4), (T["t1"], lambda: e_waves(4.4), -25, 0), (T["t2"] + 22, S.e_gull, -26, 0.3), (T["t3"] + 16, S.e_gull, -28, 0.5)]
def soft_end(x, t0=END - 0.95, t1=END - 0.02):
    t = np.arange(x.shape[1]) / SR; return x * np.cos(np.clip((t - t0) / (t1 - t0), 0, 1) * np.pi / 2) ** 1.3
if __name__ == "__main__":
    # the light is silent: the music steps back under "white!" and under "fills the room", once each and softly
    m = S.room(B); t = np.arange(m.shape[1]) / SR; dip = lambda a, b: np.clip((t - a) / 0.25, 0, 1) * np.clip((b - t) / 0.35, 0, 1); m = m * (1 - 0.45 * dip(14.55, 15.2) - 0.4 * dip(44.75, 45.5))
    out = sys.argv[2]; S.mix(sys.argv[1], m, FX, out, *(sys.argv[3:4])); x, _ = S.read_audio(out, SR); x = soft_end(np.atleast_2d(x)); S.write_wav(out, x); print(f"{x.shape[1] / SR:.3f} s, mix {S.integrated(x):.1f} LUFS, true peak {S.true_peak(x):.1f} dBTP")
