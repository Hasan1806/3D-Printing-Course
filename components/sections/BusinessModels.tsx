"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { workshopConfig } from "@/config/workshop";

export function BusinessModels() {
  const models = workshopConfig.businessModels;
  const [activeIndex, setActiveIndex] = useState(0);
  const itemRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    const elements = itemRefs.current.filter(
      (el): el is HTMLElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-model-index"));
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        });
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: 0.1,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const activeModel = models[activeIndex] ?? models[0];

  return (
    <section
      id="business-models"
      aria-label="Six 3D printing business directions"
      className="bg-surface-secondary py-20 sm:py-24 lg:py-32 border-b border-border"
    >
      <div className="site-container">
        {/* Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 lg:mb-16">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-primary mb-4">
              SIX BUSINESS MODELS
            </p>
            <h2 className="font-display font-bold uppercase tracking-[-0.035em] leading-[0.98] text-[clamp(32px,4.8vw,66px)] text-foreground">
              ONE MACHINE.
              <br />
              <span className="text-primary">A WORLD OF BUSINESS DIRECTIONS.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] sm:text-[16px] leading-[1.68] text-muted">
              You don&apos;t have to force every idea into an ecommerce brand. Explore six distinct commercial paths and align with the one that fits your skills and buyers.
            </p>
          </div>
        </div>

        {/* Desktop: Sticky Visual Left + Scrolling Numbered Models Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Desktop Sticky Visual */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[6px] border border-border bg-background">
              {models.map((model, idx) => (
                <div
                  key={model.id}
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    idx === activeIndex
                      ? "opacity-100 pointer-events-auto"
                      : "opacity-0 pointer-events-none"
                  }`}
                >
                  <Image
                    src={model.imageSrc}
                    alt={model.imageAlt}
                    fill
                    sizes="40vw"
                    className="object-cover object-center"
                  />
                </div>
              ))}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/95 via-background/20 to-transparent"
              />
              <div className="absolute inset-x-5 bottom-5 border-t border-foreground/20 pt-4">
                <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-primary block">
                  {activeModel.index} — {activeModel.label}
                </span>
                <p className="font-display text-[24px] font-semibold tracking-[-0.02em] text-foreground mt-1.5">
                  {activeModel.title}
                </p>
              </div>
            </div>
          </div>

          {/* All 6 Numbered Editorial Directions (Always Readable) */}
          <div className="lg:col-span-7 border-t border-border">
            {models.map((model, idx) => {
              const isActive = idx === activeIndex;
              return (
                <article
                  key={model.id}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  data-model-index={idx}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  className={`py-8 sm:py-10 border-b border-border transition-colors ${
                    isActive ? "bg-background/50" : "bg-transparent"
                  }`}
                >
                  {/* Mobile Separate Visual */}
                  <div className="lg:hidden relative aspect-[16/10] w-full overflow-hidden rounded-[6px] border border-border mb-5">
                    <Image
                      src={model.imageSrc}
                      alt={model.imageAlt}
                      fill
                      sizes="100vw"
                      className="object-cover object-center"
                    />
                  </div>

                  <div className="px-2 sm:px-4 grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
                    <div className="sm:col-span-2">
                      <span
                        className={`font-mono text-[13px] font-semibold tracking-[0.14em] transition-colors ${
                          isActive ? "text-primary" : "text-muted"
                        }`}
                      >
                        {model.index}
                      </span>
                    </div>
                    <div className="sm:col-span-10">
                      <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-primary mb-2">
                        {model.index} — {model.label}
                      </p>
                      <h3 className="font-display text-[26px] sm:text-[32px] font-bold tracking-[-0.03em] leading-[1.08] text-foreground">
                        {model.title}
                      </h3>
                      <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.68] text-muted max-w-[540px]">
                        {model.description}
                      </p>
                      <ul className="mt-4 space-y-2 border-l border-border pl-4">
                        {model.focusPoints.map((point) => (
                          <li
                            key={point}
                            className="text-[13px] sm:text-[14px] leading-[1.55] text-foreground/85"
                          >
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
