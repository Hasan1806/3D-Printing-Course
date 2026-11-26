"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, Calendar, Globe, Layers } from "lucide-react";
import { workshopConfig } from "@/config/workshop";
import { trackEvent } from "@/lib/analytics";

export function WorkshopDetails() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackedRef = useRef(false);
  const { enrollment } = workshopConfig;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !trackedRef.current) {
          trackedRef.current = true;
          trackEvent("enrollment_section_view", { section: "workshop_details" });
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const scheduleParts = [
    enrollment.schedule.date,
    enrollment.schedule.time && enrollment.schedule.timeZone
      ? `${enrollment.schedule.time} (${enrollment.schedule.timeZone})`
      : enrollment.schedule.time,
    enrollment.schedule.duration,
    enrollment.schedule.sessionStructure,
  ].filter(Boolean);

  const deliveryParts = [
    enrollment.delivery.platform,
    enrollment.delivery.accessProcess,
    enrollment.delivery.replayAvailability,
  ].filter(Boolean);

  return (
    <section
      ref={sectionRef}
      id="enroll"
      aria-label="Workshop details and enrollment"
      className="bg-background py-20 sm:py-24 lg:py-32 border-b border-border"
    >
      <div className="site-container">
        {/* Heading */}
        <div className="max-w-[780px] mb-12 lg:mb-14">
          <p className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-primary mb-4">
            {enrollment.eyebrow}
          </p>
          <h2 className="font-display font-bold uppercase tracking-[-0.035em] leading-[0.98] text-[clamp(32px,4.6vw,62px)] text-foreground">
            WHAT. WHEN. WHERE.
            <br />
            <span className="text-primary">CONFIRMED DETAILS ONLY.</span>
          </h2>
        </div>

        {/* WHAT / WHEN / WHERE 3-column architectural bar */}
        <div className="grid grid-cols-1 lg:grid-cols-3 border border-border rounded-[6px] overflow-hidden bg-border gap-[1px]">
          <article className="bg-surface-secondary p-7 sm:p-8 flex flex-col justify-between gap-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-primary">
                01 · WHAT
              </span>
              <Layers className="w-4 h-4 text-primary" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display text-[22px] sm:text-[24px] font-semibold tracking-[-0.02em] text-foreground">
                {workshopConfig.brand.productName}
              </h3>
              <p className="mt-2.5 text-[14px] sm:text-[15px] leading-[1.68] text-muted">
                {enrollment.whatDescription}
              </p>
            </div>
          </article>

          <article className="bg-surface-secondary p-7 sm:p-8 flex flex-col justify-between gap-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-primary">
                02 · WHEN
              </span>
              <Calendar className="w-4 h-4 text-primary" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display text-[22px] sm:text-[24px] font-semibold tracking-[-0.02em] text-foreground">
                {enrollment.schedule.confirmed && scheduleParts.length > 0
                  ? "Confirmed Schedule"
                  : "Schedule Confirming Soon"}
              </h3>
              {enrollment.schedule.confirmed && scheduleParts.length > 0 ? (
                <ul className="mt-2.5 space-y-1.5 text-[14px] sm:text-[15px] text-foreground/90">
                  {scheduleParts.map((part) => (
                    <li key={part}>{part}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2.5 text-[14px] sm:text-[15px] leading-[1.68] text-muted">
                  Exact date, time zone, duration, and session schedule are published here once the upcoming cohort window is locked.
                </p>
              )}
            </div>
          </article>

          <article className="bg-surface-secondary p-7 sm:p-8 flex flex-col justify-between gap-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-primary">
                03 · WHERE
              </span>
              <Globe className="w-4 h-4 text-primary" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display text-[22px] sm:text-[24px] font-semibold tracking-[-0.02em] text-foreground">
                {enrollment.delivery.confirmed && deliveryParts.length > 0
                  ? "Online Workshop Access"
                  : "Online Format · Access Pending"}
              </h3>
              {enrollment.delivery.confirmed && deliveryParts.length > 0 ? (
                <ul className="mt-2.5 space-y-1.5 text-[14px] sm:text-[15px] text-foreground/90">
                  {deliveryParts.map((part) => (
                    <li key={part}>{part}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2.5 text-[14px] sm:text-[15px] leading-[1.68] text-muted">
                  Live online delivery. Exact platform instructions, joining link workflow, and replay access terms will be shown prior to payment.
                </p>
              )}
            </div>
          </article>
        </div>

        {/* Enrollment & Confirmed Inclusions Panel */}
        <div className="mt-6 border border-border bg-surface p-7 sm:p-10 rounded-[6px] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-primary block">
              ENROLLMENT STATUS
            </span>

            {enrollment.pricing.confirmed && enrollment.pricing.amount ? (
              <div className="flex flex-wrap items-baseline gap-4">
                <p className="font-display text-[44px] sm:text-[56px] font-bold tracking-[-0.04em] leading-none text-primary">
                  {enrollment.pricing.amount}
                </p>
                {enrollment.pricing.currencyNote ? (
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                    {enrollment.pricing.currencyNote}
                  </span>
                ) : null}
              </div>
            ) : (
              <h3 className="font-display text-[28px] sm:text-[34px] font-bold tracking-[-0.03em] leading-[1.12] text-foreground">
                Next Cohort Details Being Finalized
              </h3>
            )}

            <p className="text-[15px] leading-[1.68] text-muted max-w-[600px]">
              {enrollment.pricing.confirmed
                ? "All confirmed inclusions, replay availability, and applicable refund terms are displayed transparently below before checkout."
                : enrollment.pendingNotice}
            </p>

            {/* Conditionally render confirmed inclusions, support, bonuses, refund terms only when configured */}
            {enrollment.inclusionsConfirmed &&
            enrollment.confirmedInclusions.length > 0 ? (
              <ul className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {enrollment.confirmedInclusions.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-[14px] text-foreground/90"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : null}

            {enrollment.supportAvailability ? (
              <p className="text-[14px] text-foreground/90">
                <strong className="font-mono text-[11px] tracking-[0.12em] uppercase text-primary mr-2">
                  Support:
                </strong>
                {enrollment.supportAvailability}
              </p>
            ) : null}

            {enrollment.genuineBonuses.length > 0 ? (
              <p className="text-[14px] text-foreground/90">
                <strong className="font-mono text-[11px] tracking-[0.12em] uppercase text-primary mr-2">
                  Included Resources:
                </strong>
                {enrollment.genuineBonuses.join(" · ")}
              </p>
            ) : null}

            {enrollment.refundOrCancellationTerms ? (
              <p className="text-[13px] text-muted">
                {enrollment.refundOrCancellationTerms}
              </p>
            ) : null}
          </div>

          {/* Primary Enrollment / Inquiry Action */}
          <div className="lg:col-span-5 lg:pl-8 lg:border-l border-border flex flex-col gap-4">
            {enrollment.checkoutUrl ? (
              <a
                href={enrollment.checkoutUrl}
                onClick={() =>
                  trackEvent("checkout_cta_click", {
                    label: "checkout",
                    section: "workshop_details",
                  })
                }
                className="w-full inline-flex items-center justify-center gap-3 min-h-[54px] px-7 bg-primary hover:bg-primary-hover text-dark-text font-mono text-[12px] font-semibold tracking-[0.1em] uppercase rounded-[4px] transition-colors"
              >
                <span>JOIN THE WORKSHOP</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            ) : (
              <Link
                href="/contact"
                onClick={() =>
                  trackEvent("checkout_cta_click", {
                    label: "cohort_inquiry",
                    section: "workshop_details",
                  })
                }
                className="w-full inline-flex items-center justify-center gap-3 min-h-[54px] px-7 bg-primary hover:bg-primary-hover text-dark-text font-mono text-[12px] font-semibold tracking-[0.1em] uppercase rounded-[4px] transition-colors"
              >
                <span>REQUEST NEXT COHORT DETAILS</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            )}

            <p className="font-mono text-[10px] leading-[1.6] tracking-[0.06em] uppercase text-muted">
              No fabricated discounts, artificial countdowns, or unconfirmed seat promises.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
