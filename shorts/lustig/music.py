"""Lustig short: original score and mix.      python3 shorts/lustig/music.py <voice.mp3> <mix.wav>        (needs numpy and scipy)
A sly tiptoe theme in C minor. The film is a loop, so the score is one too: 136 beats fill it exactly, what still sounds at the end goes on over the first frames, nothing fades.
No effects: none were ordered. Stamp, bars and the light are accents of the band."""
import os, sys
import numpy as np
from scipy import signal
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../kit/cards/tools"))
import sound as S  # noqa: E402
FRAMES, BEATS = 1726, 136
b = FRAMES / 30 / BEATS; B = S.orchestra(FRAMES); s = lambda k: k * b; F = lambda f: f / 30
pz = lambda t, l, n: B["pizz"].add(t, S.pizz(n)); cl = lambda t, l, n: B["clar"].add(t, S.clar(n, l)); xy = lambda t, l, n: B["xylo"].add(t, S.xylo(n, 0.8)); pn = lambda t, l, n: B["pno"].add(t, S.piano(n)); hn = lambda t, l, n: B["horn"].add(t, S.horn(n, l, 0.8, wah=0.5)); tb = lambda t, l, n: B["tuba"].add(t, S.tuba(n, l, 0.8))
pad = lambda a, c, ms, v=1.0, tr=0.0: B["str"].add(a, S.strings(ms, c - a, v, tr))
hit = lambda f, ns, v=1.0: [B["pno"].add(F(f), S.piano(n, v)) for n in ns] + [B["perc"].add(F(f), S.drum(v))]
walk = [(0, 1, 36), (1, 1, 43), (2, 1, 39), (3, 1, 43), (4, 1, 41), (5, 1, 44), (6, 1, 43), (7, 1, 35)]
sly = [(0, .5, 72), (.5, .5, 75), (1, .5, 74), (1.5, .5, 72), (2, 1, 79), (3, .5, 78), (3.5, .5, 77), (4, .5, 75), (4.5, .5, 74), (5, .5, 72), (5.5, .5, 71), (6, 1.4, 72)]
chop = lambda a, c, v=0.8: [B["pizz"].add(s(k + 0.5), S.pizz(n, v * 0.7)) for k in range(a, c) for n in ((60, 63, 67) if k % 8 < 4 else (60, 65, 68) if k % 8 < 6 else (59, 62, 65))]
# 1 the sly theme
S.tune(0, s(8), b, walk, 8, tb); chop(0, 8); S.tune(0, s(8), b, sly, 8, cl); hit(78, [84, 88, 91], 0.6)
# his shame
pad(s(8), s(15), [48, 55, 60, 63], 0.6); S.tune(s(8), s(15), b, [(0, 1.5, 67), (1.5, .5, 65), (2, 1.5, 63), (4, 1.5, 62), (5.5, 1, 60)], 7, cl)
# 2 Paris, the door, the whisper
S.tune(s(15), s(20), b, [(0, .5, 79), (.5, .5, 84), (1, 1, 83), (2, .5, 79), (2.5, .5, 77), (3, 1.5, 75)], 5, cl); S.tune(s(15), s(28), b, [(0, .6, 48), (1, .6, 55), (2, .6, 51), (3, .6, 55)], 4, pz); hit(280, [36, 43], 0.7)
pad(s(23), s(28), [48, 54, 60], 0.6, 0.4); pad(s(28), s(36), [48, 51, 54, 60], 0.75, 0.7); pad(s(36), s(41), [47, 50, 56, 62], 0.75, 0.9); S.tune(s(28), s(41), b, [(0, .4, 36), (2, .4, 36), (3, .4, 39)], 4, pz)
# 3 no government man … the light
pad(s(41), F(566), [44, 50, 53, 59], 0.7, 1.0); hit(566, [48, 55, 60, 64, 67, 72], 0.9); S.stride(B, s(45), s(53), b, ["Cm", "Fm", "G7", "Cm"], 0.8); S.tune(s(45), s(53), b, sly, 8, lambda t, l, n: hn(t, l, n - 12))
# 4 he smells a trap
pad(F(678), F(748), [48, 51, 54, 57], 0.85, 1.0); pad(F(748), F(786), [49, 52, 55, 58], 0.95, 1.0); S.tune(F(678), F(786), b / 2, [(0, .5, 84), (1, .5, 83)], 2, xy); S.tune(F(678), F(786), b, [(0, .4, 36), (1, .4, 37)], 2, pz)
# 5 the bribe: tiptoe, a held breath, a warm sigh
S.tune(s(62), s(69), b, [(0, .5, 48), (1, .5, 51), (2, .5, 54), (3, .5, 55)], 4, pz); S.tune(s(62), s(69), b, [(0.5, .4, 72), (1.5, .4, 73), (2.5, .4, 74), (3.5, .4, 75)], 4, xy); hit(873, [54, 60, 63, 69], 0.8); pad(F(873), F(912), [54, 60, 63, 69], 0.7, 0.6)
S.tune(s(72), s(76), b, [(0, .5, 60), (.5, .5, 63), (1, .5, 62), (1.5, .5, 60), (2, 1.4, 67)], 4, lambda t, l, n: cl(t, l, n)); S.tune(s(72), s(76), b, walk[:4], 4, tb); pad(F(962), F(1008), [48, 55, 64, 67, 72], 0.9); S.tune(F(962), F(1008), b, [(0, .8, 76), (1, .8, 79), (2, 1.2, 84)], 4, cl)
# 6 the money, the empty chair
S.C.update({"C": (36, 43, (60, 64, 67)), "G": (43, 38, (59, 62, 67))}); S.stride(B, s(80), s(84), b, ["C", "G", "C", "G"], 0.8); S.tune(s(79.5), s(84.5), b, [(0, .5, 84), (.5, .5, 88), (1, .5, 91), (1.5, .5, 88)], 2, xy)
S.tune(F(1073), F(1118), b, [(0, .8, 58), (.9, .8, 57), (1.8, 1.6, 56)], 4, lambda t, l, n: B["horn"].add(t, S.horn(n, l, 0.8, slide=-1.0, wah=0.6)))
# 7 no police, no headlines · too ashamed
S.stride(B, s(88), s(93), b, ["C", "G", "C", "G"], 0.55, drums=False); S.tune(s(88), s(93), b, [(0, .5, 76), (.5, .5, 79), (1, 1, 84), (2, .5, 83), (2.5, .5, 81), (3, 1, 79), (4, 1, 76)], 5, cl); pad(s(93), s(97), [48, 53, 56, 60], 0.6); S.tune(s(93), s(97), b, [(0, 1.5, 68), (1.5, .5, 67), (2, 1.6, 63)], 4, cl)
# 8 again! · the police
S.stride(B, s(97), s(105), b, ["Cm", "Fm", "G7", "Cm"], 0.85); S.tune(s(97), s(105), b, sly, 8, cl); hit(1309, [84, 88, 91], 0.6); S.stride(B, s(105), s(110), b / 2, ["Dim", "G7"], 0.7, fast=False); pad(s(105), s(110), [54, 60, 63, 69], 0.7, 1.0)
# 9 over the sea, Capone
S.stride(B, s(110), s(117), b, ["C", "G", "C", "G"], 0.85); S.tune(s(110), s(117), b, [(0, 1, 60), (1, .5, 64), (1.5, .5, 67), (2, 1.4, 72), (3.5, .5, 71), (4, 1, 69), (5, .5, 67), (5.5, .5, 66), (6, .9, 67)], 7, hn)
# 10 the bars
pad(F(1482), F(1534), [48, 54, 57, 63], 0.8, 0.6); hit(1518, [31, 36, 43], 1.0); pad(F(1534), F(1570), [36, 43, 48, 51], 0.9); S.tune(s(121), s(124), b, [(0, .5, 72), (.5, .5, 75), (1, 1.4, 71)], 3, pz)
# 11 the certificate, then the theme again: it runs straight into the first bar
S.tune(s(124), s(131), b, [(0, 1, 67), (1, 1, 63), (2, 1, 60), (3, 1, 65), (4, 1, 62), (5, 1.6, 59)], 7, pn); pad(s(124), s(131), [48, 55, 60], 0.5)
S.tune(s(131), s(136), b, [(0, .5, 72), (.5, .5, 75), (1, .5, 74), (1.5, .5, 72), (2, 1, 79), (3, .5, 77), (3.5, .5, 74), (4, .5, 71), (4.5, .5, 74)], 5, cl); S.tune(s(131), s(136), b, [(0, 1, 36), (1, 1, 43), (2, 1, 41), (3, 1, 43), (4, 1, 35)], 5, tb); chop(131, 136)
def loop_room():
    """like S.room, but the ring of the last notes and of the hall goes on over the beginning"""
    n = next(iter(B.values())).n
    for q in B.values(): q.x[:len(q.x) - n] += q.x[n:]
    m = sum(q.st() for q in B.values()); t = S.tt(int(1.1 * S.SR))
    for c in range(2): ir = S.rng.standard_normal(len(t)) * np.exp(-t * 5) * 0.05; ir[0] = 1.0; w = signal.fftconvolve(m[c], ir); m[c] = w[:n]; m[c][:len(w) - n] += w[n:]
    return m
if __name__ == "__main__": S.mix(sys.argv[1], loop_room(), [], sys.argv[2])
