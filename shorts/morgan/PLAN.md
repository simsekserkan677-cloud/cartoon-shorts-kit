# Morgan short · PLAN

## User's order (26 December 2026, word for word where it matters)
- Voice: Liam, 47.73 s (`d4ac1607…mp3`, not in git). Reference picture: flat card man in front of a pressure chamber.
- Quality very high. What is approved is never broken later; a fix changes only that one thing.
- Check start, middle, end of every shot close up; faults with their second, before / after.
- Hands round: no fingers, no lines, never on each other, never cut, things sit in the hand.
- New characters, different from each other and from every older video. Faces only, **no sound from them**.
- No empty moment, first 25 s very striking, camera moves but not fast, detailed scenes, nothing through anything.
- Captions word by word, never over a face. No real photo, logo, song. No blood.
- Final: drawn 2160x3840 → 1080x1920, 30 fps, CRF 14. Show every step and wait for approval.
- **Character style (the picture): flat card characters in a 3D world, big round white head, clear expressions, thin bendable DARK arms and legs, detailed hair and clothes, thick outline.** Original people, no copy (the man of the picture has brown curls and an orange hoodie: not used). Everybody differs: age, height, weight, hair, clothes, colour.
- Music: own, plain, very quiet: tense at the start, excited at the scratch card, cheerful at the end.
- **The last frame joins the first one: the loop must not be noticed.**
- Order: 1 characters · 2 places and things · 3 movement tests · 4 scene frames · 5 preview with sound · 6 final → commit, push, merge into main.

This order wins over CLAUDE.md §18 (Yamaguchi style): the picture is the style of this short.

## Text
See `script.txt`.

## Decisions
- New drawing engine `lib/puppet.ts`: a person is one flat card drawn in 2D at any size, so nothing of a body can go through another part. Clothes and hair have their own texture.
- White heads for everybody; no nose, no ears (like the picture). Arms, legs and hands dark; the hand is one plain dark ball.
- Bill keeps copper hair with the cowlick, stubble and the same eyes in all his clothes; the sister shares his hair colour.

## Surprises (never seen before their word)
heart beats again · eyes open · ring · car · second card's amount.

## User's notes after step 1 (win over everything above)
- "Karakterler çok güzel, onaylıyorum. KARAKTERLERİ BOZMA": faces, clothes, colours, heights, arms, legs, line width are **frozen**. Never draw them again; only these places change:
  - **no shoes on anybody:** a thin dark line foot.
  - **Bill's hair in every outfit = the version with the fringe lying to the side** (not spiky).
  - the wire on Bill's chest in the gown never hangs loose: in the hospital it is **plugged into a device**.
- Show before / after side by side; close ups of the main people: surprised, overjoyed, sad/crying, eyes closed (coma). Then step 2: places and things, wait for approval.

- Second note (win over the above): characters approved, frozen. Only: **Bill in the truck has no shoes**; **Bill in coma lies half reclined in the hospital bed, arms loose on top of the blanket**. Then places and things.
- **Spend little:** no needless tries, no extra pictures; **one control picture per step**.

- Third note: **characters and places approved, frozen.** While the camera moves **nothing may cover a face** (pillow over Bill, till over Mr Papas, car over Lisa). Then the movement tests. Again: no extra tries, no extra pictures.

## State
Steps 1 and 2 approved and frozen. Step 3 (movement tests) shown as one silent film, waiting for approval: `tools/moves.ts` + `tools/clip.mjs`; `clip.mjs … qc` measures every frame without drawing (faces covered or cut, hands cut, hand on a face).

## To mind when the scenes are framed (step 4)
- Bill's left hand touches the frame edge (shop, car); Bruno's camera reaches Bill's arm (TV): more room between them.
- The road picture has a lot of bare asphalt below: the camera comes closer.
- Coma: `inBed` in `places_sheet.ts` = half reclined, arms are 3D tubes lying on the blanket, wires plugged into the monitor. Copy it, do not pose the arms on the card.
- Faces free while the camera moves: the positions of `tools/moves.ts` are measured (Bill in bed 0.885 from the head end; Mr Papas x 0.22, z −1.24, on the step; Lisa x −0.86, Bill x −1.7 left of the car). Run `clip.mjs … qc` for every new shot before drawing it.
- Car scene: the people are small beside the car; add a close shot of the two.
