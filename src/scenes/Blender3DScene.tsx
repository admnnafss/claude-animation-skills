import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { SceneWrapper } from "../components/SceneWrapper";
import type { Blender3DProps } from "../lib/types";

const THEMES: Record<Blender3DProps["studioTheme"], { bg: string; text: string; sub: string; badgeBg: string }> = {
  emerald: {
    bg: "radial-gradient(circle at 48% 42%, #3D8271 0%, #2B6658 55%, #194037 100%)",
    text: "#FFFFFF",
    sub: "rgba(255,255,255,0.90)",
    badgeBg: "rgba(255,255,255,0.16)",
  },
  pastel: {
    bg: "radial-gradient(circle at 48% 42%, #F1F5F9 0%, #E2E8F0 55%, #CBD5E1 100%)",
    text: "#0F172A",
    sub: "rgba(15,23,42,0.82)",
    badgeBg: "rgba(15,23,42,0.08)",
  },
  dark: {
    bg: "radial-gradient(circle at 48% 42%, #242B38 0%, #171C26 55%, #0D1017 100%)",
    text: "#F8FAFC",
    sub: "rgba(248,250,252,0.85)",
    badgeBg: "rgba(255,255,255,0.12)",
  },
};

const IsoCube: React.FC<{ x: number; y: number; size: number; rot: number; opacity: number }> = ({
  x,
  y,
  size,
  rot,
  opacity,
}) => {
  const dx = size * 0.866;
  const dy = size * 0.45;
  const h = size * 0.92;
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rot})`} opacity={opacity}>
      <polygon points={`0,${-dy} ${dx},0 0,${dy} ${-dx},0`} fill="#F8FAF7" />
      <polygon points={`${-dx},0 0,${dy} 0,${dy + h} ${-dx},${h}`} fill="#DCE2DA" />
      <polygon points={`${dx},0 0,${dy} 0,${dy + h} ${dx},${h}`} fill="#BAC3B9" />
      <polyline
        points={`${-dx},0 0,${dy} ${dx},0`}
        fill="none"
        stroke="rgba(255,255,255,0.65)"
        strokeWidth={2.5}
      />
    </g>
  );
};

export const Blender3DScene: React.FC<Blender3DProps> = ({
  headline,
  unitCount,
  unitLabel,
  gramsPerUnit,
  badgeSuffix,
  studioTheme,
  watermark,
  audioSrc,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const theme = THEMES[studioTheme] ?? THEMES.emerald;

  const clampedUnits = Math.max(1, Math.min(8, Math.round(unitCount)));
  const cubeDelays = Array.from({ length: clampedUnits }, (_, i) => 5 + i * 16);
  const landedCount = Math.max(
    1,
    cubeDelays.reduce((acc, d) => (frame >= d + 6 ? acc + 1 : acc), 0)
  );

  return (
    <AbsoluteFill style={{ background: theme.bg, fontFamily: "Inter, system-ui, sans-serif" }}>
      <SceneWrapper watermark={watermark} audioSrc={audioSrc}>
        <div style={{ position: "absolute", top: 320, left: 112 }}>
          <div style={{ fontSize: 44, fontWeight: 600, color: theme.sub }}>{headline}</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 22, marginTop: 8 }}>
            <span style={{ fontSize: 128, fontWeight: 800, color: theme.text, lineHeight: 1 }}>
              {landedCount}
            </span>
            <span style={{ fontSize: 46, fontWeight: 600, color: theme.sub }}>{unitLabel}</span>
          </div>
          <div
            style={{
              marginTop: 22,
              display: "inline-block",
              padding: "12px 26px",
              borderRadius: 999,
              background: theme.badgeBg,
              color: theme.text,
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            {landedCount * gramsPerUnit}g • {badgeSuffix}
          </div>
        </div>

        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <ellipse cx={365} cy={1460} rx={155} ry={30} fill="rgba(8,26,21,0.38)" />
          <ellipse cx={790} cy={1460} rx={105} ry={26} fill="rgba(8,26,21,0.32)" />

          {/* Studio Coffee Glass */}
          <polygon points="190,1115 480,1115 452,1450 218,1450" fill="rgba(255,255,255,0.18)" />
          <polygon points="208,1215 462,1215 442,1438 228,1438" fill="#2A1710" />
          <ellipse cx={335} cy={1215} rx={127} ry={24} fill="#5C3624" />
          <ellipse cx={335} cy={1115} rx={145} ry={26} fill="none" stroke="rgba(255,255,255,0.48)" strokeWidth={3} />

          {/* Dropping Matte Clay Cubes */}
          {cubeDelays.map((delay, i) => {
            const prog = spring({
              fps,
              frame: Math.max(0, frame - delay),
              config: { mass: 0.8, stiffness: 160, damping: 12 },
            });
            const step = clampedUnits > 5 ? 62 : 76;
            const size = clampedUnits > 5 ? 64 : 78;
            const targetY = 1380 - i * step;
            const y = 340 + (targetY - 340) * prog + Math.sin(t * 2.2 + i * 0.4) * 2;
            const rot = (1 - Math.min(1, Math.max(0, (frame - delay) / 18))) * (i % 2 === 0 ? -16 : 14);
            const opacity = frame >= delay ? Math.min(1, (frame - delay) / 5) : 0;
            return <IsoCube key={i} x={765} y={y} size={size} rot={rot} opacity={opacity} />;
          })}

          <circle cx={905} cy={630 + Math.sin(t * 2) * 14} r={22} fill="#FFE66D" />
          <circle cx={175} cy={840 + Math.cos(t * 1.7) * 14} r={16} fill="#FF8A80" />
        </svg>
      </SceneWrapper>
    </AbsoluteFill>
  );
};
