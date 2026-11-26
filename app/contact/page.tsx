import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ContactInquiryForm } from "@/components/ui/ContactInquiryForm";
import { workshopConfig } from "@/config/workshop";

export const metadata: Metadata = {
  title: "Contact & Cohort Inquiry",
  description: `Ask questions or request confirmed upcoming cohort details for ${workshopConfig.brand.primary}.`,
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-background py-16 sm:py-24">
        <div className="site-container max-w-[1040px]">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-primary hover:underline mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Workshop Overview</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
                COHORT INQUIRIES
              </p>
              <h1 className="font-display text-[36px] sm:text-[50px] font-bold uppercase tracking-[-0.035em] leading-[1.0] text-foreground">
                ASK BEFORE
                <br />
                YOU STEP IN.
              </h1>
              <p className="text-[15px] sm:text-[16px] leading-[1.68] text-muted">
                Questions about beginner setup costs, machine choices, or upcoming online workshop dates? Prepare an inquiry here or check back once cohort registration opens.
              </p>

              <div className="border border-border bg-surface-secondary p-5 rounded-[6px] space-y-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-primary block">
                  ASSOCIATED STUDIO
                </span>
                <p className="font-display text-[18px] font-semibold text-foreground">
                  {workshopConfig.brand.primary} · {workshopConfig.brand.associatedBusiness}
                </p>
                <p className="text-[13px] text-muted">
                  {workshopConfig.brand.supporting} — {workshopConfig.brand.productName}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactInquiryForm contactEmail={workshopConfig.legal.contactEmail} />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
