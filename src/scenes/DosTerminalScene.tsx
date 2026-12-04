import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { FooterWatermark } from "../components/FooterWatermark";

const LINES = [
  { text: "NAFSFLOW DOS v6.22", color: "#33FFFF", start: 0, dur: 10 },
  { text: "SYSTEM: NAFSFLOW [VERIFIED]", color: "#33FF33", start: 10, dur: 12 },
  { text: "----------------------------------", color: "rgba(51,255,51,0.45)", start: 20, dur: 6 },
  { text: "C:\\> EXEC SKILL_ENGINE.EXE", color: "#FFB000", start: 26, dur: 16 },
  { text: "[OK] /blender-3d     READY", color: "#33FF33", start: 42, dur: 6 },
  { text: "[OK] /map-route      READY", color: "#33FF33", start: 48, dur: 6 },
  { text: "[OK] /cuby-robot     READY", color: "#33FF33", start: 54, dur: 6 },
  { text: "[OK] /robot-hologram READY", color: "#33FF33", start: 60, dur: 6 },
  { text: "[OK] /dos-terminal   READY", color: "#33FF33", start: 66, dur: 6 },
  { text: "+--------------------------------+", color: "#33FFFF", start: 74, dur: 5 },
  { text: "|  5 CUSTOM SKILLS LOADED: 100%  |", color: "#33FFFF", start: 79, dur: 10 },
  { text: "+--------------------------------+", color: "#33FFFF", start: 88, dur: 5 },
];

export const DosTerminalScene: React.FC = () => {
  const frame = useCurrentFrame();
  const barPct = interpolate(frame, [72, 108], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const filled = Math.round(barPct * 20);
  const progressLine = `[${"\u2588".repeat(filled)}${"\u2591".repeat(20 - filled)}] ${Math.round(barPct * 100)}%`;

  const finalText = "STATUS: READY TO RENDER.";
  const finalChars = Math.floor(
    interpolate(frame, [106, 126], [0, finalText.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const cursorVisible = Math.floor(frame / 9) % 2 === 0;

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 50% 46%, rgba(22,85,32,0.24) 0%, #060906 72%)",
        backgroundColor: "#060906",
        fontFamily: "'JetBrains Mono', 'Courier New', monospace",
        padding: "110px 36px 140px",
      }}
    >
      {/* CRT Bezel Frame */}
      <div
        style={{
          flex: 1,
          borderRadius: 32,
          border: "3px solid rgba(51, 255, 51, 0.28)",
          padding: "58px 44px",
          display: "flex",
          flexDirection: "column",
          gap: 14,
          fontSize: 31,
          fontWeight: 600,
          lineHeight: 1.4,
        }}
      >
        {LINES.map((ln, idx) => {
          if (frame < ln.start) return null;
          const count = Math.max(
            1,
            Math.floor(
              interpolate(frame, [ln.start, ln.start + ln.dur], [0, ln.text.length], {
                extrapolateRight: "clamp",
              })
            )
          );
          return (
            <div key={idx} style={{ color: ln.color, textShadow: `0 0 10px ${ln.color}` }}>
              {ln.text.slice(0, count)}
            </div>
          );
        })}

        {frame >= 72 && (
          <div style={{ color: "#33FF33", marginTop: 18, textShadow: "0 0 12px #33FF33" }}>
            {progressLine}
          </div>
        )}

        {frame >= 106 && (
          <div style={{ color: "#FFB000", marginTop: 28, fontSize: 35, fontWeight: 700, textShadow: "0 0 12px #FFB000" }}>
            {finalText.slice(0, finalChars)}
            {cursorVisible && (
              <span style={{ display: "inline-block", width: 20, height: 32, background: "#33FF33", marginLeft: 8, verticalAlign: "middle" }} />
            )}
          </div>
        )}
      </div>

      {/* Subtle CRT Scanlines */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "repeating-linear-gradient(to bottom, rgba(0,0,0,0.25) 0px, rgba(0,0,0,0.25) 2px, transparent 2px, transparent 6px)",
          pointerEvents: "none",
        }}
      />

      <FooterWatermark />
    </AbsoluteFill>
  );
};
