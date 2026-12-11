"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

export type Lang = "en" | "bn";
export type Size = "md" | "lg" | "xl";
export type Theme = "light" | "dark";

interface Prefs {
  lang: Lang;
  size: Size;
  theme: Theme;
  calm: boolean;
}

interface PrefsCtx extends Prefs {
  set: (patch: Partial<Prefs>) => void;
  /** Pick the string for the current language. */
  t: (s: { en: string; bn: string }) => string;
}

const KEY = "p404-prefs";
const Ctx = createContext<PrefsCtx | null>(null);

export function PrefsProvider({ children }: { children: React.ReactNode }) {
  const [prefs, setPrefs] = useState<Prefs>({ lang: "en", size: "md", theme: "light", calm: false });

  // Read what the pre-paint script in layout.tsx already applied.
  useEffect(() => {
    const d = document.documentElement;
    let saved: Partial<Prefs> = {};
    try {
      saved = JSON.parse(localStorage.getItem(KEY) || "{}");
    } catch {}
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync with the pre-paint script after hydration
    setPrefs({
      lang: saved.lang === "bn" ? "bn" : "en",
      size: (d.dataset.size as Size) || "md",
      theme: d.dataset.theme === "dark" ? "dark" : "light",
      calm: d.dataset.calm === "on",
    });
  }, []);

  const set = useCallback((patch: Partial<Prefs>) => {
    setPrefs((prev) => {
      const next = { ...prev, ...patch };
      const d = document.documentElement;
      d.dataset.theme = next.theme;
      d.dataset.size = next.size;
      d.dataset.calm = next.calm ? "on" : "off";
      d.lang = next.lang;
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  const t = useCallback((s: { en: string; bn: string }) => s[prefs.lang], [prefs.lang]);

  return <Ctx.Provider value={{ ...prefs, set, t }}>{children}</Ctx.Provider>;
}

export function usePrefs() {
  const c = useContext(Ctx);
  if (!c) throw new Error("usePrefs must be used inside PrefsProvider");
  return c;
}
