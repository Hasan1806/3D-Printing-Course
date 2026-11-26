"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { workshopConfig } from "@/config/workshop";
import { trackEvent } from "@/lib/analytics";

export function Curriculum() {
  const modules = workshopConfig.curriculum;
  const [openId, setOpenId] = useState<string>(modules[0].id);

  const activeIndex = Math.max(
    0,
    modules.findIndex((m) => m.id === openId)
  );
  const progressPercent = ((activeIndex + 1) / modules.length) * 100;

  const handleToggle = (id: string) => {
    setOpenId((prev) => {
      const next = prev === id ? "" : id;
      trackEvent("curriculum_module_toggle", {
        label: id,
        section: "curriculum",
        metadata: { expanded: next === id },
      });
      return next;
    });
  };

  return (
    <section
      id="curriculum"
      aria-label="Workshop curriculum"
      className="bg-background py-20 sm:py-24 lg:py-32 border-b border-border"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Introductory Column + Animated Progress Indicator */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div>
              <p className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-primary mb-4">
                WORKSHOP CURRICULUM
              </p>
              <h2 className="font-display font-bold uppercase tracking-[-0.035em] leading-[0.98] text-[clamp(32px,4.4vw,60px)] text-foreground">
                FROM CURIOUS
                <br />
                BEGINNER
                <br />
                <span className="text-primary">TO CONFIDENT CREATOR.</span>
              </h2>
            </div>

            <p className="text-[15px] sm:text-[16px] leading-[1.68] text-muted max-w-[440px]">
              Five connected modules bridging technical fluency with commercial thinking—from picking a sensible starter printer to finding customers.
            </p>

            {/* Module Sequence Progress Indicator */}
            <div className="border border-border bg-surface-secondary p-5 rounded-[6px] space-y-3.5 max-w-[420px]">
              <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.14em] uppercase">
                <span className="text-muted">PROPOSED SEQUENCE</span>
                <span className="text-primary">
                  {String(activeIndex + 1).padStart(2, "0")} / 0{modules.length}
                </span>
              </div>
              <div className="h-[3px] w-full bg-border overflow-hidden rounded-[2px]">
                <div
                  className="h-full bg-primary transition-all duration-500 ease-out"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <p className="font-mono text-[10px] leading-[1.6] text-muted">
                Structured as five thematic modules, not five separate workshop dates. Exact live-session vs extended-course coverage is confirmed prior to enrollment.
              </p>
            </div>
          </div>

          {/* Right Column: Expandable Module Rows */}
          <div className="lg:col-span-7 border-t border-border">
            {modules.map((mod, idx) => {
              const isOpen = openId === mod.id;
              const panelId = `curriculum-panel-${mod.id}`;
              const buttonId = `curriculum-btn-${mod.id}`;

              return (
                <div
                  key={mod.id}
                  className={`border-b border-border transition-colors ${
                    isOpen ? "bg-surface-secondary/70" : "bg-transparent"
                  }`}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => handleToggle(mod.id)}
                      className="w-full py-6 sm:py-7 px-3 sm:px-5 flex items-start justify-between gap-4 text-left min-h-[64px] hover:bg-surface-secondary/50 transition-colors"
                    >
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-primary">
                            {mod.number}
                          </span>
                          <span className="text-border" aria-hidden="true">
                            /
                          </span>
                          <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-muted">
                            {mod.eyebrow}
                          </span>
                        </div>
                        <span className="block font-display text-[22px] sm:text-[28px] font-semibold tracking-[-0.025em] leading-[1.15] text-foreground">
                          {mod.title}
                        </span>
                      </div>

                      <span
                        className={`mt-1 shrink-0 w-9 h-9 rounded-[4px] border flex items-center justify-center transition-all duration-300 ${
                          isOpen
                            ? "border-primary bg-primary text-dark-text rotate-180"
                            : "border-border bg-surface text-foreground"
                        }`}
                        aria-hidden="true"
                      >
                        <ChevronDown className="w-4 h-4" />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    hidden={!isOpen}
                    className="px-3 sm:px-5 pb-7 pt-1"
                  >
                    <p className="text-[15px] leading-[1.68] text-muted max-w-[600px] mb-5">
                      {mod.summary}
                    </p>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {mod.topics.map((topic) => (
                        <li
                          key={topic}
                          className="flex items-center gap-2.5 border border-border/80 bg-background/80 px-3.5 py-2.5 rounded-[4px] text-[14px] text-foreground/90"
                        >
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"
                            aria-hidden="true"
                          />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="mt-4 font-mono text-[10px] tracking-[0.06em] uppercase text-muted">
                      0{idx + 1} · {mod.scopeNote}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
