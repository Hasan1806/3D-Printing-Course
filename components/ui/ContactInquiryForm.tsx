"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

interface ContactInquiryFormProps {
  contactEmail: string | null;
}

export function ContactInquiryForm({ contactEmail }: ContactInquiryFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [background, setBackground] = useState("Aspiring entrepreneur");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="border border-primary/40 bg-surface-secondary rounded-[6px] p-7 sm:p-9 space-y-4">
        <div className="flex items-center gap-3 text-primary">
          <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] font-semibold">
            INQUIRY DRAFT CAPTURED LOCALLY
          </span>
        </div>
        <h2 className="font-display text-[24px] font-semibold text-foreground">
          Thank you, {name}.
        </h2>
        <p className="text-[15px] leading-[1.68] text-muted">
          This site is in pre-launch configuration: no backend inbox or CRM endpoint is connected yet, so no external submission was transmitted. Once the official contact email or registration webhook is configured in{" "}
          <code className="font-mono text-[13px] text-foreground">config/workshop.ts</code>, cohort inquiries will route directly to the team.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="inline-flex items-center justify-center min-h-[44px] px-5 border border-border text-foreground font-mono text-[11px] uppercase tracking-[0.12em] rounded-[4px] hover:border-primary/60 transition-colors"
        >
          Edit Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-border bg-surface-secondary rounded-[6px] p-6 sm:p-8 space-y-5"
    >
      <div className="space-y-1.5">
        <label
          htmlFor="inquiry-name"
          className="block font-mono text-[11px] uppercase tracking-[0.14em] text-foreground"
        >
          Full Name
        </label>
        <input
          id="inquiry-name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className="w-full min-h-[46px] px-3.5 bg-background border border-border rounded-[4px] text-[15px] text-foreground placeholder:text-muted/60 focus:border-primary focus:outline-none"
        />
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="inquiry-email"
          className="block font-mono text-[11px] uppercase tracking-[0.14em] text-foreground"
        >
          Email Address
        </label>
        <input
          id="inquiry-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="w-full min-h-[46px] px-3.5 bg-background border border-border rounded-[4px] text-[15px] text-foreground placeholder:text-muted/60 focus:border-primary focus:outline-none"
        />
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="inquiry-track"
          className="block font-mono text-[11px] uppercase tracking-[0.14em] text-foreground"
        >
          Your Current Background
        </label>
        <select
          id="inquiry-track"
          value={background}
          onChange={(e) => setBackground(e.target.value)}
          className="w-full min-h-[46px] px-3.5 bg-background border border-border rounded-[4px] text-[15px] text-foreground focus:border-primary focus:outline-none"
        >
          <option value="Aspiring entrepreneur">Aspiring entrepreneur</option>
          <option value="Student or working professional">
            Student or working professional
          </option>
          <option value="Creator or designer">Creator or designer</option>
          <option value="Existing business owner">Existing business owner</option>
        </select>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="inquiry-notes"
          className="block font-mono text-[11px] uppercase tracking-[0.14em] text-foreground"
        >
          Questions About the Workshop (Optional)
        </label>
        <textarea
          id="inquiry-notes"
          rows={4}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Ask about machine setup, beginner suitability, or upcoming cohort timings..."
          className="w-full p-3.5 bg-background border border-border rounded-[4px] text-[15px] text-foreground placeholder:text-muted/60 focus:border-primary focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2.5 min-h-[50px] px-6 bg-primary hover:bg-primary-hover text-dark-text font-mono text-[12px] font-semibold tracking-[0.1em] uppercase rounded-[4px] transition-colors"
      >
        <span>PREPARE COHORT INQUIRY</span>
        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
      </button>

      <p className="font-mono text-[10px] leading-[1.6] uppercase tracking-[0.06em] text-muted">
        {contactEmail
          ? `Direct inquiries: ${contactEmail}`
          : "Official support email pending configuration in config/workshop.ts."}
      </p>
    </form>
  );
}
