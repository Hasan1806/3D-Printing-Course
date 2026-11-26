import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { workshopConfig } from "@/config/workshop";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Workshop terms notice and educational outcome disclaimer for ${workshopConfig.brand.primary}.`,
};

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-background py-16 sm:py-24">
        <div className="site-container max-w-[820px]">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-primary hover:underline mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Workshop Overview</span>
          </Link>

          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary mb-3">
            TERMS & EDUCATIONAL DISCLAIMER
          </p>
          <h1 className="font-display text-[36px] sm:text-[52px] font-bold uppercase tracking-[-0.035em] leading-[1.02] text-foreground">
            Terms &amp; Conditions
            <br />
            Pre-Launch Status
          </h1>

          <div className="mt-8 border border-border bg-surface-secondary rounded-[6px] p-6 sm:p-8 space-y-6 text-[15px] leading-[1.7] text-muted">
            <p className="text-foreground">
              Final commercial Terms &amp; Conditions, cancellation rules, and refund windows must be confirmed and published here before paid workshop checkout is enabled.
            </p>

            <div className="border-t border-border pt-5 space-y-3">
              <h2 className="font-display text-[20px] font-semibold text-foreground">
                Educational Purpose &amp; Business Outcome Disclaimer
              </h2>
              <p>
                {workshopConfig.legal.businessOutcomeDisclaimer}
              </p>
            </div>

            <div className="border-t border-border pt-5 space-y-3">
              <h2 className="font-display text-[20px] font-semibold text-foreground">
                Items To Confirm Before Opening Enrollment
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>Exact workshop ticket price, applicable taxes, and currency terms.</li>
                <li>Session date, timing, time zone, platform access rules, and replay duration.</li>
                <li>Explicit refund, rescheduling, and cancellation policy.</li>
                <li>Intellectual property terms for any workshop slides or reference templates.</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
