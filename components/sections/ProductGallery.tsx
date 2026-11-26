"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { workshopConfig, type ProductCategoryEntry } from "@/config/workshop";
import {
  MOTION_EASE,
  prefersReducedMotion,
  registerMotionPlugins,
} from "@/lib/animations";

function GalleryCard({
  item,
  aspectClass,
}: {
  item: ProductCategoryEntry;
  aspectClass: string;
}) {
  return (
    <article className="gallery-card group flex flex-col justify-between border border-border bg-surface-secondary rounded-[6px] overflow-hidden h-full">
      <div className={`relative w-full overflow-hidden bg-surface ${aspectClass}`}>
        <Image
          src={item.imageSrc}
          alt={item.imageAlt}
          fill
          sizes="(max-width: 768px) 84vw, (max-width: 1200px) 50vw, 42vw"
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/85 via-transparent to-transparent"
        />
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] tracking-[0.14em] uppercase bg-background/85 backdrop-blur-sm border border-border px-2.5 py-1 rounded-[4px] text-primary">
            {item.index} · {item.subtitle}
          </span>
        </div>
      </div>

      <div className="p-5 sm:p-6 flex flex-col justify-between flex-1 gap-4">
        <div>
          <h3 className="font-display text-[22px] sm:text-[24px] font-semibold tracking-[-0.025em] leading-[1.15] text-foreground">
            {item.title}
          </h3>
          <p className="mt-2.5 text-[14px] sm:text-[15px] leading-[1.65] text-muted">
            {item.description}
          </p>
        </div>
        <p className="pt-3.5 border-t border-border/80 font-mono text-[11px] leading-[1.55] text-foreground/80">
          {item.customerNeedAngle}
        </p>
      </div>
    </article>
  );
}

export function ProductGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const items = workshopConfig.productCategories;

  useEffect(() => {
    if (prefersReducedMotion()) return;
    registerMotionPlugins();

    const ctx = gsap.context(() => {
      gsap.from(".gallery-card", {
        y: 26,
        opacity: 0,
        duration: 0.65,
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
      aria-label="Product possibilities gallery"
      className="bg-background py-20 sm:py-24 lg:py-32 border-b border-border"
    >
      <div className="site-container">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 lg:mb-16">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-primary mb-4">
              WHAT CAN YOU ACTUALLY MAKE?
            </p>
            <h2 className="font-display font-bold uppercase tracking-[-0.035em] leading-[0.98] text-[clamp(32px,4.8vw,66px)] text-foreground">
              ONE TECHNOLOGY.
              <br />
              <span className="text-primary">ENDLESS DIRECTIONS TO EXPLORE.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] sm:text-[16px] leading-[1.68] text-muted">
              Real product opportunities come from solving specific customer needs—improving workspace ergonomics, ambient interiors, or prototyping turnaround—not merely copying whatever file is trending this week.
            </p>
          </div>
        </div>

        {/* Mobile Native Horizontal Snap Gallery */}
        <div className="md:hidden -mx-5 px-5 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4">
          {items.map((item) => (
            <div key={item.id} className="w-[84vw] max-w-[340px] shrink-0 snap-start">
              <GalleryCard item={item} aspectClass="aspect-[4/3]" />
            </div>
          ))}
        </div>
        <p className="md:hidden mt-2 font-mono text-[10px] tracking-[0.14em] uppercase text-muted">
          SWIPE HORIZONTALLY TO EXPLORE ALL 07 CATEGORIES →
        </p>

        {/* Desktop Asymmetric Editorial Catalogue Grid */}
        <div className="hidden md:grid grid-cols-12 gap-5 lg:gap-6">
          {/* Row 1: 7 / 5 asymmetric feature */}
          <div className="col-span-12 md:col-span-7">
            <GalleryCard item={items[0]} aspectClass="aspect-[16/10]" />
          </div>
          <div className="col-span-12 md:col-span-5">
            <GalleryCard item={items[1]} aspectClass="aspect-[4/3]" />
          </div>

          {/* Row 2: 4 / 4 / 4 staggered heights via padding offset on center item */}
          <div className="col-span-12 md:col-span-4">
            <GalleryCard item={items[2]} aspectClass="aspect-[4/3]" />
          </div>
          <div className="col-span-12 md:col-span-4 lg:pt-8">
            <GalleryCard item={items[3]} aspectClass="aspect-[4/3]" />
          </div>
          <div className="col-span-12 md:col-span-4">
            <GalleryCard item={items[4]} aspectClass="aspect-[4/3]" />
          </div>

          {/* Row 3: 5 / 7 reverse asymmetric spread */}
          <div className="col-span-12 md:col-span-5">
            <GalleryCard item={items[5]} aspectClass="aspect-[4/3]" />
          </div>
          <div className="col-span-12 md:col-span-7">
            <GalleryCard item={items[6]} aspectClass="aspect-[16/10]" />
          </div>
        </div>
      </div>
    </section>
  );
}
