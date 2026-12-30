# PLAN: series "The smartest man in the world", Backrooms, NEW VERSION (real 3D), about 60 s

The user's order of 30 December 2026: "Eski sahne planını ve eski sesi bırak, baştan yap." It replaces `shorts/backrooms/PLAN.md`; that folder is finished and stays untouched.
Where it differs from CLAUDE.md it wins: no flat cards, no music, one spoken line of the man.

## 1. First only the look (one picture, old / new side by side, wait for approval)
- Man: tousled blond hair, navy suit. Round white head, thin arms and legs. NOT a flat card: a real 3D model with volume.
- Soft shadow, rim light, contact shadow on the floor, thin clean outline, no thick sticker frame. Hair with volume, suit with cloth texture.
- Eyes half closed, calm, a slight grin.
- Creature (3 m, blind, big ears) in the same 3D style.
- Light like in the cinema: warm dark yellow, depth, slight blur of the background.

## 2. Rules
- First / middle / last frame of every shot checked; faults told with their second, shown before / after.
- Round hands without fingers, nothing goes into anything, nothing is cut.
- The man makes no sound, his only line is spoken by Liam. No empty moment, the first 25 s very striking.
- Characters big in the frame, a new camera every 2-3 s, a caption never covers a face.
- No real logo, song or photo. NO MUSIC, sound effects yes.

## 3. Scenes (the seconds of the order; the cuts follow the words of the voice)
| s | Picture |
|---|---|
| 0-5 | The face of the huge creature right next to the man; he calmly sets an alarm clock |
| 5-10 | Night, he naps in a barber chair; the chair turns and sinks into the floor |
| 10-18 | Endless yellow rooms from above, the lamps die one by one; he takes off his shoes, long yellow and navy socks |
| 18-28 | The creature steps out of the dark; he flips a coin; it leaps at the sound and claws the wall |
| 28-34 | He grins, looks at the alarm clock, a light bulb goes on over his head |
| 34-42 | He knocks on the walls; one sounds hollow; he hangs the clock on that wall |
| 42-48 | Countdown; the clock rings, the creature tears the wall open; behind it a wardrobe, beyond it a dark bedroom |
| 48-55 | He climbs out of the wardrobe, the creature after him; he throws his shoe into the wardrobe, it dives after the sound, he shuts the door |
| 55-60 | He leans on the door and grins into the camera; inside the wardrobe the alarm clock starts to ring |

## 4. Voice
`d44a1c8b-….mp3` sent with the order (not in git): word for word the new text, 49.8 s. The order says about 60 s.
Starts of the sentences (Whisper, to be measured on the wave later): monster 0.0 · alarm clock 2.6 · barber chair 4.8 · rooms 8.7 · lights 10.6 · shoes 13.4 · steps out 14.8 · ears 17.0 · coin 19.7 · hide/smiles 23.5 · alarm? 25.8 · "Let's find out" 29.0 · knocks 30.7 · three two one 34.3 · wardrobe 36.7 · flying shoe 39.6 · door closed 43.5 · guess who 44.5 · where next 46.9-49.5.
The ring of the clock inside the wardrobe can follow after the last word.

## Steps
1. Look (`look.ts`) → shown, WAITING FOR APPROVAL
2. After the approval: silent seconds 0-10
3. The rest, preview with sound, then 4K → 1080x1920, 30 fps, CRF 14, commit + main

## Files
`lib/geo.ts` tubes, blobs, cloth patches, thin outline · `lib/accum.ts` one picture = many passes (soft shadow, contact shadow, depth of field) · `man.ts` · `beast.ts` · `rooms.ts` · `look.ts`
Draw: `PASSES=32 node shorts/backrooms2/tools/lab.mjs shorts/backrooms2/look.ts out/b2 1 both`
