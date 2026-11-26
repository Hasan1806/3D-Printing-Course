"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ArrowUpRight } from "lucide-react";
import {
  MOTION_EASE,
  prefersReducedMotion,
  registerMotionPlugins,
} from "@/lib/animations";

const CAPABILITIES = [
  {
    code: "01",
    title: "Low-volume experimentation",
    detail: "Explore product concepts without committing to thousands of factory units.",
  },
  {
    code: "02",
    title: "Rapid prototyping",
    detail: "Move from digital geometry to physical fit-checks in hours instead of weeks.",
  },
  {
    code: "03",
    title: "Product personalization",
    detail: "Create custom dimensions, names, and short-run editions made to order.",
  },
  {
    code: "04",
    title: "On-demand manufacturing",
    detail: "Print after demand is validated rather than locking capital in dead stock.",
  },
  {
    code: "05",
    title: "Testing before scaling",
    detail: "Refine form, packaging, and pricing with real buyer feedback first.",
  },
  {
    code: "06",
    title: "Solving real customer needs",
    detail: "Focus on practical problems people pay to solve—not novelty trinkets.",
  },
];

export function Opportunity() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    registerMotionPlugins();

    const ctx = gsap.context(() => {
      gsap.from(".opp-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: MOTION_EASE,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 76%",
          once: true,
        },
      });

      if (frameRef.current) {
        gsap.fromTo(
          frameRef.current,
          { clipPath: "inset(8% 0% 8% 0% round 6px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 6px)",
            duration: 0.9,
            ease: MOTION_EASE,
            scrollTrigger: {
              trigger: frameRef.current,
              start: "top 80%",
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="opportunity"
      className="bg-background py-20 sm:py-24 lg:py-32 border-b border-border"
    >
      <div className="site-container">
        {/* Editorial Split Headline & Context */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 opp-reveal">
            <p className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-primary mb-5">
              THE OPPORTUNITY SHIFT
            </p>
            <h2 className="font-display font-bold uppercase tracking-[-0.035em] leading-[0.98] text-[clamp(32px,4.5vw,64px)] text-foreground">
              WHAT IF YOUR NEXT BUSINESS
              <br />
              DIDN&apos;T BEGIN WITH A FACTORY…
              <br />
              <span className="text-primary">BUT WITH A DESKTOP MACHINE?</span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:pt-8 space-y-5 opp-reveal">
            <p className="text-[16px] sm:text-[17px] leading-[1.7] text-foreground/90">
              For decades, launching a physical product meant costly tooling, steep minimum order quantities, and months of waiting before knowing whether anyone wanted what you made.
            </p>
            <p className="text-[15px] sm:text-[16px] leading-[1.7] text-muted">
              Desktop 3D printing compresses that loop into an accessible digital-to-physical studio—allowing you to design, print, test, refine, and validate commercial demand at human scale.
            </p>
            <div className="pt-2">
              <Link
                href="#curriculum"
                className="inline-flex items-center gap-2.5 min-h-[46px] px-6 bg-surface hover:bg-surface-secondary border border-border hover:border-primary/60 text-foreground font-mono text-[11px] font-semibold tracking-[0.1em] uppercase rounded-[4px] transition-colors"
              >
                <span>SEE WHAT YOU&apos;LL LEARN</span>
                <ArrowUpRight className="w-4 h-4 text-primary" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Digital-to-Physical Visual + 6 Grounded Capabilities */}
        <div className="mt-14 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div
            ref={frameRef}
            className="lg:col-span-6 relative aspect-[4/3] lg:aspect-auto lg:min-h-[440px] overflow-hidden rounded-[6px] border border-border bg-surface"
          >
            <Image
              src="/images/opportunity-digital-physical.jpg"
              alt="Digital CAD wireframe geometry transitioning into a solid 3D printed ribbed vessel"
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-background/25"
            />
            <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-2 bg-background/85 backdrop-blur-sm border border-border px-4 py-3 rounded-[4px]">
              <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-primary">
                CAD GEOMETRY → LAYERED POLYMER
              </span>
              <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-muted">
                SMALL-BATCH VALIDATION
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 border border-border rounded-[6px] overflow-hidden bg-border gap-[1px]">
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.code}
                className="opp-reveal bg-surface-secondary p-6 flex flex-col justify-between gap-6"
              >
                <span className="font-mono text-[11px] tracking-[0.14em] text-primary">
                  {cap.code}
                </span>
                <div>
                  <h3 className="font-display text-[19px] sm:text-[21px] font-semibold tracking-[-0.02em] text-foreground leading-[1.2]">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-muted">
                    {cap.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
