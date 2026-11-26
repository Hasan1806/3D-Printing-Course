"use client";

import type { MutableRefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

export function CameraController({ progressRef }: { progressRef: MutableRefObject<number> }) {
  const { camera, size } = useThree();

  useFrame(() => {
    const p = progressRef.current;
    const reveal = THREE.MathUtils.smoothstep(p, 0.92, 1);
    const orbit = Math.sin(THREE.MathUtils.smoothstep(p, 0.22, 0.78) * Math.PI) * 0.46;
    const mobileDistance = size.width / size.height < 0.72 ? 1.32 : 1;
    camera.position.set(
      THREE.MathUtils.lerp(7.5 + orbit, 3.65, reveal) * mobileDistance,
      THREE.MathUtils.lerp(4.8, 3.3, reveal) * (mobileDistance > 1 ? 1.08 : 1),
      THREE.MathUtils.lerp(8.2 - orbit, 7.0, reveal) * mobileDistance,
    );
    camera.lookAt(0.25 + reveal * 0.1, THREE.MathUtils.lerp(0.25, 0.04, reveal), 0);
  });

  return null;
}

