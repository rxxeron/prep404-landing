"use client";

import { useId, useState } from "react";
import { usePrefs } from "./Prefs";
import copy from "./landing-copy.json";

export default function FaqSection({ paymentsClosed = false }: { paymentsClosed?: boolean }) {
  const { t } = usePrefs();
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();

  return (
    <div className="space-y-3">
      {copy.faqs.map((f, i) => {
        const isOpen = open === i;
        const panel = `${base}-p${i}`;
        return (
          <div
            key={f.q.en}
            className={`rounded-2xl border bg-surface transition-colors ${isOpen ? "border-orange" : "border-line"}`}
          >
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panel}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-display text-base font-semibold text-ink md:text-lg"
              >
                {t(f.q)}
                <span aria-hidden className="text-2xl leading-none text-accent">
                  {isOpen ? "–" : "+"}
                </span>
              </button>
            </h3>
            <div id={panel} hidden={!isOpen} className="px-6 pb-5 text-sm leading-relaxed text-ink-2 md:text-base">
              {t(paymentsClosed && "whenClosed" in f && f.whenClosed ? f.whenClosed : f.a)}
            </div>
          </div>
        );
      })}
    </div>
  );
}
