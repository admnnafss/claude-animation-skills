import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame, useVideoConfig } from "remotion";
import { SceneWrapper } from "../components/SceneWrapper";
import type { RobotHologramProps } from "../lib/types";

export const RobotHologramScene: React.FC<RobotHologramProps> = ({
  statusTitle,
  statusSub,
  startPct,
  endPct,
  glowColor,
  watermark,
  audioSrc,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const boot = interpolate(frame, [0, 18], [0, 1], { extrapolateRight: "clamp" });
  const pct = interpolate(frame, [6, 80], [startPct, endPct], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  }).toFixed(1);

  const glitchOn = random(`g-${Math.floor(frame / 2)}`) > 0.9;
  const gxOff = glitchOn ? (random(`gx-${frame}`) - 0.5) * 16 : 0;

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 50% 48%, #082038 0%, #040D1A 55%, #02050B 100%)",
        fontFamily: "'JetBrains Mono', monospace",
      }}
    >
      <SceneWrapper watermark={watermark} audioSrc={audioSrc}>
        <div
          style={{
            position: "absolute",
            top: 250,
            left: 108,
            right: 108,
            padding: "26px 32px",
            borderRadius: 18,
            background: "rgba(0, 240, 255, 0.08)",
            border: `2.5px solid ${glowColor}`,
            textAlign: "center",
          }}
        >
          <div style={{ color: glowColor, fontSize: 34, fontWeight: 700 }}>
            {statusTitle} • {pct}%
          </div>
          <div style={{ color: "rgba(186,230,253,0.85)", fontSize: 23, marginTop: 10 }}>
            {statusSub}
          </div>
        </div>

        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <defs>
            <linearGradient id="holoCone" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor={glowColor} stopOpacity={0.42} />
              <stop offset="55%" stopColor="#008CFF" stopOpacity={0.14} />
              <stop offset="100%" stopColor={glowColor} stopOpacity={0} />
            </linearGradient>
          </defs>

          <polygon points="430,1535 650,1535 980,270 100,270" fill="url(#holoCone)" opacity={boot} />

          <ellipse cx={540} cy={1535} rx={155} ry={32} fill="none" stroke={glowColor} strokeWidth={5} />
          <ellipse cx={540} cy={1535} rx={95} ry={18} fill={glowColor} fillOpacity={0.35} />

          <g transform={`translate(${540 + gxOff}, 900)`} opacity={boot * (glitchOn ? 0.72 : 0.96)}>
            <g transform={`rotate(${t * 28})`}>
              <circle r={335} fill="none" stroke={glowColor} strokeOpacity={0.42} strokeWidth={3.5} strokeDasharray="60 24 14 24" />
            </g>
            <g transform={`rotate(${-t * 44})`}>
              <circle r={275} fill="none" stroke={glowColor} strokeOpacity={0.68} strokeWidth={5} strokeDasharray="110 45 22 35" />
            </g>
            <g transform={`rotate(${t * 65})`}>
              <circle r={220} fill="none" stroke={glowColor} strokeOpacity={0.45} strokeWidth={3} strokeDasharray="16 12" />
            </g>

            <polygon
              points="0,-165 105,-120 125,-10 88,105 0,148 -88,105 -125,-10 -105,-120"
              fill={glowColor}
              fillOpacity={0.1}
              stroke={glowColor}
              strokeWidth={4}
            />
            <polyline points="0,-165 0,148" stroke={glowColor} strokeOpacity={0.5} strokeWidth={2} />
            <polyline points="-105,-120 0,-45 105,-120" fill="none" stroke={glowColor} strokeOpacity={0.5} strokeWidth={2} />
            <polyline points="-125,-10 0,45 125,-10" fill="none" stroke={glowColor} strokeOpacity={0.5} strokeWidth={2} />

            <polygon points="-82,-22 -22,-10 -32,12 -76,4" fill="#E0FFFF" />
            <polygon points="82,-22 22,-10 32,12 76,4" fill="#E0FFFF" />

            <polyline points="-55,145 -190,215 -225,290" fill="none" stroke={glowColor} strokeOpacity={0.65} strokeWidth={3.5} />
            <polyline points="55,145 190,215 225,290" fill="none" stroke={glowColor} strokeOpacity={0.65} strokeWidth={3.5} />
          </g>
        </svg>
      </SceneWrapper>
    </AbsoluteFill>
  );
};
