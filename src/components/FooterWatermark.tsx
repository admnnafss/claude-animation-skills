import React from "react";

export const FooterWatermark: React.FC<{ label?: string }> = ({
  label = "nafsflow.com",
}) => {
  return (
    <div
      style={{
        position: "absolute",
        bottom: 64,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          padding: "12px 30px",
          borderRadius: 999,
          background: "rgba(15, 23, 42, 0.72)",
          border: "1.5px solid rgba(255, 255, 255, 0.14)",
          color: "rgba(244, 244, 240, 0.92)",
          fontFamily: "Inter, system-ui, sans-serif",
          fontSize: 24,
          fontWeight: 600,
          letterSpacing: "0.02em",
        }}
      >
        {label}
      </div>
    </div>
  );
};
