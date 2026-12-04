import type {
  Blender3DProps,
  CubyRobotProps,
  DosTerminalProps,
  MapRouteProps,
  RobotHologramProps,
} from "../lib/types";

/**
 * Centralized Data Layer for all 5 Custom Animation Skills.
 * Claude Code only needs to update the relevant object below to generate a new video
 * without rewriting component rendering logic.
 */

export const defaultBlender3DProps: Blender3DProps = {
  headline: "Secangkir kopi",
  unitCount: 4,
  unitLabel: "sendok gula",
  gramsPerUnit: 4,
  badgeSuffix: "Clay 3D",
  studioTheme: "emerald",
  watermark: "nafsflow.com",
};

export const defaultMapRouteProps: MapRouteProps = {
  originLabel: "Stasiun Bandung",
  destinationLabel: "Lembang",
  distanceKm: 14.2,
  durationMinutes: 24,
  routeColor: "#F59E0B",
  watermark: "nafsflow.com",
};

export const defaultCubyRobotProps: CubyRobotProps = {
  speechText: '"Halo Nafsflow!"',
  subLabel: "Voice-to-AI • Cuby Mascot Active",
  captionText: "AI mengubah suara jadi teks",
  accentColor: "#3DDC84",
  watermark: "nafsflow.com",
};

export const defaultRobotHologramProps: RobotHologramProps = {
  statusTitle: "NEURAL AGENT ACTIVE",
  statusSub: "HOLOGRAM CORE // NAFSFLOW AUTONOMOUS MODE",
  startPct: 94.2,
  endPct: 99.8,
  glowColor: "#00F0FF",
  watermark: "nafsflow.com",
};

export const defaultDosTerminalProps: DosTerminalProps = {
  osHeader: "NAFSFLOW DOS v6.22",
  userLabel: "SYSTEM: NAFSFLOW [VERIFIED]",
  command: "C:\\> EXEC SKILL_ENGINE.EXE",
  modules: [
    "[OK] /blender-3d     READY",
    "[OK] /map-route      READY",
    "[OK] /cuby-robot     READY",
    "[OK] /robot-hologram READY",
    "[OK] /dos-terminal   READY",
  ],
  boxText: "|  5 CUSTOM SKILLS LOADED: 100%  |",
  finalStatus: "STATUS: READY TO RENDER.",
  watermark: "nafsflow.com",
};
