"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import {
  MOTION_EASE,
  prefersReducedMotion,
  registerMotionPlugins,
} from "@/lib/animations";

const PILLARS = [
  {
    number: "01",
    title: "IDEAS TO OBJECTS",
    description:
      "Move from a digital sketch or CAD model to a physical object you can hold, inspect, and test in your hands—without external mold makers.",
  },
  {
    number: "02",
    title: "SMALL-BATCH PRODUCTION",
    description:
      "Produce five, twenty, or fifty units to learn what buyers respond to before tying up capital in large inventory commitments.",
  },
  {
    number: "03",
    title: "MULTIPLE BUSINESS PATHS",
    description:
      "Apply the same core making capability to a D2C brand, B2B custom orders, prototyping support, or on-demand printing services.",
  },
];

export function Manufacturing() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    registerMotionPlugins();

    const ctx = gsap.context(() => {
      gsap.from(".ivory-reveal", {
        y: 24,
        opacity: 0,
        duration: 0.7,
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
      aria-label="Personal manufacturing shift"
      className="bg-paper text-dark-text tech-grid-bg-ivory py-20 sm:py-24 lg:py-32 border-b border-dark-text/15"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Editorial Headline + Warm Ivory Product Visual */}
          <div className="lg:col-span-6 space-y-8">
            <div className="ivory-reveal">
              <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-dark-text/70 mb-4">
                A PERSONAL SHIFT IN PRODUCTION
              </p>
              <h2 className="font-display font-bold uppercase tracking-[-0.04em] leading-[0.95] text-[clamp(30px,4.8vw,68px)] text-dark-text">
                MANUFACTURING
                <br />
                IS BECOMING
                <br />
                MORE PERSONAL.
              </h2>
              <p className="mt-5 max-w-[490px] text-[16px] leading-[1.68] text-dark-text/75">
                On-demand production, rapid prototyping, and thoughtful customization let independent builders solve focused customer problems directly from a studio desk.
              </p>
            </div>

            <div className="ivory-reveal relative aspect-[4/3] w-full overflow-hidden rounded-[6px] border border-dark-text/20 bg-paper">
              <Image
                src="/images/manufacturing-ivory.jpg"
                alt="Three architectural 3D-printed objects on a warm ivory studio pedestal: fluted black lamp base, faceted planter, and modular desk tray"
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover object-center"
              />
              <div className="absolute bottom-3.5 left-3.5 bg-paper/92 backdrop-blur-sm border border-dark-text/20 px-3.5 py-2 rounded-[4px]">
                <span className="font-mono text-[10px] font-medium tracking-[0.12em] uppercase text-dark-text">
                  DESIGN OBJECTS · BATCH ITERATION
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Three Typographic Pillars with Fine Dark Dividers */}
          <div className="lg:col-span-6 lg:pt-6">
            <div className="border-t border-dark-text/25">
              {PILLARS.map((pillar) => (
                <article
                  key={pillar.number}
                  className="ivory-reveal py-8 sm:py-10 border-b border-dark-text/25 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-start"
                >
                  <div className="sm:col-span-2">
                    <span className="font-mono text-[12px] font-semibold tracking-[0.14em] text-dark-text/70">
                      {pillar.number}
                    </span>
                  </div>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-[26px] sm:text-[34px] font-bold tracking-[-0.03em] leading-[1.05] text-dark-text">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.68] text-dark-text/75 max-w-[480px]">
                      {pillar.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <div className="ivory-reveal mt-8 p-5 border-l-2 border-dark-text bg-dark-text/[0.04]">
              <p className="font-mono text-[11px] tracking-[0.06em] uppercase text-dark-text/80 leading-[1.6]">
                No single magic product defines this space—lasting traction comes from spotting a real buyer need and building a dependable offer around it.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
