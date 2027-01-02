# CLAUDE.md — cartoon-shorts-kit

Vertical cartoon shorts: flat 2D "card" characters in a detailed 3D world, rendered with three.js inside Remotion.
The user writes in Turkish; code, docs and every on-screen word are in English (only `docs/DERSLER.md` and `docs/ARACLAR.md` are Turkish: the user reads them).
These rules come from the user's notes on the Goddard short (`shorts/goddard/`) and from what was learned while making it.
They apply to every new short unless the user says otherwise. When a later user note conflicts with this file, the note wins: write it here (and in the short's PLAN.md).

**Before every new video read `docs/DERSLER.md` from start to end** (Turkish: every fault so far, its cause, the fix and how to avoid it, the approved settings in numbers). Then this file, then `docs/ARACLAR.md` (the ready code and how to use it). A new lesson goes into `docs/DERSLER.md` under its topic; only the most important rules go here. Old lessons are never deleted.

## The rules that matter most
1. **No character ever makes a sound.** Laughing, shouting, crying, surprise: only face and movement. The only human voice is the narrator. Sounds of things and animals may stay (section 1).
2. **New characters in every video.** Only the drawing engine is used again, never a person of an older video.
3. **What is approved is frozen.** Change only what the user names, then read `git diff`. No final render before the preview is approved.
4. **Find the faults before the user does:** hands, faces, edges in the first, middle and last frame, moving shots at 6 frames per second. Report each with its second, before / after; say openly what stays.
5. **Faces are always whole and free;** hands are plain round balls; nothing (post, sign, bar, hat, caption) lies over a face.
6. **Nothing floats, nothing goes through anything, no thing is in two places.** Measure the height of what a thing stands on; give it a contact shadow. One hat on a head, ever.
7. **Limbs keep their length.** A hand that cannot reach means: move the person or the thing. Feet on the ground do not slide.
8. **Nobody is cut by the frame edge** in any frame of the shot, not only in the middle one.
9. **Measure without drawing first** (`film_qc.mjs`, `motion_qc.mjs`), then look, then draw big.
10. **Write to the user in Turkish.** Send a video alone, as a downloadable file.
11. **No surprise is seen before it is spoken; the first 2 seconds move; the most important moment gets 5-6 seconds and is big** (section 16).
12. **War and prison stories:** no striped prisoner clothes, no Nazi symbol, flag, salute, blood, death or firing weapon (section 16).

## 0. Working rules
- **Read the short's `PLAN.md` first at every step.** Every new user instruction goes into it straight away.
- **Quality before speed.** Speed must never cost quality.
- **Review frames yourself after every scene:** contact sheets from `tools/sheet.py`, plus the QC log. Fix every FAIL before moving on.
- **Never touch a scene the user approved or froze** (Goddard: scene 6 street "dokunma"). Note any flaws in it in PLAN §16 instead.
- **Small flaws go into a backlog** (PLAN §16) and are fixed together later. Serious flaws are fixed now.
- **When the user is away and says not to wait:** build everything, review it yourself, then show a few frames per scene and the final video (SendUserFile).
- **Git:** commit on the session branch. Push only when asked. No PR unless asked.
  - Never commit rendered videos: the final MP4 is about 120 MB, over GitHub's 100 MB limit, and `out/` is git-ignored.
  - Never commit voice/source audio the user did not ask to commit.

## 1. Format and audio
- 1080×1920, 30 fps, exact length of the voiceover (Goddard: 61.000 s = 1830 frames). 
- **Final render, highest quality** (user's rule since the Mitchell short; time does not matter): every frame drawn at 2160×3840 as PNG, Lanczos down to 1080×1920, never an upscale, never a JPEG step, never draft settings. H.264 High, CRF 14, preset slow, yuv420p, bt709; AAC 320k 48 kHz, `+faststart`.
  - `shorts/mitchell/tools/render4k.mjs` (resumable, ~7 s per frame), `check_frames.py`, `encode.sh`.
  - Newer and faster: `kit/cards/tools/final.sh` (section 13), in stages: heavy places (sea + town + ships, about 6 GB a lane) first with 2 lanes, the rest (about 4 GB) with 3. Night scenes of the Violet kind: one at a time (`NIGHT=a-b,c-d` for `shorts/violet/tools/final.sh`). Never 4 lanes: over 14 GB the WebGL context is lost and frames turn white or black.
  - After the drawing: `check_frames.py`, then `compare.py` (every frame against the approved preview, field by field: it finds a floor that jumps for one frame, which the mean of the frame hides), `encode.sh`, `check_mp4.py`.
  - Never render the whole video before the user has approved the frames.
  - Afterwards take one full-size frame per scene out of the MP4 itself, compare it with the approved frames, and report resolution, frame rate, bit rate and length.
- **Narration:**
  - The user's file, untouched except a tempo change to hit the exact length (`atempo`).
  - Word times come from faster-whisper (`words_en.json`), and every cut is looked up from them (`timing.ts`: `wf(i)` = the frame where word i starts).
- **Music bed: 20 dB under the narrator while he speaks** (section 20; until December 2026 it was half the level, −6 dB, without ducking).
  - **Ride the level** so the distance to the voice is the same in every scene: climaxes (launches) otherwise reach −1 dB and cover the narration. See `shorts/goddard/tools/music.py`: original synthesized score, gain limited to −8..+3 dB and smoothed.
  - Master: one linear gain to −14 LUFS, soft limit at −1 dBTP. Check per-section levels; you cannot listen, so measure.
- **No sound out of a character, ever** (user, 24 December 2026): no laugh, shout, cry, gasp or word, and no mouth that moves as if reading; it is all shown by face and movement. The narrator is the only human voice.
- **Sound effects only when the user asks for them,** and then only of things and animals (stamp, door, coins, whistle, horse, gull). One event, one sound; always quieter than the voice.
- The limiter stands at −2.7 dB: AAC adds up to 1.4 dB to the peaks (at −1 dB the finished file went over 0). Ready code without any human voice: `kit/cards/tools/sound.py`.

## 2. Captions
- **Placement:** word by word, centred at y = 0.6 of the height, one word at a time with a small pop.
- **Look:** Montserrat 900, white, thick black outline and a soft dark shadow. Every word the same font size; max width 70%; never cut off.
- **Faces:** a caption never covers a face, tears and chin included. Check: `FACE_VS_CAPTION` uses the whole face disc. Keep eyes and mouths out of the 55–65% height band.
- **Newspaper text:** a caption never sits on readable newspaper text. Hold or frame papers so the caption falls on a plain area.

## 3. Safe area (Shorts UI)
- **Nothing important in the bottom 20% or the right 15%:** faces, newspaper text, captions.
- **Checks:**
  - `SAFE_AREA` covers faces plus the `keep` points a place declares (headline corners, held paper).
  - `BODY_IN_FRAME` keeps character joints inside x 0..0.85.
- **Characters are never cut in half by a frame edge.**

## 4. Character style (identical in every scene)
- **Faces and hands:**
  - Big round **white heads** with a thick black outline; very simple faces (dot or line eyes, short thick brows).
  - Simple **white hands** with a thick outline; thin-line arms.
- **Bodies:** full capsule/bean shapes with detailed clothes (vest, tie, buttons, belt, lapels, braces, pockets).
- **Hats and props:**
  - Small hats, fully **opaque**, with a clear colour and a black outline.
  - Hats draw **above** the face layer; a face layer printing over a hat made it look see-through.
  - Brims sit above the brows; caps never slide over the eyes, in far shots too.
  - No translucent props on characters (the editor's visor was removed entirely: the editor has no hat and no visor).
- **Laughing:**
  - ^^ closed curved eyes, a huge open grin with separate white teeth, blue tears squirting sideways and down the cheeks.
  - Head tipped back, torso folded forward.
  - Some slap the table, point or hold their bellies.
- **Ashamed:** blush, eyes down, a sweat drop, a hand at the collar or neck.
- **Hero (Goddard):**
  - Glasses, a thin dark moustache with an outline that reads even far away, dark suit, no hat.
  - Serious and determined, **never angry**: level brows, never pulled down.
  - Excited moments get raised brows and a slight smile.
  - He ages with grey hair and a grey moustache; he gestures and is never static.
  - The hero fills **at least 1/3 of the frame height** (`HERO_SIZE`).
- **Props in hands sit in the hand.** A pointer's butt is in the fist, never floating.
- **From the Mitchell short:**
  - Nothing held may float. Either fingers grip it (`shorts/mitchell/lib/grip.ts`: the fingers belong to the thing, the palm comes from its points) or a plain round hand is fixed to a point of it. On a held newspaper the user prefers the plain round hand.
  - No single raised finger and no thumbs-up.
  - The hero's eyes are always open; a confident slight smile, but serious or sad where the story is.
  - Hair fits the head exactly (no gap, no bulge, no slip), sideburns level, and it moves with the head.
  - The same kind of person (all admirals) has the same clean white moustache.
  - Standing: both feet on the ground, legs of one length. Seated: hips on the cushion, legs over the front edge, shoes flat on the floor. No limb inside a table, chair or floor.

## 5. THE face rule (most important)
- **Every character's face is always fully visible.** Eyes, brows, mouth and tears are never covered by a hat, the frame edge, the caption, the angle or another object.
- **Heads turn to the camera; bodies turn about halfway.**
- **Checks:** `FACE_IN_FRAME`, `FACE_TOWARD_CAM`, `FACE_BLOCKED`, `FACE_VS_CAPTION`. Any violation is a FAIL.
- **A face entering through a frame edge during a pan or tilt is a violation too.**
  - Prefer a **cut** to a move that slides a character in.
  - Examples fixed in Goddard 10a (the tower tilt brought his face up through the bottom edge, so it became the tower, then a cut on "never") and 12a (a pan onto the reporters became a pull back from the TV).
- **Vertical frame = few people.** The visible half-width is d·tan(hfov/2), with hfov = 2·atan(tan(vfov/2)·0.5625).
  - A three-person shot behind a desk could not keep all bodies inside the frame, so it became two people.
  - Stage groups in depth, or cut between them.

## 6. Camera
- **Movement:**
  - Always moving: eased push-ins, pans, orbits, cranes. No jitter, no static holds.
  - **At least 3 different angles per scene.** Characters are big and fill the frame; no small figures in a wide shot repeated for many frames.
  - Never frame an empty table or set while the characters are elsewhere.
- **Never inside or through an object** (`CAM_CLEAR`: ≥ 10 cm outside every set mesh box). Check the whole path, not just its ends.
- **Pacing:** the first ~25 s cut every 2–3 s. Cuts follow sentences and stressed words (`wf(i) - 2..4`).
- **Helpers (`lib/shot.ts`):**
  - `faceShot(X, {az, el, ry|dist, fx, fy, fov})`: `ry` is the face radius as a fraction of the frame height; `fx`/`fy` place the face.
  - `headOf(pose)`, `jointOf(...)`, `move(f, f0, f1, camA, camB, ease)`.

## 7. Sets and props
- **Sets:** near-realistic, bright, detailed 3D (PBR textures, HDRI light, soft shadows, depth). **Never empty:** dress every set fully and keep it alive (smoke, motes, moving props).
- **The bottom of the frame is never bare floor or grass:** bring the camera closer or aim higher.
- **Aeroplanes, ships and cockpits are realistic and true to the year,** whole in the frame, big enough to read, never into each other.
- **All on-screen text is English:** papers, signs, boards, labels, TV graphics.
- **Real organisations:** do not imitate them. Use invented mastheads such as "PARIS NEWS", never the name of a real paper ("The Times" is one too).
- **History:**
  - Look it up and match the real objects. Example: Goddard's 1926 rocket had a thin pipe frame, the motor on top and the tanks below (not a cartoon fin rocket).
  - Real dates are exact: TUESDAY, January 13, 1920.
- **Papers:**
  - Clean, flat, **opaque**, with a dark ink back, and `userData.paper = true`. Held papers sit in front of the body at the hands' midpoint, nudged toward the camera.
  - QC `PAPER_OPAQUE` / `PAPER_BEHIND_BODY` (≥ 2 of 5 points hidden by a character = FAIL).

## 8. Z-fighting
- **Never place a flat model flush on a surface.** Lift sheets and decals 2–4 mm; scanned flat models lying in a table plane z-fight into "torn papers".
- **Overlapping coplanar parts:** shorten one (wall wainscots stop short of corners), offset depth, or use a cylinder instead of stacked discs.
- **QC `ZFIGHT`:** a grid of view rays; two different opaque surfaces under 1.5 mm apart = FAIL.
  - It ignores hidden meshes and BackSide ink hulls.
  - For meshes that intersect on purpose (snow ridges), set `renderOrder` to silence false hits.

## 9. Technical lessons
- **Render setup:**
  - swangle GL and `/opt/pw-browsers/chromium_headless_shell`.
  - Stills: `node shorts/goddard/tools/stills.mjs <outdir> <scale> Goddard <frames…>` prints `QC fN: PASS/FAIL`.
  - Full render: `node shorts/goddard/tools/render.mjs out/g/final 150 3` renders resumable 150-frame chunks at CRF 10 and logs QC for **every** frame to `qc.log`. About 1.5–2 s per frame at concurrency 3.
  - Then concat, mux the mix and encode at CRF 18.
- **Read the full per-frame QC log after the full render.** Sampled stills miss flaws that live between samples (faces sliding in mid-move). Fix the serious ones, then re-render only those chunks.
- **Character scale and poses:**
  - Characters live in a group scaled by `D_SCALE = 0.5`; convert metres with `toD`.
  - On raised floors pass `floor: toD(y)` to `stance`; `hipY` is relative to the floor, and misusing it stretches the legs.
- **Light:**
  - Point lights on huge objects need tiny factors (Saturn V flames: `lightK 0.015`) or the frame washes white.
  - Flame outer layers use normal blending so they read on bright skies.
- **NaN guard:** `Math.pow` of a value that can go slightly negative returns NaN, which broke a LatheGeometry. Clamp with `Math.max(0, …)`.
- **Assets:** Poly Haven CC0 in `public/ph/`. Download with curl (proxy), not Node fetch.
- **Before every commit:** typecheck with `npx tsc --noEmit -p .` from the repo root.

## 10. QC checklist (every scene)
- **Automatic checks:** `FACE_*`, `SAFE_AREA`, `BODY_IN_FRAME`, `HERO_SIZE`, `KEEP_IN_FRAME`, `CAM_CLEAR`, `ZFIGHT`, `PAPER_*`. All PASS on dense samples, then on every frame of the full render.
- **By eye on contact sheets:**
  - broken characters, cut captions, empty frames, shaky camera, sync;
  - camera inside objects, cut faces, safe area;
  - non-English text, see-through hats or papers, torn-looking papers.

## 11. Newest user rules (Violet short, December 2026): they win over everything above
- **Error check before every showing:**
  - Look at the start, middle and end of every shot, zoomed in on hands, faces and frame edges.
  - Report every fault found with its second, fix it, and show a "before / after" close-up.
  - Never hide something that could not be fixed or that is uncertain.
- **Hands:** no fingers, no thumbs, no finger lines, on anybody (background figures and hands on tables too). One plain round ball with a whole outline.
  - Hands never overlap each other, are not too big and are never cut by the frame edge.
  - A held thing sits exactly in the hand and is held the same way in every shot; nothing floats.
- **Characters:** new ones in every video (never a cast of an older short), each clearly different (face, hair, brows, eyes, height, body, clothes); only the drawing style stays the same.
  - Hair, hats and beards look natural (no wig, no mask); no detached feet or parts; poses and expressions fit the event.
- **Scenes:** never an empty moment, cuts included; characters on screen most of the time; the first 25 s very striking.
  - The camera moves, but not fast. Places, objects and light are detailed.
  - Nothing goes into anything else (poles, ropes, things in hands, feet in chairs or floors).
  - Captions never cover a face, never overflow and match the voice word for word.
  - No real photograph, film scene, song or logo.
- **Order, waiting for approval at every step:** characters → start, middle and end frame of every scene → preview with sound → final. Never break what was approved; change only what was named.
- **Final:** draw 2160×3840, Lanczos to 1080×1920, PNG frames, 30 fps, H.264 High, CRF 14, preset slow, yuv420p, bt709, AAC 320 kbps 48 kHz. No black or broken frame, no audio drift. Send the MP4 as a downloadable file, then commit and merge into main (never the video or the voice file).
- **Sea, ice, smoke, sky and ships are as realistic as possible** (the characters keep the flat drawing style):
  - Sea: waves of different sizes, no repeating pattern, foam, reflection, depth. Ships sit in the water with water at the hull and a foaming wake.
  - Smoke is one soft volume, never separate round balls: dense at the funnel, wider and thinner higher up, blown against the ship's heading, lit and shaded, always moving, never through a funnel or mast.
  - An iceberg is bigger than the ship: sharp peaks, cracks, blue shadows, visible under water, ice pieces around it.
  - Ships fill the frame; no empty sea.
- **Captions sit at y = 0.67 since the Violet short (instead of 0.6) and never on a hand** (QC `HAND_VS_CAPTION`), nor on a ship's name; keep faces out of the 60–74% band.
- **People in the foreground are big:** no small figures behind a lot of empty deck, and nothing in front of the hero.
- **Broken ship parts look like riveted sheet steel.** Smoke of a far ship is drawn before the people (never over a hat).
- **A blow or crash is realistic:** no cartoon burst, no stars over the head. Water or debris at the hit, one hard camera knock that calms into a slow sway, then a dazed face (half-closed eyes, head swaying).
  - The person stays in the frame, the caption stays still, hands stay beside the head, no blood. A dull thud and a splash only, quieter than the voice.

## 12. Faults corrected in the Violet short: never again
- **Arms:** both arms of everybody are seen whole, from the shoulder over the elbow to the hand. An arm never starts at the chest, ends at the shoulder, hangs loose at the elbow or vanishes behind the head.
- **Held things and faces:** a picture, a paper, a bag is held at chest height and a little in front of the body. It never touches or covers a face or a chin.
- **A baby (or anything handed over) is never in the air:** the giver's hands stay on it until both hands of the taker hold it; then it lies in front of the chest, in two hands.
  - It goes over a rail, never through it, and no bar crosses its face.
- **Hair never covers a face,** also not the face of a baby in the arms: the baby is in front of long hair. Loose hair ends in natural strands, not in a straight cut, and is never half transparent.
- **Nothing of the set stands between the lens and the people** (a wall once hid all but their legs). Look at the first, middle and last frame of every camera path.
- **Empty bottom of the frame:** the rule of section 7 also holds for decks, quays, table tops and dark water. The camera comes closer; the character is never enlarged or drawn again.
- **Side edges:** held things (a suitcase), waving hands and elbows stay whole in the frame during the whole move, of the people behind too.
  - `HAND_CUT` sees hands only: check things by eye at the start and end of the shot.
  - Fix these before the stills are shown. After approval the scene is frozen and the flaw stays (Violet: 17.1-18.2, 21.0-21.4, 35.8-36.5, 55.5-56.8 s).

## 13. Code to reuse
**Start a short with `node scripts/new_short.mjs <name>`; take everything from `kit/cards`.** How to use it: `docs/ARACLAR.md`.
- `kit/cards/index.ts`: the newest engine (Parker short): characters, round hands, clothes brush, expressions, movement, camera, light, surfaces, sea, sky, smoke, snow, ships, horse, town. It does not export the old casts, on purpose. `kit/cards/light.ts`: the four approved lights in numbers.
- `kit/cards/walk.ts`: the walk whose feet do not slide at the stop. Do not use the older one in `shorts/parker/lib/play.ts`.
- **Never edit the code of a finished short** (`shorts/goddard, mitchell, violet, parker, colditz, yamaguchi, hodges, morgan, lustig, backrooms, juliane`): its video could not be drawn again. Copy the file into the new short's `lib/` and change it there.
- **Tools, all with `SHORT=<folder>`:** `kit/cards/tools/` (`words.py`, `film_qc.mjs`, `motion_qc.mjs`, `sheets.mjs`, `look.mjs`, `six.sh`, `bad.py`, `sound.py`, `preview.sh`, `final.sh`, `watch.sh`, `compare.py`) and `shorts/violet/tools/` (`stills.mjs`, `clip.mjs`, `final.mjs`, `check_frames.py`, `encode.sh`, `check_mp4.py`). `DRAFT=1` only for previews.
- **Older parts still useful:** `shorts/violet/lib/`: `liner.ts` (liners, lifeboats), `ice.ts`, `blast.ts`, `world.ts` (`dayWorld`, `nightWorld`); smoke out of funnels: `funnels` in `places/ships.ts`. Pass the short's own `words` to `<Stage>`, or `HAND_VS_CAPTION` checks against old captions.
- **Parts of the Colditz short** (snow on roofs, snow that flies up, the living blueprint, a house cut open, a seated pilot, the path of a flying thing, soft end): list in `docs/ARACLAR.md`, section 9. Copy, never edit.
- **Assets:** `python3 shorts/violet/tools/fetch_assets.py` and `python3 shorts/parker/tools/fetch_assets.py` (for Colditz parts also `shorts/colditz/tools/fetch_assets.py`) once in a new container (`public/ph/` is not in git).

## 14. Rules of the Parker short (user, 23 December 2026): they win where they differ
- **Error check:** hands, faces and edges are zoomed in on in the first, middle and last frame of every shot, and **every shot with movement is looked at with 6 frames per second.** Every fault is reported with its second, fixed, and shown "before / after" close up; what cannot be fixed is said openly.
- **Movement:**
  - Arms turn from the shoulder, legs from the hip; in no frame do they tear, get shorter, or come out of the body or the hair.
  - Feet stand on the ground and do not slide while walking. Movement starts and ends softly: no teleporting, no trembling, no sudden jump.
  - A thing that changes hands is always in somebody's hand; it never hangs in the air and never passes through anybody.
  - At most 2-3 big movements at the same time, the others move a little. A crowd never does the same thing at the same moment.
  - **Hard moves are shown first as a 2-3 s low-resolution test** (laughing fit, handing over money, a rearing horse, sliding policemen, putting on a coat, running away).
- **Picture:**
  - Every place has its own light. Soft shadows, contact shadows, a thin light on the edge of the characters.
  - Stone, wood, steel, brass, paper and cloth look real close up; no surface of one flat colour.
  - Something in front, in the middle and behind; the distance slightly hazy. Water, steam, smoke and snow natural.
  - No jagged edges, no flicker, no blurred text, no smoke like popcorn.
- **Characters:** told apart by their silhouette alone. Clothes with stitches, buttons, patterns and folds. At least 5 expressions each. Hair, hat and moustache fit the head; no loose parts. At least 8 different people in a crowd, no copies.
- **Pace:** a new angle or a surprise every 2-3 s, the first 25 s fastest. Lively, exaggerated movement, nobody frozen. A quick push in to a surprised face, a short knock on an impact; it must not make anyone dizzy.
- **Sound:** an original score, effects of things and animals; nothing covers the narrator (section 1).
- **Order, waiting for approval at every step:** characters → places → tests of the hard moves → start, middle and end frame of every scene → preview with sound → final → commit, push, merge into main.
- A skin colour the user asks for wins over "white heads" of section 4 (the worker is dark, the short policeman plain skin: no red cheeks, nose or ears; whistling or shouting he turns only faintly pink, softly, and back).

## 15. Added after the Parker short (24 December 2026)
- **Some faults only exist at 2160×3840.** After the approval draw one frame of every shot at full size. A long part whose joint lies level with the lens jumps for one frame: keep joints away from the camera's path (45.2 s). A fault that comes back exactly the same has a cause: look for it, do not just draw again.
- **Black surfaces seen from one side** are triangles inside out, not missing light (the horse). Look at every hand-made surface from four sides.
- **A material is chosen under the light of its place:** pale stone in blue light looked like snow. Behind bars means behind the bars, with a framed opening for the face.
- **Things in the background live too:** no frozen horse, dust or people after a cut. The result never shows before the cause (the SOLD mark before the stamp).
- **Patches, stripes and patterns on arms and legs** can vanish when the limb turns: watch them at 6 frames per second.
- **Red cheeks, circles and paint-like red faces are out.** At most a soft faint pink that comes and goes (`flushAt`).
- **`B-…` compositions are as long as the whole film,** otherwise every picture shows the same frame. If the first two pictures are the same, the tool is wrong.
- **Join preview parts with the concat filter** (`preview.sh`), never with the demuxer: it froze 2 seconds.

## 16. Rules of the Colditz short (user, 24-25 December 2026): they win where they differ
- **War, prison and other painful subjects:**
  - Never dress a prisoner in striped pyjamas or stripes of any kind: it recalls a concentration camp. Plain colours (mustard, khaki, brown, grey), patches and knitting are fine; look at trouser ends and cuffs too.
  - No Nazi symbol, Hitler, salute, flag of any country, blood, death or firing weapon. Guards wear plain grey without any badge. A wave has a bent elbow, so it never reads as a salute. No red stain on snow or cloth.
  - What never happened in reality is shown as a plan (the living blueprint). People of another time (the year 2000) never appear in the war scenes.
- **No surprise before its word.** For every surprise write down the second it is spoken, the first frame it is seen in, and what is seen until then: drawings of a plane on the wall gave the idea away; the checked bed sheets stay hidden until "sheets".
- **The first 2 seconds are never still:** the camera moves from frame 0, somebody points, somebody else does something, the light wanders. Here the viewer decides whether to scroll on.
- **The most important moment is never short or small:** 5-6 seconds, three shots (it rises and people watch · close and big, the key words fall here · the hero's face with it behind). If the voice is too short, put silence into a silent spot of it; never cut or stretch the voice. **The video never ends abruptly:** the music fades and the picture melts into light, not black.
- **Nobody's hand or arm comes over anybody's face,** in no frame of a movement, nor over the own face. Measure every frame (`shorts/colditz/tools/faces_qc.mjs`).
- **Somebody in a vehicle:** sits exactly on the measured seat, arms and body stay inside the hull, the whole face and the shoulders are seen, no rim over the mouth, and moves with the vehicle (`cockpit_qc.mjs`: all points in the vehicle's own metres).
- **Cloth, doors and wings pass through nothing:** keep the area they sweep empty.
- **Lying snow is thick:** its own mesh with a soft round edge and a bluish shadow, never a white stain ("spilt milk").
- **No sound of a crowd either:** no murmur, cheer or applause.
- **Poses differ;** not everybody with hands on the hips.
- **What the user liked most:** the split screen (plane above, unaware guards below), the false moustache that falls off, the paper plane, the plan that comes to life. Look for ideas of this kind: one idea, shown once, understood without text.
- **The user's messages arrive during the work:** write them into `PLAN.md` at once and go on from where you were. "My last decision" replaces everything before it, permissions too.
- **After the final run `kit/cards/tools/light_steps.py`:** a light can be missing for a run of frames after a cut inside one browser.

## 17. Rules of the Yamaguchi short (user, 25-26 December 2026): they win where they differ
- **A real and painful event is told with respect:** moved and tense, never funny, no mockery, no exaggerated faces. No wound, blood, body or person in pain; burns are shown by clean white bandages, dry grey soot and worn clothes only. The cloud of the blast is seen from far away only.
- **People of a real nation are drawn naturally,** never as a caricature. Things of the time only (modern things only where the story is modern); no flag, military sign, company name or readable sign.
- **A white light is one soft swell:** it grows, fills the whole picture, goes away softly; it never flickers, and no cut comes before the picture is all white (`shorts/yamaguchi/lib/whitelight.ts`).
- **Smoke of a fire starts wide on the ground and spreads upwards;** never a tornado, never flying rocks. Rubble is small and mixed (tiles, plaster, laths, dust), never big square stones.
- **Arms:** never inside the body, hands never on each other, all hands seen, while moving too: `arms_qc.mjs` before anything is drawn. **Seated legs** come down in front of the seat, soles on the floor, a shadow under each foot.
- **No hole at the edge of the floor:** look at every place with the camera moved left and right.
- **A baby's head is about half its mother's;** the swaddled body is seen and lies in both her arms.
- **Tests of hard moves are sent as silent videos,** not as pictures.
- **Speed of the camera is measured** (`lens_qc.mjs`): under 0.004 frame heights a second it looks frozen, over 0.6 it is too fast.
- Code to copy: `docs/ARACLAR.md`, section 10. All faults: `docs/DERSLER.md`, section 19.

## 18. Rules of the Hodges short (user, 26 December 2026)
- **Work economically:** no needless pictures or long texts, tests at low resolution, draw only what changed. Quality and final settings are never lowered. Approval messages are short.
- **Character style = the Yamaguchi video** (the realistic cast was rejected): big head, large round eyes, small nose, short body, thick dark outline, plain soft face, detailed clothes, round hands without fingers. Skill `.claude/skills/karakter-tarzi/`. New people in every video; nobody may be mixed up: head shape, eyes, brows, nose and height all differ.
- **Show two people beside an older video before drawing a whole cast.**

## 19. Rules of the Morgan short (user, 26 December 2026)
- **At a moment of feeling (joy, shock, the joke) the camera is close to the hero and the face is big.** A group is shown briefly, then a cut to the face alone. The user had to ask for this twice.
- **While the camera moves nothing covers a face:** measured in the whole path, not only in the first, middle and last frame.
- One control picture for each step; no other pictures.
- Flat paper people in a 3D world, code and tools: `docs/ARACLAR.md`, section 13. All faults: `docs/DERSLER.md`, section 21.

## 20. Rules of the Lustig short (user, 27 December 2026): they win where they differ
- **Music lies 20 dB under the narrator while he speaks,** rises softly by about 4 dB between his sentences, never vanishes and never stands out: `mix_under` in `shorts/lustig/music.py`. This replaces "half the level, no ducking" of section 1. The voice gets no filter and keeps its speed and tone; -14 LUFS in all.
- **No shadow or coloured veil over a face or a person,** not even for mystery: the room is dim, the person keeps their own colours, the serious face does the rest.
- **Scenes in the same room never share the same angle,** and an empty table never fills the picture. The edge of the table cuts a body behind it in a straight line.
- **A film that loops:** the last frame is the first frame itself, no caption in the first two frames, music without an ending. The last sentence leads into the first one.
- **The most shocking thing comes first,** and something new happens every 5 seconds.
- **The thing the story is about is the biggest thing in the picture** (envelope, money), then the faces one by one.
- **Everything fits its year** (no paper cups in 1925); names of newspapers and firms are invented.
- **Cheapest order:** characters, one frame per scene, low resolution draft, sound approval, 4K last and only once. Warnings of the tools are read at the draft, not at the final.
- Settings in numbers, all faults and the files to copy: `docs/DERSLER.md`, section 22.

## 21. The series "The smartest man in the world" (user, 29 December 2026)
- **The hero is the same in every episode:** `GENIUS` in `shorts/backrooms/cast.ts`, approved and frozen (short, flat, wavy blond hair). This wins over "new characters in every video"; everybody else is new.
- Code, faults and settings: `docs/DERSLER.md`, section 23.

## 22. Rules of the Juliane short (user, 1-2 January 2027)
- **Before every new video read `docs/DERSLER.md`** from start to end; the newest lessons are in section 24.
- **Her cast is never used again** and `shorts/juliane/` is frozen: copy a part into the new short, change it there. (Only `GENIUS` of the series in section 21 comes back.)
- **The feeling is read from the first frame, and a frightened face stays sweet:** eyes a little wider, inner ends of the brows up, a small soft mouth; no teeth, no hard mouth. A resting face has closed lips.
- **Where somebody is going must be clear at the first look.** Going into a plane or house: the camera stands inside and looks at the open door, they walk towards it. Faces from the front, heads do not turn, only the eyes wander.
- **Clothes fit the climate;** a hat brim is never wider than the shoulders; a bandana wraps the head without a gap; dirt is a soft smear, never round spots. Look at every person from the front, the side and behind.
- **"Only change this" means only this:** draw the approved frame again at the same scale and prove a difference of 0. New options in shared files are off by default. If the same shot comes back twice, move the camera instead of repairing the drawing.
- **When the user says stop, note or ask first:** stop. No render, no joining, no merge before the "evet".
- **Small previews hide faults.** Before a film is shown look at every shot at full size: hands, hair over hands, eyelids, hat and hands at the edges, feet, corners (things of another shot), captions on hands.
- **A person who is hidden takes the things in their hands along.** In a close view of a thing a person is whole or not there at all.
- **Films without music:** beds of effects 17-31 dB under the voice, single sounds 12-23 dB, only the strike and the break 6-7 dB (`shorts/juliane/sound.py`).
- **A number or a death is told with light:** 92 lanterns, 91 go out one by one, one stays.
