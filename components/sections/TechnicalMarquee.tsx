import { workshopConfig } from "@/config/workshop";

export function TechnicalMarquee() {
  const items = workshopConfig.marqueeItems;

  return (
    <div
      aria-label="Workshop process sequence"
      className="marquee-wrapper border-b border-border bg-surface-secondary py-4 overflow-hidden select-none"
    >
      {/* Animated marquee for motion-enabled viewports */}
      <div className="hidden motion-safe:flex w-max animate-marquee">
        {[0, 1].map((dup) => (
          <div
            key={dup}
            aria-hidden={dup === 1}
            className="flex items-center shrink-0"
          >
            {items.map((word) => (
              <div key={`${dup}-${word}`} className="flex items-center">
                <span className="font-mono text-[11px] sm:text-[12px] font-medium tracking-[0.22em] uppercase text-foreground/85 px-6 sm:px-10">
                  {word}
                </span>
                <span
                  aria-hidden="true"
                  className="text-primary font-mono text-[11px]"
                >
                  /
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Static accessible fallback for prefers-reduced-motion */}
      <div className="hidden motion-reduce:flex site-container flex-wrap items-center justify-between gap-4">
        {items.map((word, idx) => (
          <span
            key={word}
            className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-foreground/85"
          >
            {word}
            {idx < items.length - 1 ? (
              <span className="text-primary ml-4" aria-hidden="true">
                /
              </span>
            ) : null}
          </span>
        ))}
      </div>
    </div>
  );
}
