import React from "react";
import { Composition } from "remotion";
import { Blender3DScene } from "./scenes/Blender3DScene";
import { MapRouteScene } from "./scenes/MapRouteScene";
import { CubyRobotScene } from "./scenes/CubyRobotScene";
import { RobotHologramScene } from "./scenes/RobotHologramScene";
import { DosTerminalScene } from "./scenes/DosTerminalScene";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Blender3DScene"
        component={Blender3DScene}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="MapRouteScene"
        component={MapRouteScene}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CubyRobotScene"
        component={CubyRobotScene}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RobotHologramScene"
        component={RobotHologramScene}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="DosTerminalScene"
        component={DosTerminalScene}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
