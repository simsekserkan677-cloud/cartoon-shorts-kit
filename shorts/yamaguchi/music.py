"""Yamaguchi short: score, effects and mix.      python3 shorts/yamaguchi/music.py <voice.mp3> <mix.wav>        (needs numpy and scipy)
Frames of the effects come from the film; nobody makes a sound, only things and animals do."""
import os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../kit/cards/tools"))
import sound as S  # noqa: E402
FRAMES = 96
B = S.orchestra(FRAMES); beat = 60 / 122
S.stride(B, 0.0, 3.0, beat, ["Cm", "Fm", "G7", "Cm"], 0.8)                                                       # from, to (s), length of a beat, chords
S.tune(0.0, 3.0, beat, [(0, .5, 72), (.5, .5, 75), (1, 1, 79), (2, .5, 77), (2.5, .5, 74), (3, 1, 72)], 4, lambda t, l, n: B["clar"].add(t, S.clar(n, l)))   # (beat, length, midi note)
FX = [(54, S.e_whoosh, -14, 0.1)]                                                                                    # frame, sound, dB against the voice, pan
if __name__ == "__main__": S.mix(sys.argv[1], S.room(B), FX, sys.argv[2])
