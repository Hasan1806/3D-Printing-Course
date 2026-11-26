"use client";

import { useMemo, useRef, type MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { PrintingToolpaths } from "@/lib/printing/generateToolpaths";
import { calculatePrintState } from "@/lib/printing/calculatePrintState";
import { ToolpathRenderer } from "./ToolpathRenderer";

interface PrinterModelProps {
  progressRef: MutableRefObject<number>;
  toolpaths: PrintingToolpaths;
}

const frameMaterial = { color: "#242a27", metalness: 0.78, roughness: 0.29 };
const darkMaterial = { color: "#0c0f0d", metalness: 0.48, roughness: 0.5 };
const steelMaterial = { color: "#8c928f", metalness: 0.9, roughness: 0.2 };

function Beam({ position, scale }: { position: [number, number, number]; scale: [number, number, number] }) {
  return (
    <mesh position={position} scale={scale} castShadow receiveShadow>
      <boxGeometry />
      <meshStandardMaterial {...frameMaterial} />
    </mesh>
  );
}

function Fastener({ position }: { position: [number, number, number] }) {
  return (
    <mesh position={position} rotation={[Math.PI / 2, 0, 0]} castShadow>
      <cylinderGeometry args={[0.055, 0.055, 0.035, 12]} />
      <meshStandardMaterial {...steelMaterial} />
    </mesh>
  );
}

export function PrinterModel({ progressRef, toolpaths }: PrinterModelProps) {
  const gantryRef = useRef<THREE.Group>(null);
  const depthRailRef = useRef<THREE.Group>(null);
  const carriageRef = useRef<THREE.Group>(null);
  const spoolRef = useRef<THREE.Group>(null);
  const depositionRef = useRef<THREE.PointLight>(null);
  const tubeCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(1.88, 4.15, 0),
        new THREE.Vector3(1.25, 4.58, 0.1),
        new THREE.Vector3(0.15, 4.32, -0.05),
        new THREE.Vector3(0, 3.92, 0),
      ]),
    [],
  );

  useFrame(() => {
    const state = calculatePrintState(progressRef.current, toolpaths);
    const { x: nozzleX, y: nozzleY, z: nozzleZ } = state.nozzle;

    // The metal tip ends 0.74 scene units below the carriage origin.
    if (gantryRef.current) gantryRef.current.position.y = nozzleY + 0.74;
    if (depthRailRef.current) depthRailRef.current.position.z = nozzleZ;
    if (carriageRef.current) carriageRef.current.position.x = nozzleX;
    if (spoolRef.current) spoolRef.current.rotation.z = -state.printProgress * Math.PI * 18;
    if (depositionRef.current) {
      depositionRef.current.position.set(nozzleX, nozzleY + 0.02, nozzleZ);
      depositionRef.current.intensity = state.printProgress > 0 && state.printProgress < 1 ? 1.1 : 0.25;
    }
  });

  return (
    <group position={[0.35, -1.9, 0]}>
      {/* Grounded base and fixed build surface */}
      <mesh position={[0, 0.02, 0]} scale={[4.2, 0.22, 3.55]} castShadow receiveShadow>
        <boxGeometry />
        <meshStandardMaterial {...darkMaterial} />
      </mesh>
      <mesh position={[0, 0.18, 0]} scale={[2.65, 0.08, 2.35]} receiveShadow>
        <boxGeometry />
        <meshStandardMaterial color="#252b27" metalness={0.24} roughness={0.72} />
      </mesh>
      <gridHelper args={[4.4, 18, "#52613a", "#30372a"]} position={[0, 0.225, 0]} />

      {/* Open industrial cube frame */}
      {([-1, 1] as const).flatMap((x) =>
        ([-1, 1] as const).map((z) => (
          <Beam key={`${x}-${z}`} position={[x * 1.8, 2.25, z * 1.42]} scale={[0.13, 4.5, 0.13]} />
        )),
      )}
      <Beam position={[0, 4.48, -1.42]} scale={[3.72, 0.14, 0.14]} />
      <Beam position={[0, 4.48, 1.42]} scale={[3.72, 0.14, 0.14]} />
      <Beam position={[-1.8, 4.48, 0]} scale={[0.14, 0.14, 2.72]} />
      <Beam position={[1.8, 4.48, 0]} scale={[0.14, 0.14, 2.72]} />
      <Beam position={[0, 0.22, -1.42]} scale={[3.72, 0.16, 0.16]} />
      <Beam position={[0, 0.22, 1.42]} scale={[3.72, 0.16, 0.16]} />

      {/* Independent Z gantry, Y rail and X carriage */}
      <group ref={gantryRef}>
        <Beam position={[0, 0, -1.3]} scale={[3.45, 0.12, 0.12]} />
        <Beam position={[0, 0, 1.3]} scale={[3.45, 0.12, 0.12]} />
        <group ref={depthRailRef}>
          <Beam position={[0, -0.08, 0]} scale={[3.35, 0.1, 0.16]} />
          <group ref={carriageRef}>
            <mesh position={[0, -0.12, 0]} scale={[0.46, 0.36, 0.38]} castShadow>
              <boxGeometry />
              <meshStandardMaterial {...darkMaterial} />
            </mesh>
            <mesh position={[0, -0.45, 0]} castShadow>
              <cylinderGeometry args={[0.13, 0.075, 0.38, 16]} />
              <meshStandardMaterial {...steelMaterial} color="#b58b4c" />
            </mesh>
            <mesh position={[0, -0.67, 0]} castShadow>
              <cylinderGeometry args={[0.055, 0.025, 0.14, 16]} />
              <meshStandardMaterial color="#d8c6a3" metalness={0.95} roughness={0.18} />
            </mesh>
          </group>
        </group>
      </group>

      {/* Z lead screws, motors and fasteners */}
      {([-1, 1] as const).map((x) => (
        <group key={x}>
          <mesh position={[x * 1.56, 2.3, -1.18]} castShadow>
            <cylinderGeometry args={[0.038, 0.038, 4.15, 12]} />
            <meshStandardMaterial {...steelMaterial} />
          </mesh>
          <mesh position={[x * 1.56, 0.42, -1.18]} scale={[0.28, 0.28, 0.3]} castShadow>
            <boxGeometry />
            <meshStandardMaterial {...darkMaterial} />
          </mesh>
          <Fastener position={[x * 1.8, 0.32, 1.51]} />
        </group>
      ))}

      {/* Filament spool and feed tube */}
      <group ref={spoolRef} position={[1.94, 4.04, 0]} rotation={[0, Math.PI / 2, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.48, 0.48, 0.28, 28]} />
          <meshStandardMaterial color="#c7ff28" roughness={0.62} />
        </mesh>
        <mesh position={[0, 0.16, 0]}>
          <torusGeometry args={[0.37, 0.07, 10, 28]} />
          <meshStandardMaterial {...darkMaterial} />
        </mesh>
      </group>
      <mesh>
        <tubeGeometry args={[tubeCurve, 48, 0.018, 6, false]} />
        <meshStandardMaterial color="#d7ff3f" roughness={0.6} />
      </mesh>

      <ToolpathRenderer progressRef={progressRef} toolpaths={toolpaths} />
      <pointLight ref={depositionRef} color="#d7ff3f" intensity={0.3} distance={1.1} decay={2} />
    </group>
  );
}

