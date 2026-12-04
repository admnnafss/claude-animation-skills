import React from "react";
import { Audio, staticFile } from "remotion";
import { FooterWatermark } from "./FooterWatermark";

interface SceneWrapperProps {
  watermark?: string;
  audioSrc?: string;
  children: React.ReactNode;
}

/**
 * Shared wrapper for every skill scene.
 * Automatically mounts optional audioSrc (for future /sync-audio skill)
 * and renders the consistent brand watermark.
 */
export const SceneWrapper: React.FC<SceneWrapperProps> = ({
  watermark = "nafsflow.com",
  audioSrc,
  children,
}) => {
  return (
    <>
      {children}
      {audioSrc ? <Audio src={staticFile(audioSrc)} /> : null}
      {watermark ? <FooterWatermark label={watermark} /> : null}
    </>
  );
};
