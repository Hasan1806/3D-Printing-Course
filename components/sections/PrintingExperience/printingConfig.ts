export const PRINTING_CONFIG = {
  totalLayers: 800,
  layerHeightMm: 0.2,
  diameterMm: 85,
  beadWidthMm: 0.85,
  baseLayers: 4,
  samplesPerTurn: 96,
  sceneUnitsPerMm: 0.021,
  plateY: 0.225,
  printStart: 0.1,
  printEnd: 0.92,
} as const;

export const PRINT_PHASES = [
  { end: 0.1, label: "INITIALIZING", detail: "MACHINE INITIALIZATION" },
  { end: 0.22, label: "FOUNDATION", detail: "PRINTING THE SOLID BASE" },
  { end: 0.5, label: "PRINTING", detail: "FORM TAKING SHAPE" },
  { end: 0.78, label: "PRINTING", detail: "PRECISION / LAYER BY LAYER" },
  { end: 0.92, label: "FINALIZING", detail: "FINISHING THE RIM" },
  { end: 0.97, label: "COMPLETE", detail: "PRINT COMPLETE" },
  { end: 1, label: "REVEAL", detail: "PARAMETRIC SPIRAL VASE" },
] as const;

export type PrintPhase = (typeof PRINT_PHASES)[number];

