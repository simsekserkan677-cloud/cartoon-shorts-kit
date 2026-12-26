"""Hodges short: score, effects and mix.      python3 shorts/hodges/music.py <voice.mp3> <mix.wav>        (needs numpy and scipy)
Frames of the effects come from the film; nobody makes a sound, only things and animals do."""
import os, sys
import numpy as np
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../kit/cards/tools"))
import sound as S  # noqa: E402
FRAMES = 1411
B = S.orchestra(FRAMES); s = lambda f: f / 30
pz = lambda t, l, n: B["pizz"].add(t, S.pizz(n)); cl = lambda t, l, n: B["clar"].add(t, S.clar(n, l)); xy = lambda t, l, n: B["xylo"].add(t, S.xylo(n, 0.8)); pn = lambda t, l, n: B["pno"].add(t, S.piano(n)); hn = lambda t, l, n: B["horn"].add(t, S.horn(n, l, 0.8, wah=0.5))
pad = lambda a, b, ms, v=1.0, tr=0.0: B["str"].add(s(a), S.strings(ms, s(b - a), v, tr))
# asleep: a small lullaby, over it a string note that says that something is coming
S.tune(0, s(95), 0.42, [(0, 1, 67), (1, 1, 72), (2, 1, 76), (3, 1, 72), (4, 1, 69), (5, 1, 72), (6, 1, 77), (7, 1, 74)], 8, xy); S.tune(0, s(95), 0.84, [(0, 1, 48), (1, 1, 55), (2, 1, 53), (3, 1, 55)], 4, pz); pad(0, 90, [48, 55, 60, 64], 0.5); pad(34, 60, [84, 85], 0.5, 1)
# a quiet street, then the fire in the sky
S.tune(s(95), s(196), 0.42, [(0, 1, 60), (1, .5, 64), (1.5, .5, 67), (2, 1, 64), (3, 1, 62)], 4, pz); S.tune(s(95), s(180), 0.42, [(0, 1.6, 76), (2, 1, 79), (3, .8, 77)], 4, cl); pad(180, 214, [60, 63, 66, 69], 0.8, 1)
# the fall: driving low strings and piano, each blow has its own chord
S.tune(s(218), s(400), 0.25, [(0, 1, 36), (1, 1, 36), (2, 1, 39), (3, 1, 42)], 4, pn); S.tune(s(218), s(400), 0.5, [(0, .8, 36), (1, .8, 42)], 2, lambda t, l, n: B["tuba"].add(t, S.tuba(n, l)))
for a, b, ms in ((216, 264, [48, 51, 54, 60]), (264, 306, [49, 52, 55, 61]), (306, 342, [50, 53, 56, 62]), (342, 380, [51, 54, 57, 63]), (380, 408, [48, 54, 60, 66])): pad(a, b, ms, 0.9, 1)
# dust, silence, the black stone
pad(404, 500, [48, 55, 63], 0.6); pad(500, 552, [47, 54, 62], 0.6, 0.5); pad(550, 640, [45, 51, 60, 66], 0.8, 0.7); S.tune(s(420), s(640), 0.62, [(0, 1, 75), (1.5, 1, 72), (3, 1, 70)], 4, pn); S.tune(s(552), s(640), 0.8, [(0, .6, 88), (1, .6, 87)], 2, xy)
# the crowd, the police, the Air Force: a small march
S.stride(B, s(640), s(777), 0.27, ["Cm", "Cm", "G7", "Cm", "Ab", "Eb", "G7", "G7"], 0.75); S.tune(s(640), s(777), 0.27, [(0, 1, 67), (1, .5, 72), (1.5, .5, 74), (2, 1, 75), (3, 1, 72), (4, 1, 74), (5, .5, 71), (5.5, .5, 72), (6, 1.5, 74)], 8, hn)
# my house, my rock: clarinet against muted trumpet
S.stride(B, s(777), s(905), 0.3, ["Cm", "Fm", "Dim", "G7"], 0.7, drums=False); S.tune(s(777), s(905), 0.3, [(0, .5, 72), (.5, .5, 75), (1, 1, 79), (2, 1, 75)], 8, cl); S.tune(s(777) + 1.2, s(905), 0.3, [(0, .5, 60), (.5, .5, 60), (1, .7, 63), (2, .5, 59), (2.5, 1, 60)], 8, hn)
# the court, then nobody wants the stone
pad(905, 953, [48, 55, 60, 63], 0.8); S.tune(s(905), s(953), 0.4, [(0, 1, 48), (1, 1, 43)], 2, pn); pad(953, 992, [48, 55, 64, 67], 0.7); S.tune(s(953), s(992), 0.3, [(0, 1, 67), (1, 1, 72), (2, 1, 76), (3, 1.4, 79)], 5, cl)
S.tune(s(992), s(1105), 0.5, [(0, 1, 75), (1, 1, 74), (2, 1, 72), (3, 1, 67)], 4, cl); S.tune(s(992), s(1105), 0.5, [(0, 1, 48), (1, 1, 55), (2, 1, 53), (3, 1, 55)], 4, pz); pad(1105, 1151, [53, 60, 65, 69], 0.8); S.tune(s(1105), s(1151), 0.3, [(0, 1, 77), (1, 1, 81), (2, 1, 84)], 5, xy)
# the farmer: banjo and bass on the road
C = {"C": (36, 43, (60, 64, 67)), "F": (41, 36, (60, 65, 69)), "G": (43, 38, (59, 62, 67))}; S.C.update(C)
S.stride(B, s(1151), s(1330), 0.29, ["C", "F", "C", "G"], 0.85, fast=False); S.tune(s(1160), s(1330), 0.29, [(0, .5, 67), (.5, .5, 69), (1, 1, 72), (2, .5, 76), (2.5, .5, 74), (3, 1, 72), (4, 1, 69), (5, .5, 72), (5.5, .5, 69), (6, 1.6, 67)], 8, lambda t, l, n: B["banjo"].add(t, S.banjo(n, 1.6)))
# the rock hit her, the luck hit him: held, then a warm end that fades
pad(1330, 1366, [48, 55, 63], 0.8); S.tune(s(1330), s(1366), 0.4, [(0, 1, 72), (1, 1, 70), (2, 1, 67)], 3, pn); pad(1366, 1411, [48, 55, 60, 64, 72], 1.0); S.tune(s(1366), s(1400), 0.2, [(0, 1, 67), (1, 1, 72), (2, 1, 76), (3, 2, 79)], 12, xy)
def rotor(l=1.7):
    n = int(l * S.SR); t = S.tt(n); return (S.bp(60, 420, S.rng.standard_normal(n)) * (0.5 + 0.5 * np.sin(2 * np.pi * 9 * t)) ** 3 + 0.15 * S.bp(300, 1400, S.rng.standard_normal(n))) * np.clip(t / 0.3, 0, 1) * np.clip((l - t) / 0.5, 0, 1)
def boom(): return np.pad(S.e_slam(), (0, S.SR // 2)) + 0.8 * S.lp(140, S.rng.standard_normal(int(1.6 * S.SR) + S.SR // 2)) * np.exp(-S.tt(int(1.6 * S.SR) + S.SR // 2) * 2.5)
def crash():
    x = np.pad(S.e_slam(), (0, S.SR // 2))
    for q in range(14): i = int((0.05 + 0.9 * S.rng.random()) * S.SR); k = S.e_knock(260 + 500 * S.rng.random()) * 0.35 * S.rng.random(); x[i:i + len(k)] += k
    return x
FX = [(40, lambda: S.e_whoosh(0.7, 200, 1600), -13, 0.1), (152, lambda: S.e_whoosh(1.4, 150, 900), -17, -0.2), (194, lambda: S.e_whoosh(0.75, 200, 1800), -12, 0.1), (214, boom, -6, 0.1), (246, lambda: S.e_whoosh(0.6, 300, 2400), -11, 0.2), (264, crash, -5, 0.1), (307, crash, -8, 0.2), (342, crash, -6, 0.25), (342, S.e_ting, -15, 0.25), (380, S.e_stamp, -9, 0.0), (424, S.e_step, -16, 0.2), (727, rotor, -11, 0.2), (1200, S.e_step, -17, -0.2), (1212, S.e_step, -17, -0.2), (1222, S.e_neigh, -16, -0.3)]          # frame, sound, dB against the voice, pan
if __name__ == "__main__": S.mix(sys.argv[1], S.room(B), FX, sys.argv[2])
