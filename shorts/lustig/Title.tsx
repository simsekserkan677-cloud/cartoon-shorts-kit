// Lustig short · the big line of the first 1.5 seconds (and of the drawing on the cell wall): HE SOLD THIS + an arrow down to the tower.
import React from "react";
import { AbsoluteFill } from "remotion";
export const Title: React.FC = () => { const t = (col: string, px: number): React.CSSProperties => ({ fontFamily: "MontserratCap, Arial Black, sans-serif", fontWeight: 900, fontSize: px, lineHeight: 0.98, letterSpacing: -3, color: col, WebkitTextStroke: "26px #0A0708", paintOrder: "stroke fill", textShadow: "0 10px 22px rgba(0,0,0,0.55)" });
  return <AbsoluteFill style={{ pointerEvents: "none" }}><div style={{ position: "absolute", left: 0, right: 0, top: 40, textAlign: "center" }}><div style={t("#FFFFFF", 148)}>HE SOLD</div><div style={t("#FFD23E", 160)}>THIS</div></div></AbsoluteFill>; };
