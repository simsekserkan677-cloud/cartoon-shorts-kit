# PLAN — Goddard YouTube Short (master instructions)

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

## 13. Approval gate and workflow
1. Build scenes 1–3 and render their frames.
   - Show the user contact sheets (via SendUserFile).
2. **Wait for the user's approval** before scenes 4–13.
3. After approval:
   1. Build scenes 4–13.
   2. Add the music bed at half the narration level.
   3. Do the full render.
   4. Mux to H.264 CRF 18 and AAC 192k.
   5. Run flaw_scan and the final review.

## 14. Status (update as work goes on)
- [x] Kit set up (npm install, assets, typecheck, check PASS).
- [x] Voice at 61 s; words_en.json (165 words); timing.ts.
- [x] Scene 1 press room built.
  - Fixes 1–5, safe area and QC are coded; re-render pending verification.
- [ ] Scene 2 office (`places/office.ts`, buildOffice1); scene 4 uses buildOffice2.
- [ ] Scene 3 classroom (`places/classroom.ts`).
- [ ] Show the scene 1–3 sheets to the user and get approval.
- [ ] Scenes 4–13, music, full render, encode, QC.

## 15. Technical notes
- Render needs `--gl=swangle` and `--browser-executable=/opt/pw-browsers/chromium_headless_shell`.
- Download assets with curl, not Node fetch (proxy).
- Assets are Poly Haven CC0 files in `public/ph/`.
