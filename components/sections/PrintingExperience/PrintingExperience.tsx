"use client";

import { useCallback, useMemo, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { generateToolpaths } from "@/lib/printing/generateToolpaths";
import { usePrintingScroll, type TelemetryElements } from "./usePrintingScroll";
import { PrintingSceneLoader } from "./PrintingSceneLoader";
import { PRINTING_CONFIG } from "./printingConfig";
import styles from "./printingExperience.module.css";

export function PrintingExperience() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0);
  const invalidateRef = useRef<() => void>(() => undefined);
  const telemetryRef = useRef<TelemetryElements>({
    layer: null,
    phaseStatus: null,
    status: null,
    detail: null,
    progress: null,
    position: null,
    bar: null,
  });
  const toolpaths = useMemo(() => generateToolpaths(), []);
  const setInvalidate = useCallback((invalidate: () => void) => {
    invalidateRef.current = invalidate;
    invalidate();
  }, []);
  const requestFrame = useCallback(() => invalidateRef.current(), []);

  usePrintingScroll({
    sectionRef,
    progressRef,
    toolpaths,
    telemetryRef,
    onFrame: requestFrame,
  });

  return (
    <section
      ref={sectionRef}
      className={styles.experience}
      aria-labelledby="printing-experience-title"
      data-phase="0"
    >
      <div className={styles.stickyStage}>
        <div className={styles.grid} aria-hidden="true" />
        <div className={styles.measurement} aria-hidden="true">
          <span>X—AXIS</span>
          <span>Y—AXIS</span>
          <span>Z—AXIS</span>
        </div>

        <div className={styles.inner}>
          <div className={styles.copy}>
            <p className={styles.eyebrow}>
              <span>01</span> / THE ART OF MAKING
            </p>
            <h2 id="printing-experience-title" className={styles.headline}>
              <span>PRINTED.</span>
              <strong>LAYER BY</strong>
              <strong>LAYER.</strong>
            </h2>
            <p className={styles.description}>
              Every great product starts with an idea. Witness how imagination becomes a physical
              object, one precision-engineered layer at a time.
            </p>
            <Link href="#enroll" className={styles.cta}>
              <span>START YOUR MAKER JOURNEY</span>
              <ArrowUpRight aria-hidden="true" />
            </Link>
            <p className={styles.scrollCue}>
              <span aria-hidden="true" />
              SCROLL TO BRING IT TO LIFE
            </p>
            <p className={styles.revealMessage}>
              FROM FILAMENT.
              <br />
              TO FORM.
              <br />
              <span>TO POSSIBILITY.</span>
            </p>
          </div>

          <div className={styles.visualColumn}>
            <div className={styles.scene} role="img" aria-label="A graphite FDM printer depositing a solid base and a continuous spiral wall for a matte lime architectural vase">
              <PrintingSceneLoader
                progressRef={progressRef}
                toolpaths={toolpaths}
                setInvalidate={setInvalidate}
              />
            </div>

            <div className={styles.calloutLeft} aria-hidden="true">
              <span /> ACTIVE LAYER
            </div>
            <div className={styles.calloutRight} aria-hidden="true">
              BUILD PLATE <span />
            </div>

            <div className={styles.phaseReadout} aria-live="polite" aria-atomic="true">
              <span ref={(node) => { telemetryRef.current.phaseStatus = node; }}>INITIALIZING</span>
              <strong ref={(node) => { telemetryRef.current.detail = node; }}>MACHINE INITIALIZATION</strong>
            </div>

            <dl className={styles.telemetry} aria-label="Simulated printing telemetry">
              <div><dt>PROCESS</dt><dd>FDM PRINTING</dd></div>
              <div><dt>MATERIAL</dt><dd>PLA / LIME</dd></div>
              <div><dt>LAYER HEIGHT</dt><dd>0.20 MM</dd></div>
              <div><dt>LAYER</dt><dd ref={(node) => { telemetryRef.current.layer = node; }}>000 / {PRINTING_CONFIG.totalLayers}</dd></div>
              <div><dt>STATUS</dt><dd ref={(node) => { telemetryRef.current.status = node; }}>INITIALIZING</dd></div>
              <div><dt>PROGRESS</dt><dd ref={(node) => { telemetryRef.current.progress = node; }}>0%</dd></div>
              <div className={styles.position}><dt>NOZZLE POSITION</dt><dd ref={(node) => { telemetryRef.current.position = node; }}>X 71.4  Y -31.0  Z 46.4 MM</dd></div>
              <div className={styles.simulated}><dt>DATA</dt><dd>SIMULATED TELEMETRY</dd></div>
            </dl>
          </div>
        </div>

        <div className={styles.progressTrack} aria-hidden="true">
          <span ref={(node) => { telemetryRef.current.bar = node; }} />
        </div>
      </div>
    </section>
  );
}

