"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { workshopConfig } from "@/config/workshop";
import { MachineBlueprint } from "@/components/ui/MachineBlueprint";
import {
  MOTION_EASE,
  prefersReducedMotion,
  registerMotionPlugins,
} from "@/lib/animations";

export function Machines() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    registerMotionPlugins();

    const ctx = gsap.context(() => {
      gsap.from(".machine-row", {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: MOTION_EASE,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="machines"
      className="bg-surface-secondary tech-grid-bg py-20 sm:py-24 lg:py-32 border-b border-border"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 lg:mb-16">
          <div className="lg:col-span-8">
            <p className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-primary mb-4">
              MEET THE MACHINES
            </p>
            <h2 className="font-display font-bold uppercase tracking-[-0.035em] leading-[0.98] text-[clamp(32px,4.8vw,66px)] text-foreground">
              START WITH THE RIGHT SETUP.
              <br />
              <span className="text-primary">NOT THE MOST EXPENSIVE ONE.</span>
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-[15px] sm:text-[16px] leading-[1.68] text-muted">
              Choose hardware around your target products, workspace, and budget—without overbuying capability you won&apos;t use on day one.
            </p>
          </div>
        </div>

        {/* Technical Machine Showcases */}
        <div className="space-y-6">
          {workshopConfig.machines.map((machine, idx) => (
            <article
              key={machine.id}
              className="machine-row group border border-border bg-background/95 rounded-[6px] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Machine Visual / Verified CAD Frame */}
              <div className="lg:col-span-5 relative aspect-[4/3] lg:aspect-auto lg:min-h-[340px] border-b lg:border-b-0 lg:border-r border-border overflow-hidden">
                {machine.verifiedImageSrc ? (
                  <Image
                    src={machine.verifiedImageSrc}
                    alt={machine.verifiedImageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.02]">
                    <MachineBlueprint
                      variant={machine.blueprintVariant}
                      modelName={machine.modelName}
                    />
                  </div>
                )}
              </div>

              {/* Technical Copy & Verified Fields */}
              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <span className="font-mono text-[11px] font-medium tracking-[0.16em] uppercase text-primary">
                      0{idx + 1} · {machine.categoryLabel}
                    </span>
                    <span
                      className={`font-mono text-[10px] tracking-[0.12em] uppercase px-2.5 py-1 rounded-[4px] border ${
                        machine.confirmationStatus === "verified"
                          ? "border-primary/40 text-primary bg-primary/5"
                          : "border-border text-muted bg-surface-secondary"
                      }`}
                    >
                      {machine.confirmationStatus === "verified"
                        ? "MODEL VERIFIED"
                        : "MODEL PENDING CONFIRMATION"}
                    </span>
                  </div>

                  <h3 className="font-display text-[28px] sm:text-[34px] font-bold tracking-[-0.03em] leading-[1.1] text-foreground">
                    {machine.modelName}
                  </h3>
                  <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.68] text-muted max-w-[640px]">
                    {machine.summary}
                  </p>
                </div>

                {/* Use Cases & Considerations */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-5 border-t border-border">
                  <div>
                    <h4 className="font-mono text-[10px] font-semibold tracking-[0.16em] uppercase text-foreground mb-2.5">
                      INTENDED USE CASES
                    </h4>
                    <ul className="space-y-1.5 text-[14px] text-foreground/85">
                      {machine.intendedUseCases.map((useCase) => (
                        <li key={useCase} className="flex items-start gap-2">
                          <span className="text-primary font-mono text-[12px] mt-0.5">
                            —
                          </span>
                          <span>{useCase}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <h4 className="font-mono text-[10px] font-semibold tracking-[0.16em] uppercase text-foreground mb-1">
                        BEGINNER SUITABILITY
                      </h4>
                      <p className="text-[13px] leading-[1.6] text-muted">
                        {machine.beginnerSuitability}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-mono text-[10px] font-semibold tracking-[0.16em] uppercase text-foreground mb-1">
                        SETUP & INVESTMENT
                      </h4>
                      <p className="text-[13px] leading-[1.6] text-muted">
                        {machine.setupConsiderations}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Spec Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-border/80">
                  {machine.verifiedSpecs.map((spec) => (
                    <div
                      key={spec.label}
                      className="bg-surface-secondary border border-border/80 px-3.5 py-2.5 rounded-[4px]"
                    >
                      <span className="block font-mono text-[9px] tracking-[0.14em] uppercase text-muted">
                        {spec.label}
                      </span>
                      <span className="block font-mono text-[11px] font-medium text-foreground mt-1">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>

                {machine.pendingNote ? (
                  <p className="font-mono text-[11px] leading-[1.55] text-muted">
                    {machine.pendingNote}
                  </p>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
