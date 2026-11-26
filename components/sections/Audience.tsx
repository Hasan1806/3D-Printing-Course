"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { workshopConfig } from "@/config/workshop";
import {
  MOTION_EASE,
  prefersReducedMotion,
  registerMotionPlugins,
} from "@/lib/animations";

export function Audience() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    registerMotionPlugins();

    const ctx = gsap.context(() => {
      gsap.from(".audience-segment", {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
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
      aria-label="Who this workshop is for"
      className="bg-paper text-dark-text tech-grid-bg-ivory py-20 sm:py-24 lg:py-32 border-b border-dark-text/15"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 lg:mb-16">
          <div className="lg:col-span-8">
            <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-dark-text/70 mb-4">
              WHO IS THIS WORKSHOP FOR?
            </p>
            <h2 className="font-display font-bold uppercase tracking-[-0.035em] leading-[0.98] text-[clamp(32px,4.6vw,64px)] text-dark-text">
              YOU DON&apos;T NEED TO BE AN ENGINEER.
              <br />
              YOU NEED THE CURIOSITY TO BUILD.
            </h2>
          </div>
          <div className="lg:col-span-4">
            <p className="text-[15px] sm:text-[16px] leading-[1.68] text-dark-text/75">
              Built for practical newcomers and operators who want clarity on both the making process and commercial paths.
            </p>
          </div>
        </div>

        {/* 4 Visually Differentiated Asymmetric Editorial Segments */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6">
          {workshopConfig.audience.map((segment, idx) => {
            const isHighlighted = idx === 0 || idx === 3;
            const spanClass =
              idx === 0 || idx === 3 ? "md:col-span-7" : "md:col-span-5";

            return (
              <article
                key={segment.id}
                className={`audience-segment ${spanClass} rounded-[6px] border p-7 sm:p-9 flex flex-col justify-between gap-8 transition-colors ${
                  isHighlighted
                    ? "bg-dark-text text-foreground border-dark-text"
                    : "bg-paper text-dark-text border-dark-text/25"
                }`}
              >
                <div className="flex items-center justify-between gap-4 border-b pb-4 border-current/15">
                  <span
                    className={`font-mono text-[11px] font-semibold tracking-[0.16em] uppercase ${
                      isHighlighted ? "text-primary" : "text-dark-text/70"
                    }`}
                  >
                    PROFILE {segment.index}
                  </span>
                  <span
                    className={`font-mono text-[10px] tracking-[0.12em] uppercase px-2.5 py-1 rounded-[4px] border ${
                      isHighlighted
                        ? "border-primary/40 text-primary"
                        : "border-dark-text/25 text-dark-text/80"
                    }`}
                  >
                    RELEVANT TRACK
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-[26px] sm:text-[32px] font-bold tracking-[-0.03em] leading-[1.1]">
                    {segment.title}
                  </h3>
                  <p
                    className={`mt-3 text-[15px] sm:text-[16px] leading-[1.68] ${
                      isHighlighted ? "text-foreground/85" : "text-dark-text/80"
                    }`}
                  >
                    {segment.description}
                  </p>
                </div>

                <p
                  className={`pt-4 border-t font-mono text-[11px] leading-[1.6] ${
                    isHighlighted
                      ? "border-foreground/15 text-muted"
                      : "border-dark-text/15 text-dark-text/75"
                  }`}
                >
                  HOW IT APPLIES: {segment.relevance}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
