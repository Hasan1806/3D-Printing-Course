import Link from "next/link";
import { workshopConfig } from "@/config/workshop";

export function Footer() {
  return (
    <footer className="bg-background border-t border-border text-muted pb-24 sm:pb-14 pt-14 sm:pt-16">
      <div className="site-container">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-border">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div>
              <p className="font-display text-[18px] font-bold tracking-[0.09em] uppercase text-foreground">
                MAKE <span className="text-primary">THE FUTURE</span>
              </p>
              <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-primary mt-1">
                {workshopConfig.brand.supporting} · {workshopConfig.brand.associatedBusiness}
              </p>
            </div>
            <p className="text-[14px] leading-[1.65] max-w-[400px]">
              {workshopConfig.brand.productName} — helping creators, aspiring entrepreneurs, and builders move from digital curiosity to physical products and real business models.
            </p>
            <p className="font-mono text-[11px] tracking-[0.12em] uppercase text-foreground/75">
              {workshopConfig.brand.narrative}
            </p>
          </div>

          {/* Workshop Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-foreground">
              Workshop Sections
            </h2>
            <ul className="space-y-2.5 text-[14px]">
              {workshopConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-primary transition-colors inline-block py-0.5"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="#enroll"
                  className="hover:text-primary transition-colors inline-block py-0.5"
                >
                  Workshop Details & Enrollment
                </Link>
              </li>
              <li>
                <Link
                  href="#faq"
                  className="hover:text-primary transition-colors inline-block py-0.5"
                >
                  Frequently Asked Questions
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Contact */}
          <div className="md:col-span-4 space-y-3">
            <h2 className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-foreground">
              Information & Policies
            </h2>
            <ul className="space-y-2.5 text-[14px]">
              <li>
                <Link
                  href="/contact"
                  className="hover:text-primary transition-colors inline-block py-0.5"
                >
                  Contact & Cohort Inquiry
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="hover:text-primary transition-colors inline-block py-0.5"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="hover:text-primary transition-colors inline-block py-0.5"
                >
                  Terms & Conditions
                </Link>
              </li>
            </ul>

            {workshopConfig.legal.socialLinks.length > 0 ? (
              <div className="pt-2 flex flex-wrap gap-4">
                {workshopConfig.legal.socialLinks.map((social) => (
                  <a
                    key={social.href}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[11px] uppercase tracking-[0.1em] hover:text-primary transition-colors"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        {/* Bottom Disclaimer & Copyright */}
        <div className="pt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-[12px] leading-[1.6]">
          <p className="max-w-[760px] text-muted">
            {workshopConfig.legal.businessOutcomeDisclaimer}
          </p>
          <p className="font-mono text-[11px] tracking-[0.08em] uppercase text-foreground/75 shrink-0">
            © {workshopConfig.brand.copyrightYear} {workshopConfig.brand.primary} · {workshopConfig.brand.supporting} · {workshopConfig.brand.associatedBusiness}
          </p>
        </div>
      </div>
    </footer>
  );
}
