# PLAN — Billy Mitchell YouTube Short (master instructions)

**Read this file first at every step.** It holds every instruction the user gave (originally in Turkish). Later notes win. General rules: `/CLAUDE.md`.
Code: `shorts/mitchell/`. Shared helpers come from `shorts/goddard/lib` (untouched).

## 1. Brief
- 1080×1920, 30 fps, **exactly 61 s** (1830 frames). Better quality than the Goddard short; every scene goes through the automatic checks.
- Story: in 1921 Billy Mitchell says aeroplanes can sink battleships; the admirals laugh. His bombers sink a captured German battleship, yet he is court-martialled and found guilty. In 1941 Pearl Harbor proves him right, and the B-25 bomber is named after him. Twist ending.
- Audio: the user's MP3 (59.17 s) with `atempo=0.97` → 61.000 s. Only the narration + light music (half the voice level). **No character voices, no sound effects.**
- Captions word by word, in sync (`words_en.json`: faster-whisper times, the user's own spelling).

## 2. The user's most important rules
1. **NO SCENE IS EVER EMPTY.** At least one character is visible in EVERY frame, in aeroplane and ship shots too (pilot, captain, watching crowd). QC: `CHAR_VISIBLE`.
2. **Faces whole and readable in every frame:** no hat, frame edge, caption or object covers a face. QC: `FACE_*`, `HAT_IN_FRAME`.
3. **The camera is never still** (QC `CAM_STATIC`); at least 3 different angles in every scene; characters fill the frame.
4. **The first 25 s are very fast and eye-catching:** the picture changes every 2–3 s or faster.
5. All on-screen text is English.

## 3. Characters
- **Billy Mitchell:** Army general, khaki uniform, pilot wings on the chest, slicked-back dark hair, NO moustache, a confident look. The same in every scene (scene 11: aged, civilian clothes).
- **Admirals:** navy-blue uniform, white cap with a gold band, white moustaches. Laughing scenes: blue tears.
- **Pilots:** leather jacket, flying goggles.

## 4. Scenes (cuts in `timing.ts`)
| # | Scene |
|---|---|
| 1 | Navy meeting room: Mitchell puts a toy plane on the table; the admirals roar with laughter, tears flying |
| 2 | Close on Mitchell: serious, determined |
| 3 | An admiral, laughing, points at a battleship's deck ("I'll stand on the deck"); the others slap the table |
| 4 | Mitchell says "fine": a challenging look at the admirals |
| 5 | Ocean: a huge grey German battleship; admirals watch from the pier, arms folded |
| 6 | Pilots run to the planes; Mitchell in the cockpit puts on his goggles |
| 7 | Bombers over the ship; Mitchell looks down from the cockpit; water spouts below |
| 8 | The ship sinks; on the watching ship the admirals' smiles are frozen, mouths open |
| 9 | Angry admirals pound the table, shouting "unfair" |
| 10 | Courtroom: Mitchell standing, stern judges opposite, the gavel falls; Mitchell's head stays high |
| 11 | Mitchell aged, in civilian clothes, looks at planes through the window (1936) |
| 12 | 1941, Pearl Harbor morning: ships in the harbour, planes in the sky, astonished sailors looking up from the quay. NO violence and NO wounded: only smoke and astonished faces |
| 13 | Finale: smiling pilots beside a B-25 with "MITCHELL" on the fuselage. At the side the once-laughing admirals, aged, ashamed and astonished; one covers his face with his cap (the only allowed covered face) |

## 5. Workflow
- **GATE: show the frames of scenes 1–3 first and WAIT for the user's approval.** Only then build 4–13.
- At the end: give the MP4 to the user and push the changes (**never the video**, and not the voice files).

## 6. Shot list, scenes 1–3 (one meeting-room set, `places/boardroom.ts`)
- 1a "In 1921," Mitchell plants the toy biplane on the table, low camera · 1b "the US Navy laughed" admirals stare, then burst out laughing on *laughed* · 1c "at one Army general." Mitchell stone-faced between two laughing admirals
- 2a "His name was Billy Mitchell." push-in on his face, name plate · 2b "And his crazy claim?" raised finger, other side · 2c "Airplanes could sink battleships." he flies the toy plane over the battleship model
- 3a "The admirals laughed." two admirals slap the table · 3b "A tiny plane?" an admiral holds the toy plane between two fingers · 3c "Sinking a steel giant?" another behind the big ship model · 3d/3e "One Navy leader even offered to stand on the deck" the chief admiral points at the model's deck and puts a tiny admiral figure on it · 3f "while Mitchell bombed it." everybody laughs, the toy plane circles

## 6b. User notes after scenes 1–3 (they win over anything above)
- Scenes 1–3 are APPROVED ("çok iyi oldu"). Change only the two things below in them.
- **Mitchell's eyes are always fully open** (never half-closed, sleepy or smug; no blinks). Confident, slight smile, as in the "Mitchell." and "claim?" frames, in every scene.
- **Admirals' moustache:** flat and clean, white, thick black outline, a simple shape curling up at both sides. It sits ABOVE the mouth and never covers mouth or teeth, laughing included. The SAME on all admirals (no grey, no hair strokes).
- **AEROPLANES (scenes 6, 7, 11, 12, 13): realistic, detailed 3D models, never toy-like. Do NOT change how many there are.** True proportions, turning propellers, rigging wires, rivets, engine detail, real metal/fabric surfaces, light and shadow. Characters stay 2D cards.
  - 1921: Martin MB-1 type, twin-engine biplane, DARK OLIVE GREEN. 1941: period Japanese fighter (A6M), light grey, red discs on the wings. Finale: true B-25 shape (two radials, twin fins, glazed nose, olive drab, "MITCHELL").
  - (The wooden toy biplane the characters hold in scenes 1-4, 9, 11 is a toy on purpose: approved, untouched.)
- **NO RAISED SINGLE FINGER ON ANYBODY, ANYWHERE** (latest note: it reads as a middle finger; overrides the two finger notes around this line). Scene 9d: Mitchell serious, no finger. Hands that point down or sideways at an object may keep theirs.
- **Scene 9d (latest):** serious face; Mitchell holds a report from the table out towards the admirals and taps it with his other hand; the paper reads "WARNING: AIR POWER".
- **SCENE 9d, NEWEST (replaces every earlier 9d note):** no poster in his hands, hands empty. "WARNING: AIR POWER" stands on a wooden EASEL beside and a little behind him; all of it readable, never under a hand, head or caption. One hand braced on the table, the other FIST hits the table on "kept" and on "warning"; the papers hop a little at each hit. Arms come out of the shoulders as jacket SLEEVES, as thick as the body asks for; hands never sink into the table. Face determined and worried, the mouth MOVES as he speaks (no voice). Closer camera, less empty table, Mitchell + poster fill the frame, slow push-in all the time. Caption never on the poster or the face. Audio timing and other scenes untouched. **Show 8 checked stills first; no full render before approval.**
- **Scene 9d paper, latest (cockpits + finger approved; change NOTHING else):** hands solid white with full black outline, always IN FRONT of the paper, nothing pierces it; no hand over the text (hold at a lower corner/side edge, tap the blank lower part); "WARNING: AIR POWER" readable in every frame; paper whole in every frame incl. the first; paper inside x <= 0.85; check EVERY frame; all QC PASS. Also look at the black dot left of the caption in the "later?" frames. Show the stills again before the final render.
- **Pearl Harbor close shot (12, "over Pearl"):** the A6Ms never pass through each other, clear distance between them, a bit higher above the water; the lollipop trees and white cylinders in the background become a realistic shore/harbour at the quality of the other scenes.
- **All aeroplane shots:** most aeroplanes fully inside the frame, none cut in half by an edge. Same NUMBER of aeroplanes; only camera angles and aeroplane positions change.
- The small clear windscreen in front of the 1921 pilots is right: keep it as it is.
- **GATE again:** show ALL corrected frames together, wait for approval, then final render, MP4, push.
- **Cockpits:** 1921 Martin: pilots sit INSIDE an open cockpit hole in the fuselage (chest up), leather helmet and goggles, Mitchell too. A6M and B-25: closed glazed canopies. Shapes and number of aeroplanes unchanged.
- **GATE:** show stills of these scenes, wait for the user's approval, only then render the final 61 s video, deliver the MP4 and push. Nothing else may change (final cap scene included).
- ~~Scene 9 finger~~ (superseded): half the size of the hand, thin and in proportion (the first version was far too big).
- **Scene 13 "him.":** the admiral TAKES HIS CAP OFF with BOTH hands and holds it in front of his face (bare head visible above it, both hands on the cap); it must not look like a cap pulled down over the head.
- **Scene 9, "Mitchell kept warning them":** NO thumbs-up look. Serious face, he WAGS HIS INDEX FINGER from side to side as a warning (long clear finger, never a thumb).
- Scenes 4–13: same quality, no empty frame. Then deliver the MP4 and push (never the video).

## 7. Status
- [x] Voice 61.000 s, 154 words timed.
- [x] Scenes 1–3 built, dense QC, approved by the user.
- [ ] Eyes and moustache notes applied, scenes 1–3 re-checked.
- [ ] Scenes 4–13. [ ] Music. [ ] Full render with per-frame QC. [ ] MP4 delivered, changes pushed.

## 8. Small-flaw backlog

### 9d status (easel version, waiting for the user's approval)
- Built: poster on a wooden easel, empty hands, braced left hand, right fist lands on "kept" (f1034) and "warning" (f1046), full jacket sleeves (`Extras.sleeves`), talking mouth (`mouth: "talk"`, `open`), papers hop, continuous push-in. QC PASS on every frame 1026–1049.
- Backlog (not touched, user said leave other scenes): 9e, f1050–1053, `FACE_OVERLAP`: Mitchell's head covers part of the left admiral's face for 4 frames after the cut. Ask the user before changing it.

### NOTE (user, after the easel version): 9d approved except the points below. Do NOT touch sleeves, fist motion, poster, voice timing. Base = version without binocular.
- A) f1026–1049: camera up a bit so the table fills AT MOST 1/3 of the frame; Mitchell a bit right (head and arm off the left edge); poster not cut; brows more knitted and determined.
- B) f1050–1055 (9e): same room: easel + poster and paper stack visible here too, same things on the table in both shots; Mitchell NOT smiling, serious and worried; both admirals' faces whole; no empty blue area at the bottom.
- C) Mitchell's hair, ALL scenes: fits the head exactly (no gap, no beanie bulge, no sideways slip); hairline centred on the face; both sideburns same level and length; hair moves with the head when it tilts/turns; colour, gloss, line width unchanged; never pokes out of a hat. Face, head shape, body, clothes, animation unchanged.
- Captions never on faces or the poster.
- Show: hair old/new close-up side by side; 2 frames with a tilted head; 4 frames each of A and B. Then finish planes + harbour, show frames, WAIT for approval. No final render before approval.

### NOTE (user, NEWEST list; do it in this order)
APPROVED, do not touch any more: conference shots f1026–1070 (version with BOTH admirals' faces whole) and Mitchell's new hair (also the grey 1936 one, same fit).
First look at every listed frame with the current code; leave what is already right, fix the rest in order:
1. f1190–1230 (old Mitchell in the armchair): legs go into the chair. Hips ON the cushion, legs out over its front edge, bent down at the knee, SHOES flat on the floor, feet in frame; no leg/arm/body through any part of the chair. Check with a side render too.
2. f750: a big bomber behind them instead of empty grass; the characters fill the frame.
3. f1090, f1150: Mitchell must not smile in court. First serious; after "Guilty" sad but upright.
4. f1410–1470: Japanese planes big enough to read as planes, not into each other or the ships, high above the water.
5. f1250: the red thing by his hand is unreadable. If it is the model plane it must look like one.
6. f110–130, 590, 670–690, 1110–1130, 1350–1390, 1490–1510, 1670–1690, 1770, 1810: the bottom of the frame is empty: camera closer or aimed higher, characters and action fill the frame.
7. f1350–1390: three frames almost the same: clear push-in, the sailor moves.
8. f1670–1690, 1810: the B-25 bigger and nearer.
ALL scenes: no hand, arm or leg inside a table, chair, floor or any object; faces, signs and captions never cover each other. Voice timing, caption text and good scenes unchanged.
Then: 2 big frames of every fixed scene, a side view of the chair, a new contact sheet of the WHOLE video. WAIT for approval, no final render.

## USER NOTES (newest, on top of the list of 8)
**APPROVED, do not touch:** armchair (f1176–1236), courtroom with the whole MILITARY COURT plate, the take-off (scene 6), the B-25 shots of scene 13, the grey hair.
1. f1165: the red model aeroplane sits IN the hands: both hands hold the fuselage from below and from the sides, fingers in front of it, palms behind it, no gap; it is tied to the hands and moves with them; a little smaller; it covers neither the face nor the tie, and the caption never falls on it.
2. f1238–1262: no aeroplane at all in this shot (not in a corner, not on the floor).
3. Same shot: Mitchell turns to the "MITCHELL FOUND GUILTY" page, looks at it sadly, slowly brings one hand to his chest, the other arm hangs naturally. The headline is fully readable, his head never covers it.
4. f1270–1300: no smile; he looks thoughtfully out of the window at the aeroplanes.
Whole film: nothing held in a hand may float. Voice timing unchanged. Show: 3 close-ups of the hands (1165), 6 frames of 1238–1300, then 110–130, 590, 670–690, 1350–1390, 1410–1470, 1490–1510, then a new contact sheet of the whole film. Wait for approval; NO final render.

### Status of the newest notes (built, waiting for approval)
- Model aeroplane: `lib/grip.ts` (fingers belong to the held thing, palms come from its points); used in 11a; `wingFingers` + `stick` hold the toy by its upper wing in 1a, 2c, 3f and under the belly in 3b (the toy follows the solved hand). The UNFAIR report (9c) is held by its edge with fingers on the page; the harbour newspaper is NOT (see below).
- 11c: he looks at the page (head and `gaze`), hand to the chest, no aeroplane. 11d: thoughtful look at the bombers, no smile.
- Scene 6 is now ONE shot (6a): the big Martin takes off beside the runners, two more in the air (the 8-frame flash 6b is gone).
- Harbour: `lib/land.ts` (eroded hills, palm and broad-leaf tree lines), navy yard with quays, iron warehouses, lattice cranes; Zeros placed with `flyIn` (nine, five, three, nine), whole and clear of the masts.
- 5b and 12b: the sign stands high, the character under it; 12b pushes in from the whole quay while the sailor lifts his mug and waves.
- Rules learned: faces/signs/captions never overlap; the bottom of the frame is never bare floor; seated legs come over the seat's front edge; whole aeroplanes; nothing held may float.

### User note: Pearl Harbor approved, two small fixes
- **Pearl Harbor (scene 12) is APPROVED: aeroplanes, ships, mountains, sign and camera stay as they are.**
- Newspaper (f1624-1660): the sailor's hand is the plain ROUND hand with its full outline, in front of the page's left edge (no fingers on this page). It is fixed to a point of the page, so it sways with it. Done.
- Harbor Office (f1476-1528): both sailors stand on both feet, two legs of one length (`planted` in `lib/acting.ts`), inner hands on their bellies so they never meet. Done.
- Backlog (not touched, scenes outside this note): f561 FACE_OVERLAP on the chief, f656 and f1157 CAM_JUMP (first frames after a cut).

### User note: ALL SCENES APPROVED; one last change, then the final render
- Restore point: git commit db542dd (local tag `mitchell-approved`). Nothing else may change: no scene, character, camera, light, caption or timing.
- 3f (f528-567, "Mitchell bombed it."): nobody holds the toy aeroplane; it hangs over the ship on one thin cord from the middle of the upper wing, straight up and out of the frame. `hang` in `places/boardroom.ts` keeps the cord exactly between the two faces in every frame; it sways a little.
- Final render: native 1080x1920, antialiased, high bit rate; no shimmer, no flicker, nothing popping. Afterwards: one frame per scene taken from the video itself, compared with the approved stills; send the video, those frames and its length.

### User note: cord scene approved, FINAL RENDER AT THE HIGHEST QUALITY
- **Every scene is approved. The content of the scenes must not change any more.**
- Every frame drawn at 2160x3840 (PNG, no JPEG step), Lanczos down to 1080x1920: `tools/render4k.mjs` (resumable, QC of every frame in `qc.log`).
- Encode: `tools/encode.sh`: H.264 High, CRF 14, preset slow, yuv420p, bt709, 30 fps; AAC 320k 48 kHz.
- Check of the finished frames: `tools/check_frames.py` (missing, black, frozen, one-frame flashes).
- Afterwards: one full-size frame per scene from the video itself, compared with the approved frames.
- Left as they are because the scenes are approved (small): fast first frames after a cut (f568-570, 654-657, 1142-1145, 1156-1157), the shouting admiral's hand touches the left edge (f924-933). The four ZFIGHT lines (f310, 1047, 1441, 1667) are harmless: nothing shows in the picture.

### USER TASK (newest): only 4 places, nothing else changes
Backup of the finished state: local tag `mitchell-final-v1`, `out/m/backup_v1/` (video, all 1830 frames, qc.log).
1. "1921" (1a): Mitchell holds the red toy in the same place, but with a ROUND hand, no fingers.
2. "me" (4d): the same gesture at the ship with a round, finger-less hand.
3. "called the test unfair" (9c): the hand that holds the UNFAIR report is round, no fingers.
4. Last "Mitchell." shot (13f): the two pilots' inner hands ran into each other: pilots a little apart, a gap between the hands in every frame.
Round hand = the sailor's hand on the newspaper: whole black outline. Toy and report stay fixed to the hand, no gap, nothing floats; the hand covers no text and no face.
Everything else in these shots stays: faces, hair, clothes, other hands, places of things, background, light, camera, captions, sound. No change to the character file that reaches other scenes.
Show start / middle / end of each shot and an old/new close-up of the hand. WAIT for approval. Then draw only these 4 shots again at the final settings (4K to Lanczos), reuse every other finished frame, join, check the cuts before and after, send the video and its length.
**Status: built, waiting for the user's approval (no render yet).** Frames: 1a f0-35, 4d f620-653, 9c f970-1025, 13f f1806-1829.
- `roundRim` (lib/grip.ts): whole black ring of a round hand that holds something. `holdAt` (boardroom): toy and report stay exactly where they were, the arm goes to them. 4d: `noThumb`. 13f: pilots 3 cm further apart each, inner hands 3.5 cm nearer to their own bodies.
- After approval: delete those frames from `out/m/final4k/png` (a copy is in `backup_v1`), rerun `render4k.mjs`, encode.

### USER: the 4 fixes above are APPROVED. Before the render, the same for the 3 other shots with fingers on the toy (quality before speed)
1. "battleships" (2c): Mitchell holds the toy over the ship. 2. "A tiny plane?" (3b): the laughing admiral holds the toy. 3. "He left the Army" (11a): old Mitchell holds it with both hands; it stays a two-hand hold.
Hands: round, no fingers, whole black outline (the user's message broke off here; same rules as for the first 4: toy stays in its place and fixed to the hand, no gap, no covered face or text, nothing else in the shot changes).
**User's notes on the first version, then APPROVED for the final render.** Frames: 2c f233-305, 3b f354-383, 11a f1156-1171.
- 2c: the ship's masts and rigging must not touch the toy or a hand; the other hand is round too, no finger. The toy now sits ON the round hand, high beside his head (`onScreen`, `sideOn`, `aimTo`, `roundHand` in lib/grip.ts).
- 3b: the toy sits on the palm: hand under the belly, behind the wheels.
- 11a: the toy (1.4 x) sits on both hands, under the belly and under the tail; nose, propeller and tail free.
- Rule: a held aeroplane sits on top of a plain round hand; nothing passes through a hand.
- Final render: only f0-35, 233-305, 354-383, 620-653, 970-1025, 1156-1171, 1806-1829 (269 frames) are drawn again; all other frames are the finished ones.
- **DONE:** `out/m/release/mitchell_final_v2.mp4` (not in git): 1080x1920, 30 fps, 1830 frames, 61.000 s, H.264 High CRF 14 slow, AAC 320k 48 kHz, 145 MB. Per-frame QC of the 269 new frames: PASS except the known CAM_JUMP at f1156-1157 (approved camera). The other 1561 frames are byte-identical to v1.
