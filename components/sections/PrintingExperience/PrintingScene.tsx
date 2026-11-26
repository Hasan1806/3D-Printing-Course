"use client";

import { useEffect, type MutableRefObject } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import type { PrintingToolpaths } from "@/lib/printing/generateToolpaths";
import { PrinterModel } from "./PrinterModel";
import { CameraController } from "./CameraController";
import { SceneLighting } from "./SceneLighting";

interface PrintingSceneProps {
  progressRef: MutableRefObject<number>;
  toolpaths: PrintingToolpaths;
  setInvalidate: (invalidate: () => void) => void;
}

function InvalidateBridge({ setInvalidate }: { setInvalidate: (invalidate: () => void) => void }) {
  const invalidate = useThree((state) => state.invalidate);
  useEffect(() => setInvalidate(invalidate), [invalidate, setInvalidate]);
  return null;
}

export default function PrintingScene({ progressRef, toolpaths, setInvalidate }: PrintingSceneProps) {
  return (
    <Canvas
      frameloop="demand"
      dpr={[1, 1.6]}
      shadows
      camera={{ position: [7.5, 4.8, 8.2], fov: 37, near: 0.1, far: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.toneMappingExposure = 1.05;
      }}
      fallback={<div role="img" aria-label="3D printer visualization unavailable" />}
    >
      <InvalidateBridge setInvalidate={setInvalidate} />
      <SceneLighting />
      <PrinterModel progressRef={progressRef} toolpaths={toolpaths} />
      <CameraController progressRef={progressRef} />
      <ContactShadows position={[0.35, -1.94, 0]} opacity={0.45} scale={10} blur={2.6} far={7} frames={1} />
    </Canvas>
  );
}

