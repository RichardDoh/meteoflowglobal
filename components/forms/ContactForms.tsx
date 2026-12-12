"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { contactFields, contactPrefill, investmentFields, partnershipFields } from "@/components/forms/definitions";

type Kind = "general" | "partnership" | "investment";
const TABS: { id: Kind; label: string; intro: string }[] = [
  { id: "general", label: "General enquiry", intro: "Questions about MeteoFlow, our services or media enquiries." },
  { id: "partnership", label: "Strategic partnership", intro: "For institutions and organisations exploring collaboration." },
  { id: "investment", label: "Investment", intro: "For investors interested in MeteoFlow's long-term vision." },
];

/** One contact point with three enquiry types; ?enquiry=partnership|investment selects a tab. */
export function ContactForms() {
  const [kind, setKind] = useState<Kind>("general");
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const v = new URLSearchParams(window.location.search).get("enquiry");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time read of the URL after hydration
    if (v === "partnership" || v === "investment") setKind(v);
  }, []);

  function onKey(e: KeyboardEvent<HTMLButtonElement>, i: number) {
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    const n = (i + dir + TABS.length) % TABS.length;
    setKind(TABS[n]!.id);
    refs.current[n]?.focus();
  }

  const active = TABS.find((t) => t.id === kind)!;
  return (
    <div>
      <div role="tablist" aria-label="Type of enquiry" className="mb-3 flex flex-wrap gap-1 rounded-2xl border border-hairline bg-panel-2 p-1 sm:inline-flex sm:rounded-full">
        {TABS.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => { refs.current[i] = el; }}
            type="button"
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={kind === t.id}
            aria-controls={`panel-${t.id}`}
            tabIndex={kind === t.id ? 0 : -1}
            onKeyDown={(e) => onKey(e, i)}
            onClick={() => setKind(t.id)}
            className={`min-h-11 flex-1 rounded-full px-5 text-sm font-semibold transition-colors sm:flex-none ${kind === t.id ? "bg-panel text-link shadow-[var(--shadow-sm)]" : "text-muted hover:text-text"}`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <p className="mb-6 text-muted">{active.intro}</p>
      <div role="tabpanel" id={`panel-${kind}`} aria-labelledby={`tab-${kind}`}>
        {kind === "general" ? (
          <EnquiryForm key="general" kind="contact" fields={contactFields} prefill={contactPrefill} submitLabel="Send message" event="Contact submitted" />
        ) : kind === "partnership" ? (
          <EnquiryForm key="partnership" kind="partnership" fields={partnershipFields} fixed={{ enquiryType: "Strategic partnership" }} submitLabel="Submit partnership enquiry" event="Partnership enquiry submitted" />
        ) : (
          <EnquiryForm key="investment" kind="partnership" fields={investmentFields} fixed={{ enquiryType: "Investment", partnershipInterest: "Investment", requirements: "" }} submitLabel="Submit investment enquiry" event="Investment enquiry submitted" />
        )}
      </div>
    </div>
  );
}
