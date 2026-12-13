"use client";

import { useEffect, useState } from "react";
import { usePrefs } from "./Prefs";

/** Next Friday 21:00 Dhaka time (UTC+6). */
function nextFriday9pm(now: Date) {
  const dhaka = new Date(now.getTime() + 6 * 3600_000);
  const target = new Date(Date.UTC(dhaka.getUTCFullYear(), dhaka.getUTCMonth(), dhaka.getUTCDate(), 21));
  let add = (5 - dhaka.getUTCDay() + 7) % 7;
  if (add === 0 && dhaka.getTime() >= target.getTime()) add = 7;
  target.setUTCDate(target.getUTCDate() + add);
  return target.getTime() - 6 * 3600_000;
}

const bnDigits = (s: string) => s.replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[+d]);

export default function Countdown() {
  const { lang, t } = usePrefs();
  // Static Figma values until mounted, so the static export matches the first client render.
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    let target = nextFriday9pm(new Date());
    const tick = () => {
      const now = Date.now();
      if (now >= target) target = nextFriday9pm(new Date(now + 1000));
      setLeft(Math.max(0, target - now));
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const s = left === null ? null : Math.floor(left / 1000);
  const parts = [
    { v: s === null ? 2 : Math.floor(s / 86400), l: { en: "days", bn: "দিন" } },
    { v: s === null ? 14 : Math.floor(s / 3600) % 24, l: { en: "hrs", bn: "ঘণ্টা" } },
    { v: s === null ? 33 : Math.floor(s / 60) % 60, l: { en: "min", bn: "মিনিট" } },
    { v: s === null ? 9 : s % 60, l: { en: "sec", bn: "সেকেন্ড" } },
  ];

  return (
    <div role="timer" aria-label={t({ en: "Time until the next live mock", bn: "পরের লাইভ মকের বাকি সময়" })} className="flex gap-2 sm:gap-3">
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
