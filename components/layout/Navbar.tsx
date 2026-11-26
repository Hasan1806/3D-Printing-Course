"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { workshopConfig } from "@/config/workshop";
import { trackEvent } from "@/lib/analytics";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    const focusTimer = window.setTimeout(() => {
      firstMobileLinkRef.current?.focus();
    }, 60);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [menuOpen]);

  const handleNavCta = () => {
    setMenuOpen(false);
    trackEvent("nav_cta_click", { section: "navbar" });
  };

  return (
    <>
      {/* Slim electric lime announcement bar */}
      <div className="bg-primary text-dark-text min-h-[32px] px-4 py-1.5 flex items-center justify-center border-b border-dark-text/15">
        <p className="font-mono text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] uppercase text-center leading-tight">
          {workshopConfig.brand.announcement}
        </p>
      </div>

      {/* Sticky Carbon-Black Navigation */}
      <header
        className={`sticky top-0 z-40 transition-colors duration-300 border-b ${
          scrolled
            ? "bg-background/95 backdrop-blur-md border-border"
            : "bg-background/85 backdrop-blur-sm border-border/60"
        }`}
      >
        <div className="site-container h-[64px] flex items-center justify-between gap-6">
          {/* Brand Wordmark */}
          <Link
            href="/"
            className="group flex flex-col justify-center shrink-0"
            aria-label={`${workshopConfig.brand.primary} — ${workshopConfig.brand.productName}`}
          >
            <span className="font-display text-[15px] sm:text-[16px] font-bold tracking-[0.09em] uppercase text-foreground leading-none">
              MAKE <span className="text-primary">THE FUTURE</span>
            </span>
            <span className="font-mono text-[10px] tracking-[0.1em] uppercase text-muted mt-1 leading-none">
              {workshopConfig.brand.productName}
            </span>
          </Link>

          {/* Desktop Center Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-8"
          >
            {workshopConfig.navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[13px] font-medium tracking-[0.01em] text-muted hover:text-foreground transition-colors py-2"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right CTA + Mobile Menu Button */}
          <div className="flex items-center gap-3">
            <Link
              href="#enroll"
              onClick={handleNavCta}
              className="hidden sm:inline-flex items-center justify-center gap-2 min-h-[44px] px-5 bg-primary hover:bg-primary-hover text-dark-text font-mono text-[11px] font-semibold tracking-[0.1em] uppercase rounded-[4px] transition-colors"
            >
              <span>JOIN THE WORKSHOP</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 border border-border bg-surface-secondary text-foreground rounded-[4px] hover:border-primary/60 transition-colors"
            >
              {menuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-navigation-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        hidden={!menuOpen}
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-200 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-background/95 backdrop-blur-md"
          onClick={() => setMenuOpen(false)}
        />
        <div className="relative h-full flex flex-col justify-between p-6 pt-8 pb-10">
          <div className="flex items-center justify-between border-b border-border pb-5">
            <div>
              <span className="font-display text-[15px] font-bold tracking-[0.09em] uppercase text-foreground block">
                MAKE <span className="text-primary">THE FUTURE</span>
              </span>
              <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-muted">
                {workshopConfig.brand.supporting} · {workshopConfig.brand.associatedBusiness}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                menuButtonRef.current?.focus();
              }}
              aria-label="Close navigation menu"
              className="inline-flex items-center justify-center w-11 h-11 border border-border bg-surface text-foreground rounded-[4px]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile primary navigation" className="flex flex-col gap-2 my-auto py-8">
            {workshopConfig.navigation.map((item, idx) => (
              <Link
                key={item.href}
                ref={idx === 0 ? firstMobileLinkRef : undefined}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between min-h-[56px] px-2 border-b border-border/70 font-display text-[26px] font-medium tracking-[-0.02em] text-foreground hover:text-primary transition-colors"
              >
                <span>{item.label}</span>
                <span className="font-mono text-[11px] text-muted">0{idx + 1}</span>
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-between min-h-[52px] px-2 border-b border-border/70 font-display text-[20px] font-medium text-muted hover:text-foreground transition-colors"
            >
              <span>Workshop Inquiries & Contact</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </nav>

          <div className="space-y-4">
            <Link
              href="#enroll"
              onClick={handleNavCta}
              className="w-full inline-flex items-center justify-center gap-2 min-h-[52px] px-6 bg-primary hover:bg-primary-hover text-dark-text font-mono text-[12px] font-semibold tracking-[0.1em] uppercase rounded-[4px] transition-colors"
            >
              <span>JOIN THE WORKSHOP</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <p className="font-mono text-[11px] tracking-[0.06em] uppercase text-muted text-center">
              {workshopConfig.brand.narrative}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
