"use client";

import { usePrefs } from "./Prefs";

type L = { en: string; bn: string };

const bnDigits = (s: string) => s.replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[+d]);

/** Days, hours, minutes and seconds of `left` milliseconds. */
export default function Countdown({ left, label }: { left: number; label: L }) {
  const { lang, t } = usePrefs();
  const s = Math.max(0, Math.floor(left / 1000));
  const parts = [
    { v: Math.floor(s / 86400), l: { en: "days", bn: "দিন" } },
    { v: Math.floor(s / 3600) % 24, l: { en: "hrs", bn: "ঘণ্টা" } },
    { v: Math.floor(s / 60) % 60, l: { en: "min", bn: "মিনিট" } },
    { v: s % 60, l: { en: "sec", bn: "সেকেন্ড" } },
  ];

  return (
    <div role="timer" aria-label={t(label)} className="flex gap-2 sm:gap-3">
      {parts.map((p) => {
        const n = String(p.v).padStart(2, "0");
        return (
          <div key={p.l.en} className="w-[72px] rounded-2xl bg-white/8 px-2 py-3 text-center ring-1 ring-white/15 sm:w-[88px]">
            <div className="font-display text-3xl font-bold tabular-nums text-white sm:text-[34px]" aria-hidden={p.l.en === "sec"}>
              {lang === "bn" ? bnDigits(n) : n}
            </div>
            <div className="mt-1 text-xs text-cream/80">{t(p.l)}</div>
          </div>
        );
      })}
    </div>
  );
}
