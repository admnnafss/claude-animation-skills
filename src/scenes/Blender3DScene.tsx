import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FooterWatermark } from "../components/FooterWatermark";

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

export const Blender3DScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const cubeDelays = [5, 22, 39, 56];
  const landedCount = cubeDelays.reduce((acc, d) => (frame >= d + 6 ? acc + 1 : acc), 1);

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 48% 42%, #3D8271 0%, #2B6658 55%, #194037 100%)",
        fontFamily: "Inter, system-ui, sans-serif",
      }}
    >
      {/* Editorial Typography */}
      <div style={{ position: "absolute", top: 320, left: 112 }}>
        <div style={{ fontSize: 44, fontWeight: 600, color: "rgba(255,255,255,0.88)" }}>
          Secangkir kopi
        </div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 22, marginTop: 8 }}>
          <span style={{ fontSize: 128, fontWeight: 800, color: "#FFFFFF", lineHeight: 1 }}>
            {landedCount}
          </span>
          <span style={{ fontSize: 46, fontWeight: 600, color: "rgba(255,255,255,0.92)" }}>
            sendok gula
          </span>
        </div>
        <div
          style={{
            marginTop: 22,
            display: "inline-block",
            padding: "12px 26px",
            borderRadius: 999,
            background: "rgba(255,255,255,0.16)",
            color: "#E6FFF7",
            fontSize: 26,
            fontWeight: 700,
          }}
        >
          {landedCount * 4}g gula • Clay 3D
        </div>
      </div>

      {/* Isometric Glass + Clay Sugar Cubes */}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {/* Floor shadows */}
        <ellipse cx={365} cy={1460} rx={155} ry={30} fill="rgba(8,26,21,0.42)" />
        <ellipse cx={790} cy={1460} rx={105} ry={26} fill="rgba(8,26,21,0.36)" />

        {/* Coffee Glass */}
        <polygon points="190,1115 480,1115 452,1450 218,1450" fill="rgba(255,255,255,0.16)" />
        <polygon points="208,1215 462,1215 442,1438 228,1438" fill="#2A1710" />
        <ellipse cx={335} cy={1215} rx={127} ry={24} fill="#5C3624" />
        <ellipse cx={335} cy={1115} rx={145} ry={26} fill="none" stroke="rgba(255,255,255,0.48)" strokeWidth={3} />

        {/* 4 Dropping Matte Clay Sugar Cubes */}
        {cubeDelays.map((delay, i) => {
          const prog = spring({
            fps,
            frame: Math.max(0, frame - delay),
            config: { mass: 0.8, stiffness: 160, damping: 12 },
          });
          const targetY = 1380 - i * 76;
          const y = 340 + (targetY - 340) * prog + Math.sin(t * 2.2 + i * 0.4) * 2;
          const rot = (1 - Math.min(1, Math.max(0, (frame - delay) / 18))) * (i % 2 === 0 ? -16 : 14);
          const opacity = frame >= delay ? Math.min(1, (frame - delay) / 5) : 0;
          return <IsoCube key={i} x={765} y={y} size={78} rot={rot} opacity={opacity} />;
        })}

        {/* Floating Clay Accent Spheres */}
        <circle cx={905} cy={630 + Math.sin(t * 2) * 14} r={22} fill="#FFE66D" />
        <circle cx={175} cy={840 + Math.cos(t * 1.7) * 14} r={16} fill="#FF8A80" />
      </svg>

      <FooterWatermark />
    </AbsoluteFill>
  );
};
