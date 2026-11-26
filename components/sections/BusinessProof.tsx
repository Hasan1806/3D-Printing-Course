"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { workshopConfig } from "@/config/workshop";
import {
  MOTION_EASE,
  prefersReducedMotion,
  registerMotionPlugins,
} from "@/lib/animations";

export function BusinessProof() {
  const sectionRef = useRef<HTMLElement>(null);
  const { revenueProof } = workshopConfig;

  useEffect(() => {
    if (prefersReducedMotion()) return;
    registerMotionPlugins();

    const ctx = gsap.context(() => {
      gsap.from(".proof-reveal", {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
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
      aria-label="LayerStory business credibility"
      className="bg-surface-secondary py-20 sm:py-24 lg:py-32 border-b border-border"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Headline & Revenue Milestone */}
          <div className="lg:col-span-6 space-y-8">
            <div className="proof-reveal">
              <p className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-primary mb-4">
                LAYERSTORY CREDIBILITY
              </p>
              <h2 className="font-display font-bold uppercase tracking-[-0.035em] leading-[0.98] text-[clamp(32px,4.6vw,64px)] text-foreground">
                BUILT THROUGH
                <br />
                EXPERIMENTS.
                <br />
                <span className="text-primary">SHARED FROM EXPERIENCE.</span>
              </h2>
            </div>

            {revenueProof.approvedForPublication ? (
              <div className="proof-reveal border border-border bg-background p-7 sm:p-8 rounded-[6px]">
                <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-muted block">
                  VERIFIED MILESTONE · {revenueProof.period.toUpperCase()}
                </span>
                <p className="font-display font-bold tracking-[-0.04em] leading-none text-[clamp(44px,6vw,76px)] text-primary mt-3">
                  {revenueProof.figure}
                </p>
                <p className="mt-3 text-[15px] leading-[1.65] text-foreground/90">
                  {revenueProof.summary}
                </p>
                <p className="mt-4 pt-4 border-t border-border font-mono text-[11px] leading-[1.6] text-muted">
                  {revenueProof.disclaimer}
                </p>
              </div>
            ) : (
              <div className="proof-reveal border border-border bg-background p-7 sm:p-8 rounded-[6px]">
                <p className="text-[16px] leading-[1.68] text-foreground/90">
                  {revenueProof.summary}
                </p>
              </div>
            )}
          </div>

          {/* Right: Disciplines Covered + Studio Product Imagery */}
          <div className="lg:col-span-6 space-y-6">
            <div className="proof-reveal grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[6px] border border-border bg-surface">
                <Image
                  src="/images/product-lamps.jpg"
                  alt="Design-led 3D printed ribbed architectural lamp"
                  fill
                  sizes="(max-width: 640px) 100vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[6px] border border-border bg-surface">
                <Image
                  src="/images/product-clocks.jpg"
                  alt="3D printed minimalist geometric desk clock and calendar"
                  fill
                  sizes="(max-width: 640px) 100vw, 25vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="proof-reveal border border-border bg-background p-6 sm:p-7 rounded-[6px]">
              <h3 className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-primary mb-5">
                OPERATING EXPERIENCE BEHIND THIS WORKSHOP
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5">
                {revenueProof.disciplines.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[15px] text-foreground/90 border-b border-border/60 pb-2.5"
                  >
                    <span className="font-mono text-[11px] text-primary pt-1">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 font-mono text-[10px] tracking-[0.06em] uppercase text-muted">
                {revenueProof.authenticGalleryPendingNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
