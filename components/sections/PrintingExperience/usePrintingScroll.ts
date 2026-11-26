"use client";

import { useEffect, type MutableRefObject, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion, registerMotionPlugins } from "@/lib/animations";
import { calculatePrintState, type PrintState } from "@/lib/printing/calculatePrintState";
import type { PrintingToolpaths } from "@/lib/printing/generateToolpaths";
import { PRINTING_CONFIG as config } from "./printingConfig";

export interface TelemetryElements {
  layer: HTMLElement | null;
  phaseStatus: HTMLElement | null;
  status: HTMLElement | null;
  detail: HTMLElement | null;
  progress: HTMLElement | null;
  position: HTMLElement | null;
  bar: HTMLElement | null;
}

interface UsePrintingScrollOptions {
  sectionRef: RefObject<HTMLElement | null>;
  progressRef: MutableRefObject<number>;
  toolpaths: PrintingToolpaths;
  telemetryRef: MutableRefObject<TelemetryElements>;
  onFrame: () => void;
}

export function usePrintingScroll({
  sectionRef,
  progressRef,
  toolpaths,
  telemetryRef,
  onFrame,
}: UsePrintingScrollOptions) {
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    registerMotionPlugins();
    let lastPhase = -1;

    const apply = (progress: number) => {
      progressRef.current = progress;
      const state: PrintState = calculatePrintState(progress, toolpaths);
      const telemetry = telemetryRef.current;
      const layer = Math.min(
        state.completedLayers + (state.printProgress > 0 && state.printProgress < 1 ? 1 : 0),
        config.totalLayers,
      );

      if (telemetry.layer) telemetry.layer.textContent = `${String(layer).padStart(3, "0")} / ${config.totalLayers}`;
      if (telemetry.progress) telemetry.progress.textContent = `${Math.floor(state.printProgress * 100)}%`;
      if (telemetry.phaseStatus) telemetry.phaseStatus.textContent = state.status;
      if (telemetry.status) telemetry.status.textContent = state.status;
      if (telemetry.detail && telemetry.detail.textContent !== state.detail) telemetry.detail.textContent = state.detail;
      if (telemetry.position) {
        const mm = (scene: number) => (scene / config.sceneUnitsPerMm).toFixed(1);
        telemetry.position.textContent = `X ${mm(state.nozzle.x)}  Y ${mm(state.nozzle.z)}  Z ${mm(state.nozzle.y - config.plateY)} MM`;
      }
      if (telemetry.bar) telemetry.bar.style.transform = `scaleX(${state.printProgress})`;
      section.style.setProperty("--manufacturing-progress", String(state.printProgress));

      if (lastPhase !== state.phaseIndex) {
        lastPhase = state.phaseIndex;
        section.dataset.phase = String(state.phaseIndex);
      }
      onFrame();
    };

    if (prefersReducedMotion()) {
      section.classList.add("is-reduced-motion");
      apply(1);
      return;
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.12,
        invalidateOnRefresh: true,
        onUpdate: (self) => apply(self.progress),
        onRefresh: (self) => apply(self.progress),
      });
    }, section);

    return () => ctx.revert();
  }, [onFrame, progressRef, sectionRef, telemetryRef, toolpaths]);
}

