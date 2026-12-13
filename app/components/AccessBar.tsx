"use client";

import { usePrefs, type Size } from "./Prefs";

const sizes: Size[] = ["md", "lg", "xl"];

/** Floating accessibility bar, bottom-right (W0 "Access bar — pinned on every surface"). */
export default function AccessBar() {
  const { lang, size, theme, calm, set, t } = usePrefs();
  const idx = sizes.indexOf(size);

  const btn =
    "inline-flex min-h-9 items-center gap-1 rounded-full px-3 text-xs font-semibold transition-colors hover:bg-white/15";

  return (
    <aside
      aria-label={t({ en: "Accessibility settings", bn: "অ্যাক্সেসিবিলিটি সেটিংস" })}
      className="fixed right-3 bottom-3 z-50 flex max-w-[calc(100vw-1.5rem)] flex-wrap items-center gap-1 rounded-full bg-plum-deep/95 p-1.5 text-cream shadow-xl ring-1 ring-white/10 backdrop-blur sm:right-5 sm:bottom-5"
    >
      <button
        type="button"
        onClick={() => set({ lang: lang === "en" ? "bn" : "en" })}
        className="inline-flex min-h-9 items-center rounded-full bg-orange px-3 text-xs font-bold text-plum-deep"
        aria-label={lang === "en" ? "বাংলায় দেখুন" : "Switch to English"}
      >
        {lang === "en" ? "বাংলা | EN" : "EN | বাংলা"}
      </button>
      <span className="inline-flex items-center" role="group" aria-label={t({ en: "Text size", bn: "লেখার আকার" })}>
        <button
          type="button"
          className={btn}
          onClick={() => set({ size: sizes[Math.max(0, idx - 1)] })}
          disabled={idx === 0}
          aria-label={t({ en: "Smaller text", bn: "ছোট লেখা" })}
        >
          A−
        </button>
        <button
          type="button"
          className={btn}
          onClick={() => set({ size: sizes[Math.min(2, idx + 1)] })}
          disabled={idx === 2}
          aria-label={t({ en: "Larger text", bn: "বড় লেখা" })}
        >
          A+
        </button>
      </span>
      <button
        type="button"
        className={btn}
        aria-pressed={theme === "dark"}
        onClick={() => set({ theme: theme === "dark" ? "light" : "dark" })}
      >
        <span aria-hidden>◐</span> {t({ en: "Dark", bn: "ডার্ক" })}
      </button>
      <button type="button" className={btn} aria-pressed={calm} onClick={() => set({ calm: !calm })}>
        <span aria-hidden>⏸</span> {t({ en: "Calm mode", bn: "শান্ত মোড" })}
      </button>
    </aside>
  );
}
