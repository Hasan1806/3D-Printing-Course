"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { workshopConfig } from "@/config/workshop";

export function FAQ() {
  const [openId, setOpenId] = useState<string>(workshopConfig.faqs[0].id);

  return (
    <section
      id="faq"
      aria-label="Frequently asked questions"
      className="bg-surface-secondary py-20 sm:py-24 lg:py-32 border-b border-border"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <p className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-primary mb-4">
              FREQUENTLY ASKED QUESTIONS
            </p>
            <h2 className="font-display font-bold uppercase tracking-[-0.035em] leading-[0.98] text-[clamp(32px,4.2vw,54px)] text-foreground">
              BEFORE YOU
              <br />
              <span className="text-primary">TAKE YOUR FIRST STEP.</span>
            </h2>
            <p className="mt-4 text-[15px] leading-[1.68] text-muted">
              Straightforward answers covering prerequisites, machines, materials, startup budgets, and commercial expectations.
            </p>
          </div>

          <div className="lg:col-span-8 border-t border-border">
            {workshopConfig.faqs.map((faq) => {
              const isOpen = openId === faq.id;
              const panelId = `faq-panel-${faq.id}`;
              const buttonId = `faq-btn-${faq.id}`;

              return (
                <div key={faq.id} className="border-b border-border">
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? "" : faq.id)}
                      className="w-full py-6 px-2 flex items-center justify-between gap-6 text-left min-h-[60px] group"
                    >
                      <span className="font-display text-[19px] sm:text-[22px] font-medium tracking-[-0.02em] leading-[1.3] text-foreground group-hover:text-primary transition-colors">
                        {faq.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className="shrink-0 w-9 h-9 rounded-[4px] border border-border flex items-center justify-center text-foreground group-hover:border-primary/60 transition-colors"
                      >
                        {isOpen ? (
                          <Minus className="w-4 h-4 text-primary" />
                        ) : (
                          <Plus className="w-4 h-4" />
                        )}
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    hidden={!isOpen}
                    className="px-2 pb-6 pr-12"
                  >
                    <p className="text-[15px] leading-[1.7] text-muted max-w-[660px]">
                      {faq.answer}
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
