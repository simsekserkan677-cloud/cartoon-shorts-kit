# PLAN · "The Man Who Sold the Bridge" (George C. Parker, Brooklyn Bridge)

Read this first at every step. The rules are in `/CLAUDE.md` (sections 11, 12 and 14 win).

## Brief (user, 23 Dec 2026)
- One vertical short, exactly as long as the user's voice file (67.55 s = 2027 frames at 30 fps). One narrator; the voice is never cut, sped up or committed. Nobody on screen talks or moves the mouth as if reading.
- Same style as the Violet short: 3D world, flat card characters, captions word by word (`script.txt`, exactly as spoken).
- Better pictures than Violet; render time does not matter. **All characters are new; only the drawing style stays.**
- Place: the Brooklyn Bridge must be recognised (stone towers, pointed arches, steel cables, river and ships below). New York in the 1900s, no modern building.
- Sound: stamp "thud", laughter, horse, police whistle, creaking door, coins; an original light, quick score, tense in the prison; nothing covers the narrator.

## Gates (wait for approval at each)
1. Characters: all side by side, then each from the front, from the side, expressions and hands close up. **← now**
2. Bridge, harbour, office, prison.
3. Tests of the hard moves (2-3 s, low resolution): laughing fit, handing over the money, the horse rearing, the policemen sliding, putting on the coat, the escape.
4. Start, middle and end frame of every scene.
5. Preview with sound.
6. Final (2160×3840 → 1080×1920, CRF 14), then commit, push, merge into main.

## Cast (all new)
| # | Name in code | Look |
|---|---|---|
| 1 | `PARKER` | thin and tall, pointed chin, one brow always up, thin curled black moustache; bowler, burgundy bow tie, navy pinstripe suit, gold watch chain, cane. Sly but likeable |
| 2 | `BUYER` (the main buyer) | short and tubby, red cheeks, bushy red beard, big blue eyes; tweed cap, patched brown jacket, green scarf, suitcase tied with rope. Naive and hopeful |
| 3 | `LANKY` (young buyer) | thin as a pole, huge round glasses, messy blond hair, short trousers, braces |
| 4 | `DAME` (rich woman) | large, chestnut bun, giant purple hat with feathers, fur collar, pearls, small dog |
| 5 | `WORKER` | broad shoulders, bald, white bushy moustache, dark complexion, checked shirt, leather apron |
| 6 | `COP_TALL` | very thin, long face, drooping grey moustache, sleepy eyes, tall helmet |
| 7 | `COP_SHORT` | like a barrel, double chin, black brows, plain skin (no red), whistle |
| 8 | `SHERIFF` | a giant, grey side whiskers, square jaw, thick beige overcoat, wide-brimmed hat, star badge (`SHERIFF_BARE` = without hat and coat) |
| 9 | `GUARD` | young, freckles, jug ears, hat too big, wrongly buttoned tunic, bunch of keys |
| + | crowd | at least 8 different people, no copies |
| + | `PARKER_COAT` | Parker in the sheriff's hat and coat, much too big (scene 11) |

## Scenes
1. "This man sold the Brooklyn Bridge again and again. And it was never his." First frame: Parker before the bridge with a big SOLD! sign. Fast cuts: the young man, the rich woman, the worker, each with a SOLD! stamp ("thud"). Parker winks.
2. "New York, the early 1900s. …" A steamer docks, a crowd with suitcases walks off. Parker steps out from behind a pole and straightens his bow tie.
3. "See that bridge? …" He points at the bridge, the camera rises to it; coins glitter in the buyer's eyes.
4. "The man laughs. Nobody sells a bridge!" The buyer holds his belly, then the whole harbour laughs at Parker: the worker slaps his knee, the rich woman laughs behind her fan, the dog barks, even the gull laughs. Parker stays calm, with a sly smile.
5. "So Parker takes him to his office. …" A stamp on every word. On "fake" the seal's ink runs, the diploma falls, Parker hides it with his foot.
6. "The man stops laughing... and hands over his life savings." Short silence, push in to the face; the buyer holds out the purse, Parker snatches it.
7. "The next morning, he builds a toll booth …" The last nail, the TOLL sign opens. The horse rears, carts stop, chickens scatter, policemen slide in. The funniest and fullest scene.
8. "What are you doing?! …" The whistle blows the buyer's hat off; he proudly shows the deed; the policemen look at each other.
9. "But Parker is long gone. …" The camera flies back to the other end of the bridge: Parker shakes hands with the next buyer.
10. "Finally, they lock him up. …" The iron door slams. The sheriff comes in through the snowy door and hangs up hat and coat; Parker's eyes slide to the coat.
11. "Parker puts them on... …" He walks out in the huge coat. The guard suddenly raises his hand; Parker freezes and sweats; the guard smiles and salutes. Parker runs off through the snow.
12. "In the end, he gets life in prison. …" In his cell he waves his arms like a storyteller; the guards roll on the floor laughing.
13. "If you believe that... I have a bridge to sell you." Parker pushes the SOLD! sign out between the bars and winks.

## Light
Harbour: morning sun. Office: warm lamp. Bridge: golden hour. Prison: cold blue. Soft shadows, contact shadows, a thin light on the edge of the characters.

## Rig of this short (`lib/`)
- `rig.ts`: every member has its own leg, torso and arm length. **Arms and legs have a constant length (two-bone IK)** from the cloth shoulder and the hip: they can never tear, stretch or shrink; a target out of reach is clamped.
- `face.ts`: the face, hair, ears, beard and hat details really turn with the head (`mx`: a point on the round head), up to a three-quarter profile.
- Soft shadow of the arms and hands on the clothes: `paint.ts` (`uCap`).

## State
**Step 1 (characters): designs APPROVED by the user, 23 December 2026.** Change only what is named here, nothing else:
1. Short policeman (**newest note of the user, 23 December, wins**): no red cheeks at all; the whole face, nose and ears plain skin colour, from every angle, in every expression. Whistling or shouting he turns only faintly pink: it comes and goes softly (`flushAt` in `face.ts` → `over.flush`). Everything else of him stays.
2. Buyer from the side: the dark square piece with a thin yellow line under his hand goes; the coat's edge runs clean.
3. Rich lady: the bun sits behind the head and joins the hair at every angle (three-quarter and side too).
4. Sheriff from the side: no broken short yellow line on the back of the coat (or a proper back belt).
5. Parker in the sheriff's coat: his own burgundy bow tie shows. The coat is far too big: low shoulders, hem to the ankles, long wide sleeve ends, the hat down to his brows. Hands still seen, eyes never covered.
6. Butcher: no black hooks beside the collar; the white waist line stays on the apron, not on the sleeves.
Then scan everybody (crowd too) from the front, three-quarter and side: no square piece sticking out, no broken line, no missing outline. Show "before / after" close up.
**Step 2 (places):** bridge, harbour, office, prison; each in a vertical 1080x1920 frame with a character, wide and close. Wait for approval.

## Step 2: places (23 December 2026)
Built in `places/bridge.ts, harbour.ts, office.ts, prison.ts`; comps Bridge (3 frames), Harbour, Office, Prison (2 each), 1080x1920; stills in `out/parker/places/`.
- **Office and prison: APPROVED by the user.** Frozen, except what the user names.
- User: walls and floor inside the cell look like stone, never like snow. **In every cell scene Parker stands BEHIND the bars.** His face stays clear in a framed opening of the bars (`HATCH`), his round hands hold two bars.
- User: nothing floats in the harbour (upper crate and lantern sit on the crate below; bollards on the granite edge). Puddles, cut hands, hand truck and price board corrected.
- User: always write to them in Turkish.
- **Bridge and harbour: APPROVED too (23 December).** All four places are frozen. One correction named by the user: the black iron bollard on the right of the harbour close-up stands on the quay stones (moved from the granite edge to the cobbles; the wide frame is unchanged).
- Known, not touched because the user said "change nothing else": in the wide prison frame the door frame covers the first letter of PRISON on the notice; bright specks under the lintel of the yard door and at the ceiling beams.
- QC `FACE_OVERLAP Newsboy` in Harbour 0: looked at close up, the face is whole and free (false alarm).
- Render at most two places at a time: four ran out of memory and gave blank pictures.

## NIGHT ORDER of the user (23 December 2026, newest): do not wait for approval tonight
1. Finish the tests of the hard moves; look at them yourself with 6 frames per second; correct the faults.
2. Step 4: start, middle and end frame of every scene; find and correct the faults.
3. Step 5: low-resolution preview with sound.
- Do NOT change the approved characters and places. **Do NOT make the final render: wait for the user's approval in the morning.**
- Commit + push after every step. At the end leave a short summary in Turkish, the scene frames and the preview video.

## Step 3: tests of the hard moves (2-3 s each, low resolution, in their own place; all in one video)
Takes in `takes/*.ts` play inside the frozen places (`harbourPlace(take)` …). Nothing torn, no teleporting, trembling, sliding foot or floating thing.
laugh (harbour) · purse (office; always in a hand) · horse (bridge road) · cops (bridge road) · coat (prison) · flee (prison yard).
`lib/move.ts` = curves, planted feet, hands fixed to a body or thing; `tools/motion_qc.mjs <take>` measures slips, reach, jumps, trembling without drawing.

Corrections the user named (newest, they win):
- **The horse is brown from every side** (its face and chest were black from the front: triangles were inside out in `lib/horse.ts`), seen from the side.
- **Only one hat on Parker's head, ever:** he takes off his own bowler and hangs it on the hook first, then he puts on the sheriff's hat. A hat on a hook never falls behind his head.
Own corrections: the skirts of the long coat fly up while he runs (`over.gather`), so knees and shoes are seen; the laugh is bigger; nobody is cut by the frame edge any more (buyer in the office, both policemen).

## Steps 4 and 5: the film
- `film/*.ts` = all shots (frames of the whole film), one file per place; `lib/play.ts` = short acts (act, walk, laughing, hold, glide, knock); `Main.tsx` = the cut; comps `Parker` and `B-<place>` (first, middle, last frame of every shot, one after the other).
- `tools/film_qc.mjs` measures every shot without drawing it (reach, edges, caption over face or hand, one face over another).
- `tools/music.py` = original ragtime score, effects, mix (music -6 dB against the voice, -14 LUFS). Nothing audio or video goes into git.
- Changed against the scene list, tell the user: the diploma does not fall to the floor, it slips and hangs crooked; the camera does not fly along the bridge in scene 9, it cuts to Parker; no chickens; the cell gate does not swing, the guard locks it and it shakes.

### Preview (night of 23 December 2026)
- Parts by place with `SHORT=parker DRAFT=1 node shorts/violet/tools/clip.mjs <dir> Parker 0.5 <from> <to> 60 1`, joined by `tools/preview.sh <mix.wav> <out.mp4> <dirs…>`. Every part was looked at with 6 frames per second.
- **Three lanes are the limit.** A fourth process used up the memory: one harbour part got white frames, then black clothes and houses to its end (lost WebGL context). Check every part for white frames and for a sudden jump of the dark area; draw such a part again.
- Faults found in motion and corrected: buyer's suitcase and Parker's hand cut (15.7-17 s), lamp post over Parker's eye (10.8 s), hands on the bow tie touching (13 s), girl walking through a coil of rope (11-13 s), cap and hand at the edge (21.8-23 s), horse's nose at the edge (39 s), sheriff's hat cut while hung up (53 s), hard polygon in the shadow on the uneven snow (the soft shadow is now draped over it).
- **No final render before the user's approval.** For the final keep two lanes for the harbour and the bridge.

### Final (24 December 2026): drawn, checked, delivered
- User: preview approved, nothing in the picture may change; **no human laughter in the sound**, laughing is only expression and movement (`LAUGHS` in `tools/music.py`). All other effects, music and voice unchanged.
- `tools/final.sh` (harbour with 2 lanes, the rest with 3), then `tools/compare.py`, `violet/tools/check_frames.py`, `encode.sh`, `check_mp4.py`. 2027 frames, 1080x1920, 30 fps, 67.57 s, 25.1 Mbit/s, 215 MB; no black, frozen or silent part, voice drift 0 ms, -14.1 LUFS, peak -2.1 dB.
- **Found and corrected:** in frame 1356 (45.2 s) the bridge floor jumped 24 px for one frame, only at 2160x3840. A joint of the long floor strips lay exactly level with the lens (w = 0) and the software renderer lost its precision. The joint moved 2 m back (`lib/bridge.ts`), frames 1344-1365 drawn again.
- **Backlog (is in the approved preview, not touched):** the patch on the buyer's right knee vanishes from 8.67 to 9.0 s while he walks.

### Closed (24 December 2026)
- User: the video is finished, the knee patch stays as it is. **Nothing in this folder is changed any more.**
- **No character makes a sound**, in every later video too. The cast of this short is never used again.
- What was learned: `docs/DERSLER.md`. The code to use again: `kit/cards`, `docs/ARACLAR.md`.
