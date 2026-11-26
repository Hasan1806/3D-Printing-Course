import { PRINTING_CONFIG as config } from "@/components/sections/PrintingExperience/printingConfig";

export interface ToolpathPoint { x: number; y: number; z: number }

export interface PrintingToolpaths {
  /** Shared bead centerline in printer-local scene coordinates. */
  points: Float32Array;
  distances: Float64Array;
  layerEnds: Uint32Array;
  totalSegments: number;
}

export function generateToolpaths(): PrintingToolpaths {
  const { baseLayers, totalLayers, samplesPerTurn, beadWidthMm, layerHeightMm, sceneUnitsPerMm } = config;
  const tau = 2 * Math.PI;
  const foot = 31;
  const baseTurns = Math.ceil(foot / (beadWidthMm * 0.94));
  const baseSteps = (baseTurns + 1) * samplesPerTurn;
  const totalSegments = baseLayers * baseSteps + (totalLayers - baseLayers + 1) * samplesPerTurn;
  const points = new Float32Array((totalSegments + 1) * 3);
  const distances = new Float64Array(totalSegments + 1);
  const layerEnds = new Uint32Array(totalLayers);
  let vertex = 0;

  function append(radius: number, angle: number, height: number) {
    const i = vertex * 3;
    points[i] = radius * Math.cos(angle) * sceneUnitsPerMm;
    points[i + 1] = config.plateY + height * sceneUnitsPerMm;
    points[i + 2] = radius * Math.sin(angle) * sceneUnitsPerMm;
    if (vertex > 0) {
      distances[vertex] = distances[vertex - 1] + Math.hypot(
        points[i] - points[i - 3], points[i + 1] - points[i - 2], points[i + 2] - points[i - 1],
      );
    }
    vertex++;
  }

  // Alternate inward and outward solid spirals. Each disk includes its circular perimeter.
  append(foot, 0, layerHeightMm / 2);
  for (let layer = 0; layer < baseLayers; layer++) {
    for (let step = 1; step <= baseSteps; step++) {
      const turn = step / samplesPerTurn;
      const radialFraction = layer % 2 === 0
        ? 1 - Math.max(0, turn - 1) / baseTurns
        : Math.min(1, turn / baseTurns);
      append(foot * radialFraction, turn * tau, (layer + 0.5) * layerHeightMm);
    }
    layerEnds[layer] = vertex - 1;
  }

  const wallTurns = totalLayers - baseLayers;
  for (let step = 1; step <= (wallTurns + 1) * samplesPerTurn; step++) {
    const turn = step / samplesPerTurn;
    const t = Math.min(1, turn / wallTurns);
    const angle = turn * tau;
    const blend = Math.min(1, t / 0.12);
    const fluting = blend * blend * (3 - 2 * blend);
    const envelope = Math.sin(Math.PI * t) ** 0.95;
    const outer = foot + (config.diameterMm / 2 - beadWidthMm / 2 - foot) * envelope + 4 * t ** 6;
    const groove = 0.5 - 0.5 * Math.cos(12 * (angle - t * Math.PI * 0.72));
    const radius = outer - fluting * 5.1 * groove;
    append(radius, angle, (baseLayers - 0.5 + t * wallTurns) * layerHeightMm);
    if (step % samplesPerTurn === 0 && turn < wallTurns) layerEnds[baseLayers + turn - 1] = vertex - 1;
  }
  // A level finishing pass closes the upper edge at the height of layer 800.
  layerEnds[totalLayers - 1] = totalSegments;
  return { points, distances, layerEnds, totalSegments };
}
