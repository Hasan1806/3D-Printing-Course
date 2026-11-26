"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { workshopConfig } from "@/config/workshop";
import { trackEvent } from "@/lib/analytics";
import {
  MOTION_EASE,
  prefersReducedMotion,
  registerMotionPlugins,
} from "@/lib/animations";

const INITIAL_ANNOTATIONS = [
  "IDEA → OBJECT → OPPORTUNITY",
  "DIGITAL TO PHYSICAL",
  "LAYER BY LAYER",
];

const SCROLL_SEQUENCE = [
  { step: "01", label: "IDEA" },
  { step: "02", label: "DESIGN" },
  { step: "03", label: "PRINT" },
  { step: "04", label: "PRODUCT" },
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const visualWrapRef = useRef<HTMLDivElement>(null);
  const visualImgRef = useRef<HTMLImageElement>(null);
  const initialAnnotationsRef = useRef<HTMLDivElement>(null);
  const scrollSequenceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    registerMotionPlugins();

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: MOTION_EASE } });

      tl.from(".hero-eyebrow", {
        y: 16,
        opacity: 0,
        duration: 0.55,
      })
        .from(
          ".hero-line-inner",
          {
            yPercent: 105,
            duration: 0.72,
            stagger: 0.08,
          },
          "-=0.35"
        )
        .from(
          visualWrapRef.current,
          {
            scale: 1.045,
            opacity: 0.85,
            duration: 0.9,
          },
          "-=0.65"
        )
        .from(
          ".hero-body-reveal",
          {
            y: 18,
            opacity: 0,
            duration: 0.55,
            stagger: 0.07,
          },
          "-=0.45"
        )
        .from(
          ".hero-annotation-item",
          {
            y: 10,
            opacity: 0,
            duration: 0.45,
            stagger: 0.08,
          },
          "-=0.35"
        );

      // Subtle scroll zoom into the print bed & annotation sequence crossfade
      if (sectionRef.current && visualImgRef.current) {
        const scrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.65,
          },
        });

        scrollTl
          .to(
            visualImgRef.current,
            {
              scale: 1.13,
              yPercent: -3,
              transformOrigin: "54% 62%",
              ease: "none",
            },
            0
          )
          .to(
            initialAnnotationsRef.current,
            {
              opacity: 0,
              y: -10,
              duration: 0.4,
              ease: "none",
            },
            0.15
          )
          .fromTo(
            scrollSequenceRef.current,
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.45, ease: "none" },
            0.3
          );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Workshop overview"
      className="relative overflow-hidden bg-background border-b border-border"
    >
      {/* Subtle architectural hairlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_74%_42%,rgba(215,255,63,0.09),transparent_44%)]"
      />

      <div className="site-container relative z-10 py-6 sm:py-8 lg:py-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:min-h-[calc(100svh-96px)] items-center gap-7 lg:gap-8 lg:py-6">
          {/* Left 48% (~6 cols) — Editorial Headline & Actions */}
          <div className="lg:col-span-6 lg:pr-6 flex flex-col justify-center relative z-20">
            <div className="hero-eyebrow flex items-center gap-3 mb-3.5 sm:mb-4">
              <span className="inline-block w-6 h-[1px] bg-primary" aria-hidden="true" />
              <span className="font-mono text-[11px] sm:text-[12px] font-medium tracking-[0.18em] uppercase text-primary">
                {workshopConfig.hero.eyebrow}
              </span>
            </div>

            <h1 className="font-display font-bold uppercase text-foreground tracking-[-0.04em] leading-[0.92] text-[clamp(34px,9.2vw,54px)] lg:text-[clamp(48px,min(5.9vw,9.2svh),94px)] lg:w-[116%] lg:max-w-[740px]">
              <span className="block overflow-hidden pb-0.5">
                <span className="hero-line-inner block">MAKE WHAT</span>
              </span>
              <span className="block overflow-hidden pb-0.5">
                <span className="hero-line-inner block">
                  YOU <span className="text-primary">IMAGINE.</span>
                </span>
              </span>
              <span className="block overflow-hidden pb-0.5">
                <span className="hero-line-inner block">BUILD WHAT</span>
              </span>
              <span className="block overflow-hidden pb-0.5">
                <span className="hero-line-inner block">
                  YOU <span className="text-primary">BELIEVE.</span>
                </span>
              </span>
            </h1>

            <p className="hero-body-reveal mt-4 sm:mt-5 max-w-[520px] text-[15px] sm:text-[16px] leading-[1.6] text-muted">
              {workshopConfig.hero.description}
            </p>

            <div className="hero-body-reveal mt-5 sm:mt-6 flex flex-col sm:flex-row sm:items-center gap-3">
              <Link
                href="#enroll"
                id="hero-primary-cta"
                onClick={() =>
                  trackEvent("hero_cta_click", {
                    label: "JOIN THE WORKSHOP",
                    section: "hero",
                  })
                }
                className="inline-flex items-center justify-center gap-3 min-h-[48px] px-6 bg-primary hover:bg-primary-hover text-dark-text font-mono text-[12px] font-semibold tracking-[0.1em] uppercase rounded-[4px] transition-colors"
              >
                <span>{workshopConfig.hero.primaryCta}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <Link
                href="#opportunity"
                className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-5 border border-border hover:border-foreground/50 bg-surface-secondary text-foreground font-mono text-[11px] font-medium tracking-[0.1em] uppercase rounded-[4px] transition-colors"
              >
                <span>{workshopConfig.hero.secondaryCta}</span>
                <ArrowDownRight className="w-4 h-4 text-primary" aria-hidden="true" />
              </Link>
            </div>

            <p className="hero-body-reveal mt-3.5 font-mono text-[11px] tracking-[0.06em] uppercase text-muted">
              {workshopConfig.hero.microcopy}
            </p>
          </div>

          {/* Right 52% (~6 cols) — Cinematic 3D Printer Visual & Technical Annotations */}
          <div className="lg:col-span-6 relative">
            <div
              ref={visualWrapRef}
              className="relative aspect-[4/3] sm:aspect-[16/11] lg:aspect-[5/4] lg:max-h-[calc(100svh-136px)] w-full overflow-hidden rounded-[6px] border border-border bg-surface"
            >
              <Image
                ref={visualImgRef}
                src={workshopConfig.hero.imageSrc}
                alt={workshopConfig.hero.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 52vw"
                className="object-cover object-center will-change-transform"
              />

              {/* Directional dark vignette for visual depth & crisp annotation contrast */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/90 via-background/15 to-background/35"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none hidden lg:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background/80 to-transparent"
              />

              {/* Top-left technical crosshair & axis callout */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-3 pointer-events-none">
                <div className="flex items-center gap-2 bg-background/85 backdrop-blur-sm border border-border px-3 py-1.5 rounded-[4px]">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true" />
                  <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-foreground">
                    FDM EXTRUSION · Z-AXIS ACTIVE
                  </span>
                </div>
                <span className="hidden sm:inline-block font-mono text-[10px] tracking-[0.14em] uppercase text-muted bg-background/80 border border-border px-2.5 py-1.5 rounded-[4px]">
                  LAYERSTORY STUDIO
                </span>
              </div>

              {/* Bottom editorial technical annotations (swap cleanly on scroll) */}
              <div className="absolute inset-x-4 bottom-4 pointer-events-none">
                <div
                  ref={initialAnnotationsRef}
                  className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 border-t border-foreground/20 pt-2.5 bg-background/85 backdrop-blur-sm px-3.5 pb-2.5 rounded-[4px]"
                >
                  {INITIAL_ANNOTATIONS.map((label, idx) => (
                    <div
                      key={label}
                      className="hero-annotation-item flex items-center gap-1.5"
                    >
                      <span className="font-mono text-[10px] text-primary">
                        0{idx + 1}
                      </span>
                      <span className="font-mono text-[9.5px] sm:text-[10px] tracking-[0.09em] uppercase text-foreground whitespace-nowrap">
                        {label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Scroll-revealed sequence */}
                <div
                  ref={scrollSequenceRef}
                  aria-hidden="true"
                  className="opacity-0 absolute inset-x-0 bottom-0 grid grid-cols-4 gap-2 border border-primary/40 bg-background/92 backdrop-blur-sm px-3.5 py-3 rounded-[4px]"
                >
                  {SCROLL_SEQUENCE.map((item) => (
                    <div key={item.step} className="flex flex-col">
                      <span className="font-mono text-[9px] text-primary tracking-[0.12em]">
                        {item.step}
                      </span>
                      <span className="font-mono text-[10px] sm:text-[11px] font-medium tracking-[0.14em] uppercase text-foreground">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
