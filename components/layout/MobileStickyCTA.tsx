"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

/**
 * Persistent mobile-only bottom CTA that appears once the hero primary CTA
 * leaves the viewport and automatically hides when the #enroll section is visible
 * so it never obstructs the main enrollment action.
 */
export function MobileStickyCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const heroCta = document.getElementById("hero-primary-cta");
    const enrollSection = document.getElementById("enroll");
    const finalCtaSection = document.getElementById("final-cta");

    if (!heroCta || !enrollSection) return;

    let heroOut = false;
    let enrollInView = false;
    let finalInView = false;

    const syncVisibility = () => {
      setVisible(heroOut && !enrollInView && !finalInView);
    };

    const heroObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        heroOut = !entry.isIntersecting && entry.boundingClientRect.top < 0;
        syncVisibility();
      },
      { threshold: 0 }
    );

    const enrollObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        enrollInView = entry.isIntersecting;
        syncVisibility();
      },
      { threshold: 0.1 }
    );

    const finalObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        finalInView = entry.isIntersecting;
        syncVisibility();
      },
      { threshold: 0.1 }
    );

    heroObserver.observe(heroCta);
    enrollObserver.observe(enrollSection);
    if (finalCtaSection) {
      finalObserver.observe(finalCtaSection);
    }

    return () => {
      heroObserver.disconnect();
      enrollObserver.disconnect();
      finalObserver.disconnect();
    };
  }, []);

  return (
    <div
      aria-hidden={!visible}
      className={`sm:hidden fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/95 backdrop-blur-md px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] transition-transform duration-300 ${
        visible ? "translate-y-0 pointer-events-auto" : "translate-y-full pointer-events-none"
      }`}
    >
      <Link
        href="#enroll"
        tabIndex={visible ? 0 : -1}
        onClick={() =>
          trackEvent("nav_cta_click", { section: "mobile_sticky_cta" })
        }
        className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-5 bg-primary hover:bg-primary-hover text-dark-text font-mono text-[12px] font-semibold tracking-[0.1em] uppercase rounded-[4px] transition-colors"
      >
        <span>JOIN THE WORKSHOP</span>
        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
      </Link>
    </div>
  );
}
