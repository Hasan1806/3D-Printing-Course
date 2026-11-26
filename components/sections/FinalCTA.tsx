"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

export function FinalCTA() {
  return (
    <section
      id="final-cta"
      aria-label="Workshop manifesto call to action"
      className="relative overflow-hidden bg-primary text-dark-text py-20 sm:py-28 lg:py-36"
    >
      {/* Subtle dark technical line illustration of a 3D printed sculptural vessel */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 600"
        fill="none"
        className="pointer-events-none absolute -right-16 sm:right-6 top-1/2 -translate-y-1/2 w-[360px] sm:w-[480px] lg:w-[560px] h-auto opacity-[0.14]"
      >
        <g stroke="#10130B" strokeWidth="1.4">
          <ellipse cx="300" cy="490" rx="170" ry="42" />
          <ellipse cx="300" cy="462" rx="184" ry="45" />
          <ellipse cx="300" cy="434" rx="196" ry="48" />
          <ellipse cx="300" cy="406" rx="206" ry="50" />
          <ellipse cx="300" cy="378" rx="212" ry="51" />
          <ellipse cx="300" cy="350" rx="214" ry="52" />
          <ellipse cx="300" cy="322" rx="210" ry="50" />
          <ellipse cx="300" cy="294" rx="202" ry="48" />
          <ellipse cx="300" cy="266" rx="190" ry="45" />
          <ellipse cx="300" cy="238" rx="176" ry="42" />
          <ellipse cx="300" cy="210" rx="160" ry="38" />
          <ellipse cx="300" cy="182" rx="142" ry="34" />
          <ellipse cx="300" cy="154" rx="126" ry="30" />
          <path d="M130 490C95 360 110 250 174 154" />
          <path d="M470 490C505 360 490 250 426 154" />
          <path d="M210 524C185 385 198 255 236 168" />
          <path d="M390 524C415 385 402 255 364 168" />
          <line x1="300" y1="70" x2="300" y2="550" strokeDasharray="6 6" />
        </g>
      </svg>

      <div className="site-container relative z-10">
        <div className="max-w-[880px]">
          <p className="font-mono text-[11px] font-semibold tracking-[0.18em] uppercase text-dark-text/75 mb-5">
            IMAGINATION → CREATION → PRODUCT → BUSINESS
          </p>

          <h2 className="font-display font-bold uppercase tracking-[-0.045em] leading-[0.92] text-[clamp(40px,7vw,92px)] text-dark-text">
            DON&apos;T JUST WATCH
            <br />
            THE FUTURE BEING MADE.
            <br />
            LEARN TO MAKE IT.
          </h2>

          <p className="mt-7 max-w-[560px] text-[16px] sm:text-[18px] leading-[1.68] text-dark-text/85">
            Turn curiosity into capability, and capability into a product or business direction you can build on.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-5">
            <Link
              href="#enroll"
              onClick={() =>
                trackEvent("checkout_cta_click", {
                  label: "final_cta",
                  section: "final_cta",
                })
              }
              className="inline-flex items-center justify-center gap-3 min-h-[54px] px-8 bg-dark-text hover:bg-background text-primary font-mono text-[12px] font-semibold tracking-[0.12em] uppercase rounded-[4px] transition-colors"
            >
              <span>JOIN THE WORKSHOP</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <span className="font-mono text-[11px] font-medium tracking-[0.12em] uppercase text-dark-text/80">
              MAKE THE FUTURE · THE 3D ENTREPRENEUR · LAYERSTORY
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
