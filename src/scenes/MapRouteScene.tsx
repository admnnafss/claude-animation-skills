import React from "react";
import { AbsoluteFill, interpolate, random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { SceneWrapper } from "../components/SceneWrapper";
import type { MapRouteProps } from "../lib/types";

export const MapRouteScene: React.FC<MapRouteProps> = ({
  originLabel,
  destinationLabel,
  distanceKm,
  durationMinutes,
  routeColor,
  watermark,
  audioSrc,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const routeProgress = interpolate(frame, [10, 115], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const arrived = routeProgress > 0.94;
  const remMin = Math.max(1, Math.round(interpolate(routeProgress, [0, 1], [durationMinutes, 1])));
  const remKm = interpolate(routeProgress, [0, 1], [distanceKm, 0]).toFixed(1);

  const pinScale = spring({
    fps,
    frame: Math.max(0, frame - 92),
    config: { damping: 10, stiffness: 180 },
  });

  const blocks: { gx: number; gy: number; h: number }[] = [];
  for (let gx = -2; gx <= 4; gx++) {
    for (let gy = -1; gy <= 5; gy++) {
      blocks.push({ gx, gy, h: 36 + random(`b-${gx}-${gy}`) * 105 });
    }
  }
  blocks.sort((a, b) => a.gx + a.gy - (b.gx + b.gy));

  const camX = interpolate(routeProgress, [0, 1], [0.2, 1.8]);
  const camY = interpolate(routeProgress, [0, 1], [3.6, 1.4]);
  const iso = (gx: number, gy: number, gz = 0) => ({
    x: 540 + (gx - camX - (gy - camY)) * 84,
    y: 1020 + (gx - camX + (gy - camY)) * 42 - gz,
  });

  const routePts = [
    iso(0, 4, 4),
    iso(0, 2, 4),
    iso(1, 2, 4),
    iso(1, 1, 4),
    iso(2, 1, 4),
    iso(3, 1, 4),
  ];
  const pathD = routePts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
  const totalDash = 1100;
  const dashOffset = totalDash * (1 - routeProgress);
  const startPt = routePts[0];
  const dest = routePts[routePts.length - 1];

  return (
    <AbsoluteFill style={{ background: "#0B111E", fontFamily: "Inter, system-ui, sans-serif" }}>
      <SceneWrapper watermark={watermark} audioSrc={audioSrc}>
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          {blocks.map((b) => {
            const pad = 0.14;
            const p1 = iso(b.gx + 1 - pad, b.gy + pad, 0);
            const p2 = iso(b.gx + 1 - pad, b.gy + 1 - pad, 0);
            const p3 = iso(b.gx + pad, b.gy + 1 - pad, 0);
            const t0 = iso(b.gx + pad, b.gy + pad, b.h);
            const t1 = iso(b.gx + 1 - pad, b.gy + pad, b.h);
            const t2 = iso(b.gx + 1 - pad, b.gy + 1 - pad, b.h);
            const t3 = iso(b.gx + pad, b.gy + 1 - pad, b.h);
            return (
              <g key={`${b.gx}-${b.gy}`}>
                <polygon points={`${t3.x},${t3.y} ${t2.x},${t2.y} ${p2.x},${p2.y} ${p3.x},${p3.y}`} fill="#162033" />
                <polygon points={`${t1.x},${t1.y} ${t2.x},${t2.y} ${p2.x},${p2.y} ${p1.x},${p1.y}`} fill="#1E2B42" />
                <polygon points={`${t0.x},${t0.y} ${t1.x},${t1.y} ${t2.x},${t2.y} ${t3.x},${t3.y}`} fill="#273754" />
              </g>
            );
          })}

          <path d={pathD} fill="none" stroke={routeColor} strokeOpacity={0.35} strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={totalDash} strokeDashoffset={dashOffset} />
          <path d={pathD} fill="none" stroke={routeColor} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={totalDash} strokeDashoffset={dashOffset} />
          <path d={pathD} fill="none" stroke="#FEF08A" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={totalDash} strokeDashoffset={dashOffset} />

          {/* Origin label */}
          <text x={Math.max(80, startPt.x - 100)} y={startPt.y + 42} fill="rgba(255,255,255,0.85)" fontSize={26} fontWeight={700}>
            {originLabel}
          </text>

          {/* Destination Red Pin */}
          <g transform={`translate(${dest.x}, ${dest.y - 10}) scale(${pinScale})`}>
            <circle cx={0} cy={-44} r={28} fill="#EF4444" />
            <polygon points="-24,-32 24,-32 0,0" fill="#EF4444" />
            <circle cx={0} cy={-44} r={11} fill="#FFFFFF" />
          </g>

          <circle cx={dest.x} cy={dest.y} r={18 + ((t * 45) % 42)} fill="none" stroke={routeColor} strokeOpacity={0.55} strokeWidth={3} />
        </svg>

        {/* Glassmorphic Navigation HUD Card */}
        <div
          style={{
            position: "absolute",
            top: 260,
            left: 86,
            width: 500,
            padding: 24,
            borderRadius: 28,
            background: "rgba(15, 23, 42, 0.86)",
            border: `2.5px solid ${routeColor}`,
            display: "flex",
            alignItems: "center",
            gap: 24,
          }}
        >
          <div
            style={{
              width: 88,
              height: 88,
              borderRadius: 22,
              background: routeColor,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 44,
              fontWeight: 900,
              color: "#0F172A",
            }}
          >
            ▲
          </div>
          <div>
            <div style={{ color: "#FFFFFF", fontSize: 44, fontWeight: 800 }}>
              {arrived ? "Arrived" : `${remMin} mnt`}
            </div>
            <div style={{ color: "#94A3B8", fontSize: 27, fontWeight: 600, marginTop: 4 }}>
              {arrived ? `${destinationLabel} • ${distanceKm.toFixed(1)} km` : `${remKm} km ke ${destinationLabel}`}
            </div>
          </div>
        </div>
      </SceneWrapper>
    </AbsoluteFill>
  );
};
