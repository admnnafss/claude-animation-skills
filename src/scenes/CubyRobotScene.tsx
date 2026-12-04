import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { SceneWrapper } from "../components/SceneWrapper";
import type { CubyRobotProps } from "../lib/types";

export const CubyRobotScene: React.FC<CubyRobotProps> = ({
  speechText,
  subLabel,
  captionText,
  accentColor,
  watermark,
  audioSrc,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const enter = spring({ fps, frame, config: { mass: 0.9, stiffness: 140, damping: 12 } });
  const hover = Math.sin(t * 3.4) * 18;
  const excited = t > 2.2;
  const chars = Math.floor(
    interpolate(frame, [18, 66], [0, speechText.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(180deg, #E0F2FE 0%, #BAE6FD 62%, #7DD3FC 100%)",
        fontFamily: "Inter, system-ui, sans-serif",
        alignItems: "center",
      }}
    >
      <SceneWrapper watermark={watermark} audioSrc={audioSrc}>
        <div
          style={{
            position: "absolute",
            top: 310,
            width: 780,
            padding: "36px 44px",
            borderRadius: 36,
            background: "rgba(255,255,255,0.94)",
            border: `4px solid ${accentColor}`,
            boxShadow: "0 20px 50px rgba(15,23,42,0.12)",
            display: "flex",
            alignItems: "center",
            gap: 32,
            transform: `scale(${spring({ fps, frame: Math.max(0, frame - 8), config: { damping: 12 } })})`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8, height: 64 }}>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                style={{
                  width: 10,
                  height: 18 + Math.abs(Math.sin(t * 9 + i * 1.1)) * 38,
                  borderRadius: 6,
                  background: accentColor,
                }}
              />
            ))}
          </div>
          <div>
            <div style={{ fontSize: 44, fontWeight: 800, color: "#0F172A" }}>
              {speechText.slice(0, chars)}
            </div>
            <div style={{ fontSize: 25, fontWeight: 600, color: "#64748B", marginTop: 6 }}>
              {subLabel}
            </div>
          </div>
        </div>

        {/* Cuby Android Cube Mascot */}
        <div
          style={{
            position: "absolute",
            top: interpolate(enter, [0, 1], [1500, 860]) + hover,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", gap: 150, marginBottom: -14 }}>
            {[-1, 1].map((side) => (
              <div
                key={side}
                style={{
                  width: 18,
                  height: 76,
                  borderRadius: 9,
                  background: accentColor,
                  transform: `rotate(${side * 16 + Math.sin(t * 5.2) * 8}deg)`,
                  transformOrigin: "bottom center",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 99,
                    background: accentColor,
                    position: "absolute",
                    top: -16,
                    left: -8,
                  }}
                />
              </div>
            ))}
          </div>

          <div
            style={{
              width: 372,
              height: 336,
              borderRadius: 86,
              background: "linear-gradient(135deg, #FFFFFF 0%, #F1F5F9 55%, #CBD5E1 100%)",
              border: "5px solid rgba(255,255,255,0.92)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 24px 54px rgba(15,23,42,0.16)",
            }}
          >
            <div
              style={{
                width: 292,
                height: 210,
                borderRadius: 54,
                background: "linear-gradient(180deg, #111827 0%, #030712 100%)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 28,
              }}
            >
              <div style={{ display: "flex", gap: 76 }}>
                {[0, 1].map((eye) => (
                  <div
                    key={eye}
                    style={{
                      width: 44,
                      height: excited ? 22 : 52,
                      borderRadius: excited ? "44px 44px 0 0" : 22,
                      background: excited ? "transparent" : "#38BDF8",
                      borderTop: excited ? `12px solid ${accentColor}` : "none",
                      boxShadow: excited ? "none" : "0 0 20px #38BDF8",
                    }}
                  />
                ))}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, height: 34 }}>
                {[0, 1, 2, 3, 4, 5, 6].map((b) => (
                  <div
                    key={b}
                    style={{
                      width: 9,
                      height: 8 + Math.abs(Math.sin(t * 11 + b * 0.9)) * 24,
                      borderRadius: 5,
                      background: excited ? accentColor : "#38BDF8",
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            bottom: 240,
            padding: "24px 56px",
            borderRadius: 999,
            background: "rgba(15, 23, 42, 0.88)",
            color: "#FFFFFF",
            fontSize: 36,
            fontWeight: 700,
          }}
        >
          {captionText}
        </div>
      </SceneWrapper>
    </AbsoluteFill>
  );
};
