// Juliane short (from Hodges) · CAPTIONS: one word at a time, centred, bold white with a thin black edge and a soft shadow, a small pop on each word.
import React from "react";
import { AbsoluteFill, staticFile, useCurrentFrame, continueRender, delayRender } from "remotion";
import { words, FPS, T } from "./timing";

const fontFace = `@font-face { font-family: 'MontserratCap'; src: url(${staticFile("fonts/montserrat.woff2")}) format('woff2'); font-weight: 100 900; }`;
let fontHandle: number | null = null;
if (typeof document !== "undefined" && fontHandle === null) {
  fontHandle = delayRender("caption font");
  const ff = new FontFace("MontserratCap", `url(${staticFile("fonts/montserrat.woff2")})`, { weight: "100 900" });
  ff.load().then((f) => { document.fonts.add(f); continueRender(fontHandle!); }).catch(() => continueRender(fontHandle!));
}
/** the word on screen at frame f: from its first frame until the next word starts (or 8 f after it ends, in a pause) */
export const wordAt = (f: number) => {
  for (let i = words.length - 1; i >= 0; i--) {
    const a = Math.max(2, Math.round(words[i].a * FPS)); /* frames 0-1 without a caption: they are the picture on the wall of the cell */
    if (f >= a) { const next = i + 1 < words.length ? Math.round(words[i + 1].a * FPS) : Infinity, end = Math.min(next, Math.round(words[i].b * FPS) + 10); return f < end ? { i, a } : null; }
  }
  return null;
};
export const CAPTION_Y = 0.67;   // centre of the caption, fraction of the height (user, 23 Dec 2026: below the hands)
/** one fixed size for every word (PLAN §11c.3, §11c.9); the longest word of the script still fits in 70 % of the width */
export const CAPTION_PX = 96;
export const Captions: React.FC = () => {
  const f = useCurrentFrame(), w = wordAt(f);
  if (!w) return null;
  // the pop is a small hop, not a size change: every word is the same size on every frame
  const d = f - w.a, s = d <= 0 ? 1.03 : d === 1 ? 1.02 : 1.0, hop = d <= 0 ? -14 : d === 1 ? -6 : d === 2 ? 2 : 0;
  const text = words[w.i].w;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <style>{fontFace}</style>
      <div style={{ position: "absolute", left: 0, right: 0, top: `${(f >= T.c1 && f < T.d1 ? 0.775 : CAPTION_Y) * 100}%` /* scene 3: below the hands of the two in their seats */, transform: `translateY(calc(-50% + ${hop}px)) scale(${s})`, textAlign: "center",
        fontFamily: "MontserratCap, Arial Black, sans-serif", fontWeight: 900, fontSize: CAPTION_PX, maxWidth: "70%", margin: "0 auto", letterSpacing: -1, color: "#FFFFFF",
        WebkitTextStroke: "20px #0A0708", paintOrder: "stroke fill", textShadow: "0 0 26px rgba(0,0,0,0.7), 0 9px 20px rgba(0,0,0,0.65), 0 3px 4px rgba(0,0,0,0.8)", lineHeight: 1 }}>{text}</div>
    </AbsoluteFill>
  );
};
