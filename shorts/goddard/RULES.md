# Goddard short · rules from the user's notes (each one is measured where it can be)

1. The camera never passes through an object: in every frame the camera stays ≥ 10 cm outside every set mesh's box (except the room shell). Check: `CAM_CLEAR` in the stage log (tools/check_frames.mjs) → PASS/FAIL per frame.
2. In close-ups the whole face (eyes + mouth) stays in frame: a character whose features are on screen must have its full head disc inside the frame. Check: `FACE_IN_FRAME`.
3. Newspaper date: TUESDAY, JANUARY 13, 1920.
4. Captions: thick black outline and a soft dark shadow behind, readable on busy backgrounds.
5. Bodies: full capsule torso (≈ 0.9 D wide, head/torso ratio like the reference), detailed clothes (vest, tie, buttons, belt).
6. Characters only laugh visually; no character voices or sound effects; music at half the narration level.
7. No pirates or ships: only the 13 Goddard scenes.
8. Character style: big round WHITE heads, thick black outline, simple dot/line eyes and short thick brows; laughing = ^^ eyes, huge grin with separate white teeth, blue tears squirting sideways and down the cheeks, head tipped back, torso folded forward.
9. Eyes and mouths never inside the caption band (55-65 % of the height). Check: `FACE_VS_CAPTION`.
10. Shorts safe area: faces, newspaper text and captions never in the bottom 20 % or the right 15 % of the frame (YouTube buttons and title). Check: `SAFE_AREA` (faces and every `keep` point a place declares, e.g. the headline corners); captions are centred and at most 70 % wide.
11. All on-screen text is English: newspapers, signs, chalkboards, labels, the correction. No Turkish anywhere in the frame.
