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

export function Founder() {
  const sectionRef = useRef<HTMLElement>(null);
  const { founder } = workshopConfig;

  useEffect(() => {
    if (prefersReducedMotion()) return;
    registerMotionPlugins();

    const ctx = gsap.context(() => {
      gsap.from(".founder-reveal", {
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
      id="founder"
      aria-label="The Founder's Journey"
      className="bg-surface-secondary py-20 sm:py-24 lg:py-32 border-b border-border"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Authentic Portrait OR Intentional Typographic Studio Composition */}
          <div className="lg:col-span-5 founder-reveal">
            {founder.portraitImageSrc ? (
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[6px] border border-border bg-background">
                <Image
                  src={founder.portraitImageSrc}
                  alt={founder.portraitImageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center"
                />
              </div>
            ) : (
              <div className="relative aspect-[4/5] w-full rounded-[6px] border border-border bg-background tech-grid-bg p-7 sm:p-9 flex flex-col justify-between overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(215,255,63,0.1),transparent_50%)]"
                />

                <div className="relative z-10 flex items-center justify-between border-b border-border pb-4">
                  <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-primary">
                    {founder.studioIdentity.brand} STUDIO DOSSIER
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-muted">
                    FOUNDER ARCHIVE
                  </span>
                </div>

                {/* Intentional Typographic Monogram */}
                <div className="relative z-10 my-auto py-8">
                  <span className="font-display font-bold tracking-[-0.06em] leading-none text-[clamp(88px,11vw,140px)] text-primary block select-none">
                    {founder.studioIdentity.monogram}
                  </span>
                  <p className="mt-4 font-display text-[22px] sm:text-[26px] font-semibold tracking-[-0.02em] text-foreground leading-[1.2]">
                    Marketing clarity meets hands-on 3D product manufacturing.
                  </p>
                  <p className="mt-3 text-[14px] leading-[1.65] text-muted max-w-[340px]">
                    Authentic portrait, LayerStory print-farm photography, and behind-the-scenes studio assets slot into this frame prior to public cohort launch.
                  </p>
                </div>

                <div className="relative z-10 border-t border-border pt-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.12em] uppercase text-muted">
                  <span>{founder.studioIdentity.role}</span>
                  <span>{founder.studioIdentity.locationNote}</span>
                </div>
              </div>
            )}
          </div>

          {/* Right: Editorial Narrative & 4-Step Founder Journey */}
          <div className="lg:col-span-7 space-y-10">
            <div className="founder-reveal">
              <p className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-primary mb-4">
                {founder.eyebrow}
              </p>
              <h2 className="font-display font-bold uppercase tracking-[-0.035em] leading-[0.98] text-[clamp(32px,4.5vw,60px)] text-foreground">
                {founder.headlineLines[0]}
                <br />
                {founder.headlineLines[1]}
                <br />
                <span className="text-primary">{founder.headlineLines[2]}</span>
              </h2>
            </div>

            <div className="border-t border-border">
              {founder.milestones.map((item) => (
                <article
                  key={item.number}
                  className="founder-reveal py-6 sm:py-7 border-b border-border grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-5 items-start"
                >
                  <div className="sm:col-span-2">
                    <span className="font-mono text-[12px] font-semibold tracking-[0.14em] text-primary">
                      {item.number}
                    </span>
                  </div>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-[21px] sm:text-[24px] font-semibold tracking-[-0.025em] leading-[1.2] text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[14px] sm:text-[15px] leading-[1.68] text-muted max-w-[560px]">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
