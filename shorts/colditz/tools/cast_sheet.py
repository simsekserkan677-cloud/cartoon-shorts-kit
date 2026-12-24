#!/usr/bin/env python3
"""Cast pages of step 1: cast_sheet.py <folder of sheets.mjs stills> <outdir> <font.ttf>
Body, six faces and both hands of every main character on one page; the prisoners and the people of 2000 on shared pages."""
import sys, os
from PIL import Image, ImageDraw, ImageFont
SRC, OUT, FONT = sys.argv[1:4]; os.makedirs(OUT, exist_ok=True)
W, BG, INK, G = 2400, (226, 238, 239), (46, 28, 40), 16
MAIN = [("bill_young", "BILL, YOUNG PILOT", ["smiling", "curious", "amazed", "happy", "concentrating", "worried"]),
        ("bill_old", "BILL, 83 YEARS OLD", ["smiling", "curious", "amazed", "happy", "moved", "moved to tears"]),
        ("jack", "JACK, THE CLUMSY FRIEND", ["friendly", "oops", "happy", "shocked", "puzzled", "scared"]),
        ("tubby", "THE CHUBBY PRISONER", ["yummy", "chewing", "happy", "shocked", "worried", "sad"]),
        ("lookout", "THE LOOKOUT", ["alert", "scared", "smiling", "shocked", "puzzled", "relieved"]),
        ("muscle", "THE MUSCLE MAN", ["firm", "pulling hard", "angry", "oops", "happy", "puzzled"]),
        ("guard_tall", "THE TALL GUARD", ["smug", "stern", "doubtful", "shocked", "puzzled", "angry"]),
        ("guard_tubby", "THE CHUBBY GUARD", ["sleepy", "asleep", "yawning", "shocked", "puzzled", "happy"]),
        ("american", "THE AMERICAN SOLDIER", ["joyful", "laughing", "amazed", "winking", "friendly", "puzzled"]),
        ("pilot_2000", "THE PILOT OF 2000", ["friendly", "joyful", "concentrating", "firm", "amazed", "worried"])]
PRIS = ["The major", "The mapper", "The carpenter", "The newcomer", "The sailor", "The sleeper", "The tailor"]
NEW = ["The boy", "The visitor", "The plane builder", "The father"]
f = lambda s: ImageFont.truetype(FONT, s)
load = lambda n: Image.open(f"{SRC}/{n}.png").convert("RGB")
fit = lambda im, w: im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
def label(d, x, y, t, s=44, a="mm"): d.text((x, y), t, font=f(s), fill=INK, anchor=a)
def top(im, m=0.02):
    """first row that holds a figure (differs from the wall next to it), a little air above"""
    s = im.resize((192, 108)); bg = [s.getpixel((1, y)) for y in range(108)]
    y = next((y for y in range(108) if any(sum(abs(a - b) for a, b in zip(s.getpixel((x, y)), bg[y])) > 60 for x in range(3, 189))), 0); return max(0, int((y / 108 - m) * im.height))
def page(parts, title, out, w=W, sub=None):
    h = 120 + sum(p.height + G for p in parts); S = Image.new("RGB", (w, h), BG); label(ImageDraw.Draw(S), w // 2, 62, title, 64); y = 120
    for p in parts: S.paste(p, ((w - p.width) // 2, y)); y += p.height + G
    S.save(f"{OUT}/{out}.png")
def grid(ims, cols, names, size=40, w=W, bar=66):
    cw = (w - G * (cols - 1)) // cols; ims = [fit(i, cw) for i in ims]; ch = max(i.height for i in ims) + (bar if names else 0); rows = -(-len(ims) // cols); S = Image.new("RGB", (w, rows * ch + (rows - 1) * G), BG); d = ImageDraw.Draw(S)
    for k, im in enumerate(ims):
        last = len(ims) % cols if k >= len(ims) - len(ims) % cols else 0; x, y = (k % cols) * (cw + G) + ((cols - last) * (cw + G) // 2 if last else 0), (k // cols) * (ch + G); S.paste(im, (x, y))
        if names: label(d, x + cw / 2, y + ch - bar / 2, names[k], size)
    return S
def wide(n, w, foot=0.05):
    """the figures with a little air above and a thin strip of floor below"""
    im = load(n); s = im.resize((192, 108)).convert("L"); low = next(y for y in range(107, 0, -1) if min(s.getpixel((x, y)) for x in range(4, 188)) < 75); return fit(im.crop((0, top(im), im.width, min(im.height, int((low / 108 + foot) * im.height)))), w)
def spots(im, n=3):
    """middle of each figure (x as a part of the width), from the columns that hold dark ink"""
    s = im.convert("L").resize((400, 200)); on = [min(s.getpixel((x, y)) for y in range(8, 90)) < 70 for x in range(400)]; runs, a = [], None
    for x in range(401):
        if x < 400 and on[x]: a = x if a is None else a
        elif a is not None: runs.append((a, x)); a = None
    runs = sorted(sorted(runs, key=lambda q: q[0] - q[1])[:n]); return [(a + b) / 800 for a, b in runs] if len(runs) == n else [0.19, 0.5, 0.81]
def faces(i, ks=range(6)):
    im = load(f"Faces{i:03d}"); fw = im.width // 6; t = top(im); m = int(fw * 0.035); return [im.crop((k * fw + m, t, (k + 1) * fw - m, min(im.height, t + int(fw * 0.94)))) for k in ks]
def hand(i, k): im = load(f"Hands{i * 2 + k:03d}"); w, h = im.size; return im.crop((int(w * 0.14), int(h * 0.1), int(w * 0.86), int(h * 0.9)))
def body(i, w=W): return wide(f"Body{i:03d}", w)
def named(im, names, xs, size=40):
    S = Image.new("RGB", (im.width, im.height + 66), BG); S.paste(im, (0, 0)); d = ImageDraw.Draw(S)
    for n, x in zip(names, xs): label(d, x * im.width, im.height + 33, n, size)
    return S
SIDES = ["front", "three-quarter", "side"]
def before_after(old):
    """the faults corrected on the way: left before, right after (old = folder with the old stills)"""
    L = [("Body015", .36, .02, .64, .46, "Nightcap: the tail lay over the face"), ("Body006", .20, .10, .30, .40, "Tall guard: the nose ran into the mouth"), ("Body008", .68, .05, .96, .55, "Soldier, side: the hand covered the mouth"), ("Body012", .05, .02, .36, .40, "Carpenter: the hair looked like headphones"),
         ("Body014", .04, .02, .36, .46, "Sailor: the mouth was lost in the beard"), ("Body020", .06, .70, .34, .99, "Father: the socks were ragged"), ("Body005", .04, .04, .34, .70, "Muscle man: hard edge of the stubble, hand in the belt"), ("x/Body001", .69, .02, .96, .55, "Old Bill: the sleeve came out over the scarf"),
         ("x/Body006", .66, .50, .88, .98, "Tall guard: the coat had a corner at the knee"), ("x/Body011", .10, .30, .24, .66, "Rolled plan: a ring hung in the air above it"), ("x/Faces007", .335, .05, .50, .80, "Chubby guard: the yawn was hidden by the moustache"), ("x/Faces003", .50, .05, .667, .80, "Chubby prisoner: the brows were lost in the hair")]
    T = []
    for n, x0, y0, x1, y1, t in L:
        A = Image.open(f"{old}2/{n[2:]}.png" if n[0] == "x" else f"{old}/{n}.png").convert("RGB"); B = load(n[2:] if n[0] == "x" else n); q = [fit(i.crop((int(x0 * i.width), int(y0 * i.height), int(x1 * i.width), int(y1 * i.height))), 560) for i in (A, B)]; q = [i.crop((0, 0, 560, min(700, i.height))) for i in q]
        S = Image.new("RGB", (1192, 830), BG); d = ImageDraw.Draw(S)
        for k, i in enumerate(q): S.paste(i, (16 + k * 584, 60)); label(d, 296 + k * 584, 30, ["before", "after"][k], 34)
        label(d, 596, 60 + q[0].height + 34, t, 32); T.append(S)
    page([grid(T, 2, None)], "FAULTS FOUND AND CORRECTED", "17_before_after")
if __name__ == "__main__":
    page([wide("Ten000", 3600), wide("Ten001", 3600)], "THE TEN MAIN CHARACTERS", "01_the_ten", 3600)
    page([wide("Bills000", W), fit(load("Bills001"), W), wide("Bills002", W)], "BILL, YOUNG AND OLD: THE SAME MAN", "02_bill_young_and_old")
    for i, (n, t, e) in enumerate(MAIN): page([(lambda b: named(b, SIDES, spots(b)))(body(i)), grid(faces(i), 3, e), grid([hand(i, 0), hand(i, 1)], 2, ["right hand", "left hand"])], t, f"{i + 3:02d}_{n}")
    page([wide("Prisoners000", W), wide("Prisoners001", W), grid([body(10 + k, 1200) for k in range(7)], 2, PRIS)], "SEVEN OTHER PRISONERS", "13_prisoners")
    page([grid(sum([faces(10 + k) for k in range(7)], []), 6, None)], "THE PRISONERS: SIX EXPRESSIONS EACH", "14_prisoners_faces")
    page([wide("Y2000000", W), grid([body(17 + k, 1200) for k in range(4)], 2, NEW), grid(sum([faces(17 + k) for k in range(4)], []), 6, None)], "MUSEUM AND AIRFIELD, YEAR 2000", "15_people_of_2000")
    page([grid([hand(10 + k // 2, k % 2) for k in range(22)], 4, None)], "HANDS OF THE OTHERS", "16_hands_of_the_others")
    if len(sys.argv) > 4: before_after(sys.argv[4])
