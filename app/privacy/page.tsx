import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { workshopConfig } from "@/config/workshop";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy notice and pre-launch compliance checklist for ${workshopConfig.brand.primary} (${workshopConfig.brand.productName}).`,
};

export default function PrivacyPage() {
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
            LEGAL & COMPLIANCE NOTICE
          </p>
          <h1 className="font-display text-[36px] sm:text-[52px] font-bold uppercase tracking-[-0.035em] leading-[1.02] text-foreground">
            Privacy Policy
            <br />
            Pre-Launch Status
          </h1>

          <div className="mt-8 border border-border bg-surface-secondary rounded-[6px] p-6 sm:p-8 space-y-6 text-[15px] leading-[1.7] text-muted">
            <p className="text-foreground">
              This page is a transparent pre-launch placeholder rather than a finalized legal privacy policy. Third-party analytics pixels, advertising trackers, and payment scripts are intentionally inactive on this website until approved legal terms are published.
            </p>

            <div className="border-t border-border pt-5 space-y-3">
              <h2 className="font-display text-[20px] font-semibold text-foreground">
                Required Disclosures Before Public Launch
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>Registered legal entity name and operating address associated with {workshopConfig.brand.associatedBusiness}.</li>
                <li>Official privacy contact email address and grievance officer details (as applicable).</li>
                <li>Exact categories of personal data collected during checkout or cohort registration.</li>
                <li>Named payment processor, email/CRM provider, and online workshop delivery platform disclosures.</li>
                <li>Cookie consent configuration prior to enabling any third-party analytics.</li>
              </ul>
            </div>

            <div className="border-t border-border pt-5">
              <Link
                href="/contact"
                className="font-mono text-[11px] uppercase tracking-[0.12em] text-primary hover:underline"
              >
                Visit Contact & Inquiry Status →
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
