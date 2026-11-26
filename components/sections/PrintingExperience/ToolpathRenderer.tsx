"use client";

import { useMemo, useRef, type MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { PrintingToolpaths } from "@/lib/printing/generateToolpaths";
import { calculatePrintState } from "@/lib/printing/calculatePrintState";
import { PRINTING_CONFIG as config } from "./printingConfig";

const ringSize = 12; // Four cross-section vertices, each with three coordinates.
const indicesPerSegment = 24;

function sweepBead({ points, totalSegments }: PrintingToolpaths) {
  const positions = new Float32Array((totalSegments + 1) * ringSize);
  const normals = new Float32Array(positions.length);
  const indices = new Uint32Array(totalSegments * indicesPerSegment);
  const halfWidth = config.beadWidthMm * config.sceneUnitsPerMm / 2;
  const halfHeight = config.layerHeightMm * config.sceneUnitsPerMm / 2;
  for (let v = 0; v <= totalSegments; v++) {
    const prev = Math.max(0, v - 1) * 3;
    const next = Math.min(totalSegments, v + 1) * 3;
    const dx = points[next] - points[prev];
    const dz = points[next + 2] - points[prev + 2];
    const length = Math.hypot(dx, dz) || 1;
    const nx = dz / length;
    const nz = -dx / length;
    for (let corner = 0; corner < 4; corner++) {
      const side = corner < 2 ? 1 : -1;
      const vertical = corner === 1 || corner === 2 ? 1 : -1;
      const i = v * ringSize + corner * 3;
      positions[i] = points[v * 3] + side * halfWidth * nx;
      positions[i + 1] = points[v * 3 + 1] + vertical * halfHeight;
      positions[i + 2] = points[v * 3 + 2] + side * halfWidth * nz;
      normals[i] = side * nx;
      normals[i + 1] = vertical * 0.18;
      normals[i + 2] = side * nz;
      if (v === totalSegments) continue;
      const a = v * 4 + corner;
      const b = v * 4 + (corner + 1) % 4;
      indices.set([a, b, a + 4, b, b + 4, a + 4], v * indicesPerSegment + corner * 6);
    }
  }
  const geometry = new THREE.BufferGeometry();
  const position = new THREE.BufferAttribute(positions.slice(), 3).setUsage(THREE.DynamicDrawUsage);
  geometry.setAttribute("position", position);
  geometry.setAttribute("normal", new THREE.BufferAttribute(normals, 3));
  geometry.setIndex(new THREE.BufferAttribute(indices, 1));
  geometry.computeBoundingSphere();
  geometry.setDrawRange(0, 0);
  return { geometry, positions };
}

export function ToolpathRenderer({ progressRef, toolpaths }: {
  progressRef: MutableRefObject<number>;
  toolpaths: PrintingToolpaths;
}) {
  const { geometry, positions } = useMemo(() => sweepBead(toolpaths), [toolpaths]);
  const mesh = useRef<THREE.Mesh>(null);
  const previousRing = useRef(-1);
  useFrame(() => {
    if (!mesh.current) return;
    const position = mesh.current.geometry.getAttribute("position") as THREE.BufferAttribute;
    const state = calculatePrintState(progressRef.current, toolpaths);
    // Restore the old clipped ring, then clip only the current extrusion tip.
    if (previousRing.current >= 0) {
      const i = previousRing.current;
      position.array.set(positions.subarray(i, i + ringSize), i);
      position.addUpdateRange(i, ringSize);
      position.needsUpdate = true;
      previousRing.current = -1;
    }
    let visible = state.completedSegments;
    if (visible < toolpaths.totalSegments && state.activeSegmentProgress > 0) {
      const i = ++visible * ringSize;
      for (let k = i; k < i + ringSize; k++) {
        position.array[k] = THREE.MathUtils.lerp(positions[k - ringSize], positions[k], state.activeSegmentProgress);
      }
      position.addUpdateRange(i, ringSize);
      position.needsUpdate = true;
      previousRing.current = i;
    }
    geometry.setDrawRange(0, visible * indicesPerSegment);
  });
  return (
    <mesh ref={mesh} geometry={geometry}>
      <meshStandardMaterial color="#D7FF3F" roughness={0.76} metalness={0} />
    </mesh>
  );
}
