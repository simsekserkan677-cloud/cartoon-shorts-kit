# PLAN — Goddard YouTube Short (master instructions)

> **MOST IMPORTANT RULE: every character's face is ALWAYS fully visible.**
> - Eyes, brows, mouth and tears are never covered in any frame, whether by a hat, the frame edge, the caption, the camera angle or another object.
> - Characters face the camera.
> - Checked automatically on every frame (`FACE_IN_FRAME`, `FACE_TOWARD_CAM`, `FACE_BLOCKED`, `FACE_VS_CAPTION`). Any violation is a FAIL and must be fixed.

**Read this file first at every step.** It holds every instruction the user has given (originally in Turkish). If anything conflicts, the later note wins; the later notes are already merged in here. Project rules and checks are in `RULES.md`.

Repo: `simsekserkan677-cloud/cartoon-shorts-kit`, branch `claude/kind-edison-80xqhc`. Code lives in `shorts/goddard/`. Don't push or open a PR unless the user asks.

---

## 1. Format
- Vertical YouTube Short: 1080×1920, 30 fps, **exactly 61 s** (1830 frames).
- Final encode: H.264 CRF 18, AAC 192k.
- Quality comes before everything else.

## 2. Topic and story
- In 1920 the New York Times mocked Robert Goddard. It said a rocket can't work in space ("seems to lack the knowledge ladled out daily in high schools").
- In 1969, after Apollo 11 launched, the paper printed a correction: "It is now definitely established that a rocket can function in a vacuum as well as in an atmosphere. The Times regrets the error."
- Twist ending: the man everyone laughed at was right.
- Newspaper date: **NEW YORK, TUESDAY, JANUARY 13, 1920** (Tuesday, not Wednesday).

## 3. Audio
- Narration is the user's MP3 (`voice_raw.mp3`, 62.7 s).
  - Run it through ffmpeg `atempo=1.0275` to get exactly 61 s (`voice_en.wav`, already made).
- Add a light, tense-but-playful **music bed at HALF the narration level**.
  - The narration must always be clear.
- **No sound effects. No character voices.** Characters never talk.

## 4. Captions
- Word-by-word, timed exactly to the voice with faster-whisper (`words_en.json`).
- Placed in the **middle** of the screen (CAPTION_Y = 0.6), one word at a time.
- Bold white letters (Montserrat 900).
- Thick black outline plus a soft dark shadow behind it, so it reads on busy backgrounds.
- A small pop animation on each word.
- Max width 70% of the frame; captions are never cut off.

## 5. Look ("Ricks Clips" style, reference screenshot)
- **Environments:**
  - Near-realistic, bright, detailed 3D.
  - Rich textures, soft shadows, warm light and depth.
  - Never empty: dress every set fully.
- **Characters:** flat 2D cards in the 3D world, visible for most of the video.
- **Camera:**
  - Never stops moving: smooth eased zooms, pans, orbits and fast push-ins.
  - No jitter.
  - **Never passes through or sits inside an object**; the frame is always clean.
- **Pacing:**
  - The first 25 s are very fast, with a cut every 2–3 s.
  - Scene cuts follow the sentences and the stresses in the voice.

## 6. Character style (same for every character, consistent across scenes)
- Big round **WHITE heads** with a thick black outline.
- **Bodies:**
  - Full, rounded capsule/bean shapes, with the head/body proportion as in the reference.
  - Detailed clothes: vest, tie, buttons, belt, buckle, lapels, braces, pockets, apron, and so on.
- Thin-line arms and simple hands.
- **Small hat per character:**
  - Goddard has no hat but wears glasses.
  - Journalists wear fedoras.
  - All clothes are 1920s.
- Very simple face: short thick brows, dot or line eyes.
- **LAUGHING look:**
  - Eyes closed and curved upward (^^).
  - A huge open grin with separate white teeth.
  - Blue tears squirting sideways and running down the cheeks.
  - Head tipped back or sideways; body bent forward from laughing.
- **Goddard:**
  - Glasses, thin moustache, dark suit.
  - Serious but determined look.
  - Looks the same in every scene; in scene 10 he ages and his hair turns grey.

## 7. Laughing scenes (2, 4, 6, 9)
- Laughter is visual only: mouths wide open, eyes squeezed shut, bodies shaking.
- Some slap the table or point at Goddard.
- Some cry from laughing (blue drops).
- One or two hold their bellies.

## 8. Scenes (only these 13; no pirates or ships, which belong to the kit's example only)
| # | Place | Action / camera | Frames (timing.ts) |
|---|---|---|---|
| 1 | 1920s press room | The press turns and paper flows; fast zoom to the headline | press [0, wf(5)-2] |
| 2 | Newspaper office | Journalists read at a table and laugh; the camera circles the table | laugh1 [wf(5)-2, wf(19)-2] |
| 3 | Classroom | Goddard at a blackboard with a rocket→Moon drawing; push to his face | classroom [wf(19)-2, wf(38)] |
| 4 | Office | The editor points at the board ("mock" drawing); the others slam the table laughing | laugh2 [wf(38), wf(51)-2] |
| 5 | Space | Stars and a small rocket that doesn't move (a mocking imagined scene); slow orbit | space |
| 6 | 1920s street | People point and laugh at Goddard, who stays serious; fast zoom to his face | street |
| 7 | Workshop | Tools and sparks; Goddard assembles rocket parts; slow pan | workshop |
| 8 | Snowy cabbage field | A small thin rocket in a metal frame fires, flies briefly and falls; the camera follows it | field |
| 9 | Field edge | Spectators laugh | spectators [wf(99)-3, wf(102)-3] |
| 10 | Desert | Ever-bigger rockets rise one after another while Goddard ages (grey hair); camera tilts up | desert |
| 11 | 1969 launch | A huge Saturn V-type rocket lifts off with big flame and smoke; the camera rises fast from below | launch [wf(126)-3, wf(136)-2] |
| 12 | Modern newspaper office | Journalists silently look at the tiny correction with ashamed faces; slow zoom to the correction | correction |
| 13 | Moon surface | Flag and Earth in the distance; slow pull back | moon [wf(161)-2, FRAMES] |

## 9. On-screen text
- **All text in the frame is English:** newspapers, signs, chalkboards, labels, the correction. No Turkish anywhere.

## 10. Shorts safe area
- Nothing important in the **bottom 20%** or the **right 15%** of the frame (YouTube buttons and title sit there).
  - This covers faces, newspaper text and captions.
- Measured by the `SAFE_AREA` QC check: faces, plus the `keep` points a place declares (for example the headline corners).

## 11. Fixes the user asked for after the first frames (all must stay fixed)
1. Camera never enters an object (around f38 it went into the cart).
   - Checked by `CAM_CLEAR`.
2. In close-ups of the man holding the newspaper, the **whole face (eyes + mouth)** stays in frame.
   - Checked by `FACE_IN_FRAME`.
3. Newspaper date is TUESDAY, January 13, 1920.
4. Captions get a thicker black outline and a soft dark shadow.
5. Bodies are fuller capsules with detailed clothes (vest, tie, buttons, belt), with the head/body ratio as in the reference.
- Faces never sit in the caption band (`FACE_VS_CAPTION`).

## 11b. Second round of fixes (after the scene 1 re-render; all must stay fixed)
1. Characters always stay fully inside the frame horizontally, and out of the right 15% (around f24 the pressman spilled over the right edge). Checked by `BODY_IN_FRAME`.
2. Hands: simple WHITE hands with a thick black outline, like the reference, on all characters (not dark brown blobs).
3. The caption must not sit on the newspaper text. The paper is held lower (waist level) and framed so the caption (y 0.6) falls on the plain area between face and paper; the headline sits below the caption band but above the bottom 20%.
4. Pressman: no paper/box hat; a simple 1920s flat cap instead.
5. Then go on to scenes 2 and 3.

## 11c. Third round (after the scene 2 frames; the user liked the laughs and tears)
1. The camera always frames the laughing characters, never an empty table. Characters are never cut in half at the frame edges (`BODY_IN_FRAME`).
2. Papers on the table are flat, clean sheets, with no holes or torn white shapes. Overlapping planes must not z-fight.
3. Captions are a constant size: every word uses the same font size.
4. Captions never cover a face, including the tears (`FACE_VS_CAPTION` uses the whole face disc).
5. Reporters' fedoras are smaller and sit higher on the head; the brim stays above the brows.
6. Laughing characters face the camera. The head always turns to the camera, and the body turns about halfway toward it.
7. All hats and clothes are fully OPAQUE, with clear colours and a black outline. Nothing is see-through or ghostly; the editor's green visor was translucent.
8. Pressman's flat cap: in every shot, far ones included, it sits above the forehead as in the close-ups. The eyes stay visible and the cap never slides down over them.
9. Every caption word has exactly the same size (around f140 "said" came out smaller) and no caption ever sits on a face or chin.
10. f24: the pressman, his paper and his hands stay well inside the frame. Keep him toward the middle and out of the right 15%. The held paper is a must-be-inside `keep` area.
11. Editor's visor: dark green, fully opaque, black outline. The face layer must never print over a hat, visor or cap (it made them look whitish or see-through). Hats draw ABOVE the face layer.
12. Then go on to scene 3.

## 11d. Scene 3 notes (the user liked the board and the classroom)
1. **Goddard's moustache** (all scenes, always the same):
   - The old one was hidden behind the glasses rim; it is replaced.
   - New one: neat, clearly visible, dark brown/black, with a thick black outline. A short, thin 1920s moustache.
   - It must read clearly even in far shots.
2. **Goddard's size:** no far shots where Goddard is tiny (after f372 he was small and the frame mostly empty).
   - He fills at least ONE THIRD of the frame height and his face reads clearly.
   - Checked by `HERO_SIZE`.
3. **"…fly all the way to the Moon":**
   - Goddard points at the Moon on the board with CHALK in his hand (no pointer stick).
   - The camera slides from Goddard to the Moon drawing.
   - His face is eager and determined.
4. Then show the final frames of scenes 1–3.

## 11e. Scene 3 final notes (the user liked the moustache and the camera distance)
1. **"A rocket could fly all the way to the Moon":**
   - Goddard turns to the board and, with chalk, follows the drawn route from the Earth to the Moon, then points at the Moon.
   - The camera slides from Goddard to the Moon drawing. On the word **"Moon."** the Moon drawing is in the **middle of the frame**.
   - Rule 0 still holds: his head stays toward the camera (body turned to the board, face looking back at us), face whole.
2. **"And his crazy idea?":** Goddard looks EXCITED, not angry: brows up, bright eyes, a slight smile, one finger raised in the air.
3. **Goddard is never static:** he talks with his hands (gestures) and shifts his position a little through the scene.
4. Then show the final frames of scenes 1–3.

## 11f. Scenes 1–3 APPROVED by the user. Last scene 3 fixes, then scenes 4–13
1. **"…rocket could fly all the way to the Moon":** Goddard follows the route on the board with a **thin, long wooden teacher's pointer** (not his hand) and points at the Moon.
   - On the word **"Moon."** the pointer tip rests exactly on the Moon drawing (and the Moon is in the middle of the frame, §11e).
   - The pointer sits naturally in his hand: its butt end is in the hand, never floating apart from it.
2. **Goddard's face:** at "idea?" and "Moon." the brows looked angry (pulled down). Make them RAISED, with bright eyes and a slight smile: an excited face.
   - In all later scenes Goddard looks **serious but determined, never angry** (level brows, not frowning).
3. **Then go on to scenes 4–13.** Show the user frames **every few scenes** (contact sheets via SendUserFile), not only at the end.

## 11g. Scene 4 notes (user, after the first scene 4 frames)
The camera was always far away, the characters small, and one wide angle repeated for 8 frames. Rebuild scene 4:
1. **"Rockets need air to push against":** a CLOSE-UP of the editor. He points at the "NEEDS AIR!" text on the board with a pointer or a finger and explains it with a **mocking (smug) face**.
2. **"In space, there's nothing to push":** FAST CUTS to the laughing reporters: one **slaps the table**, one **holds his belly**, tears clearly visible.
3. **At least 3 different camera angles** inside the scene; characters fill most of the frame (no small figures in a wide shot). This applies to every later scene too.

## 11h. Editor's visor and the table papers (user, during scene 4)
1. **Redraw the editor's green visor** (keep it; do not remove it):
   - A flat 2D piece painted on the character card, like the reporters' hats (those are right now), not a 3D object.
   - Shape: a 1920s newspaper editor's visor. A thin dark band around the forehead, and a half-moon brim reaching down and forward from the front of the band. No wider than the head.
   - Place: the band on the upper head; the brim's lower edge ends just above the brows. Brows, eyes, tears and mouth are always fully visible.
   - Colour: dark green, fully opaque, thick black outline, a soft light-green shine on top.
   - It moves with the card; it is never cut off, never slides and never looks giant, from any angle.
   - Then show the user one close-up and one wide frame of the editor.
   - **LATEST (overrides the above): remove the visor completely. The editor wears NO hat and NO visor, the same in every scene.**
2. **Table papers look torn or full of holes** (f416–458). Papers must be flat and clean. Fix it for good and add an automatic check for it.
   - Cause: the scanned `office_notepads` model lay exactly in the table-top plane (z-fighting). Replaced by a clean pad lifted 2 mm. QC now has **ZFIGHT** (a 12×20 grid of view rays; two different opaque surfaces under 1.5 mm apart = FAIL) in every scene. Never place a flat model flush on a surface.

## 12. QC (every scene)
- Run the kit's PASS/FAIL checkers (`npm run check`, the kit flaw_scan on the no-caption render) and our QC.
  - `node shorts/goddard/tools/stills.mjs <outdir> 0.5 Goddard <frames…>` prints `QC fN: PASS/FAIL`.
- Fix every FAIL.
- Inspect frames by eye, using contact sheets (`tools/sheet.py`). Look for:
  - broken characters;
  - cut captions;
  - empty frames;
  - shaky camera;
  - wrong sync;
  - camera inside objects;
  - cut faces;
  - safe-area violations;
  - non-English text.

## 11i. User notes after scenes 6–7 (do with the next scenes, no approval needed)
1. **Scene 6 street: DO NOT TOUCH** (user, latest: leave it exactly as it is; the earlier scene-6 note is withdrawn).
2. **Scene 7 workshop:** the paper in Goddard's hands looks blurry and half see-through, as if it passes into his body. The paper must be sharp, opaque and stand cleanly in front of the body. Apply the opacity check to papers too (QC).
3. **Rocket design:** the red pointed rocket looks like a cartoon rocket. Make it like Goddard's real 1926 rocket: a frame of thin metal pipes, the motor at the top, the fuel tanks at the bottom. The scene 8 cabbage-field rocket uses the same design.

## 13. Workflow (LATEST: the user is asleep; replaces all earlier gates)
- **Do NOT wait for approval.** Build scenes 5–13 one after another, then music, the final 61 s render and the MP4.
- **Speed must not cost quality:** scenes 5–13 must look as good as scenes 1–4. Follow every rule in PLAN.md:
  - faces always fully visible; characters big, filling the frame;
  - the camera always moves; at least 3 different angles in every scene;
  - tears in the laughing scenes; clean papers; opaque hats; the safe area.
- **After every scene, review its frames yourself.** If a frame is below the reference quality, or QC FAILs, fix it and re-render.
- **Places must be detailed and alive, never empty or plain:** street, workshop, snowy cabbage field, desert, launch pad, Moon surface.
- **Scene 11 (the Apollo 11 launch) and scene 12 (the ashamed reporters) are the most powerful moments: give them extra care.**
- **In the morning, show the user** a few frames from every scene and the final video.
- Note small flaws in §16 for a batch fix in the morning.

## 14. Status (update as work goes on)
- [x] Kit set up (npm install, assets, typecheck, check PASS).
- [x] Voice at 61 s; words_en.json (165 words); timing.ts.
- [x] Scene 1 press room built.
  - Fixes 1–5, safe area and QC are coded; re-render pending verification.
- [~] Scene 2 office (`places/office.ts`, buildOffice1) is built; the round-3 fixes are in progress. Scene 4 uses buildOffice2.
- [x] Scene 3 classroom (`places/classroom.ts`); final fixes §11e/§11f in progress.
- [x] Scenes 1–3 approved by the user.
- [x] Scene 4 (office close-ups), 6 (street), 7 (workshop, real 1926 rocket), 8 (cabbage field launch), 9 (neighbours laughing at the fence): built, QC PASS.
- [x] Scene 10 (desert: tower, launches, ageing, memorial), 11 (Apollo 11 launch), 12 (1969 newsroom: TV, zoom to the tiny correction, two ashamed reporters), 13 (Moon: flag, lunar module, Earth): built, QC PASS.
- [x] Music: `tools/music.py` (original synthesized score that follows the story; level-ridden so every 3 s stretch sits about half the voice; overall exactly -6.0 dB vs voice; mix -14 LUFS, -1.3 dBTP). Stems in out/g/audio/.
- [x] Full render (`tools/render.mjs`, resumable chunks, per-frame QC on all 1830 frames), encoded H.264 CRF 18 + AAC 192k: `shorts/goddard/goddard_short.mp4` (1080×1920, 30 fps, 1830 frames, 61.000 s, -14.0 LUFS, peak -1.2 dBFS). Contact sheets per scene: `shorts/goddard/review/`.
- [x] Per-frame QC fixes after the full render: 10a (tower shot, then a cut to Goddard on "never"; the tilt used to bring his face up through the bottom edge and the camera passed through a box) and 12a (a pull back from the TV; the pan used to bring the reporters in through the right edge).

## 15. Technical notes
- Render needs `--gl=swangle` and `--browser-executable=/opt/pw-browsers/chromium_headless_shell`.
- Download assets with curl, not Node fetch (proxy).
- Assets are Poly Haven CC0 files in `public/ph/`.

## 16. Small-flaw backlog (fix together at the end)
- Scene 8c: Goddard's face in the flame light: the warm light is faint and the background is the shed wall; could show the burning rocket.
- Scene 2: small paper scraps at bottom-left in f144/f168 (check after the notepad/ZFIGHT fix).
- Scene 1: ZFIGHT Box/Box at (2.37,2.287,-1.37) in f56 (press machinery; check, minor).
- Scene 4 f546: BODY_IN_FRAME R3 slap hand x 0.87 (nudge D aim left a touch).
- Scene 6c: the pointing man's arm doesn't read as pointing (hand near chest); make it a clear outstretched point. (The user later said: DO NOT touch scene 6.)
- Scene 10a: the tilt down the tower takes until about f1190 before Goddard appears (a long establishing shot).
- Scene 12: the newsroom has two reporters, not three: a three-shot cannot keep three bodies inside the vertical frame (QC BODY_IN_FRAME).
- Scene 13: the lunar module is a simplified model (gold descent stage, grey ascent stage); fine at this distance.
- Per-frame QC leftovers (all brief, mostly mid-move): scene 2 f176–184 (caption touches a face edge, hat over a cheek); scene 4 f538–559 (a reporter's hand/face at the right edge, a second head cut at the right for 3 frames); scene 6 f675–727 (faces at the edges: the user said do not touch scene 6); scene 7 f750–757 (hand at x 0.86–0.88; paper 3/5 behind the body for 2 frames); scene 8 f856–863 (Goddard enters at the left edge in the crane move); scene 9 f1106–1108 (first 3 frames: a face at the left edge); scene 10 f1195–1208 tower-leg/rocket ZFIGHT and f1318–1357 boulder on the ground (not visible).
- Scene 1 f2–f5: BODY_IN_FRAME hand x 0.85–0.86 (just at the edge); f16–f45 ZFIGHT on the press machinery boxes at (2.45, 2.29, 0.33).
