import { PRINT_PHASES, PRINTING_CONFIG as config } from "@/components/sections/PrintingExperience/printingConfig";
import type { PrintingToolpaths } from "./generateToolpaths";

function upperBound(values: ArrayLike<number>, target: number) {
  let low = 0;
  let high = values.length;
  while (low < high) {
    const mid = (low + high) >>> 1;
    if (values[mid] <= target) low = mid + 1;
    else high = mid;
  }
  return low;
}

function ramp(value: number, start: number, end: number) {
  return Math.min(1, Math.max(0, (value - start) / (end - start)));
}

export function calculatePrintState(scrollProgress: number, path: PrintingToolpaths) {
  const p = Math.max(0, Math.min(1, scrollProgress));
  const { points, distances, layerEnds, totalSegments } = path;
  const length = distances[totalSegments];
  const baseLength = distances[layerEnds[config.baseLayers - 1]];
  const rimStart = distances[totalSegments - config.samplesPerTurn];
  const distance = p >= config.printEnd ? length :
    baseLength * ramp(p, config.printStart, 0.22) +
    (rimStart - baseLength) * ramp(p, 0.22, 0.90) +
    (length - rimStart) * ramp(p, 0.90, config.printEnd);
  const completedSegments = upperBound(distances, distance) - 1;
  const segment = Math.min(totalSegments - 1, completedSegments);
  const fraction = (distance - distances[segment]) / (distances[segment + 1] - distances[segment]);
  const i = segment * 3;
  const coordinate = (axis: number) => points[i + axis] + fraction * (points[i + axis + 3] - points[i + axis]);
  const home = ramp(p, 0, config.printStart);
  const lift = ramp(p, config.printEnd, 0.94);
  const park = ramp(p, 0.94, 0.97);
  const x = coordinate(0);
  const y = coordinate(1) + config.layerHeightMm * config.sceneUnitsPerMm / 2;
  const z = coordinate(2);
  const nozzle = {
    x: 1.5 + (x - 1.5) * home + (1.55 - x) * park,
    y: 1.2 + (y - 1.2) * home + 0.12 * lift,
    z: -0.65 + (z + 0.65) * home + (-0.45 - z) * park,
  };
  const phaseIndex = PRINT_PHASES.findIndex(phase => p <= phase.end);
  const phase = PRINT_PHASES[phaseIndex];
  return {
    printProgress: distance / length, completedSegments, activeSegmentProgress: fraction, nozzle,
    completedLayers: upperBound(layerEnds, completedSegments), phaseIndex, status: phase.label, detail: phase.detail,
  };
}

export type PrintState = ReturnType<typeof calculatePrintState>;
