export type BaseSceneProps = {
  /** Footer watermark label (default: "nafsflow.com") */
  watermark?: string;
  /** Optional audio file path in public/ for future /sync-audio integration */
  audioSrc?: string;
};

export type Blender3DProps = BaseSceneProps & {
  headline: string;
  unitCount: number;
  unitLabel: string;
  gramsPerUnit: number;
  badgeSuffix: string;
  studioTheme: "emerald" | "pastel" | "dark";
};

export type MapRouteProps = BaseSceneProps & {
  originLabel: string;
  destinationLabel: string;
  distanceKm: number;
  durationMinutes: number;
  routeColor: string;
};

export type CubyRobotProps = BaseSceneProps & {
  speechText: string;
  subLabel: string;
  captionText: string;
  accentColor: string;
};

export type RobotHologramProps = BaseSceneProps & {
  statusTitle: string;
  statusSub: string;
  startPct: number;
  endPct: number;
  glowColor: string;
};

export type DosTerminalProps = BaseSceneProps & {
  osHeader: string;
  userLabel: string;
  command: string;
  modules: string[];
  boxText: string;
  finalStatus: string;
};
