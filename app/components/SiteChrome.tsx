"use client";

import Link from "next/link";
import AccessBar from "./AccessBar";
import { PrefsProvider, usePrefs } from "./Prefs";
import copy from "./landing-copy.json";

type L = { en: string; bn: string };

export const PAY_URL = process.env.NEXT_PUBLIC_PAY_URL || "https://pay.prep404.app";
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://app.prep404.app";
export const planHref = (plan: "free" | "access" | "pro" | "elite") => {
  if (plan === "access") return "/access-pass/";
  if (plan === "free") return APP_URL;
  return `${PAY_URL}/?plan=${plan}`;
};

export function Logo({ small }: { small?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        aria-hidden
        className={`flex items-center justify-center rounded-[10px] bg-orange font-display font-extrabold text-plum-deep ${small ? "h-8 w-8 text-lg" : "h-9 w-9 text-xl"}`}
      >
        4
      </span>
      <span className={`font-display font-extrabold text-white ${small ? "text-xl" : "text-[22px]"}`}>Prep404</span>
    </span>
  );
}

export const navLinks: { href: string; l: L }[] = [
  { href: "/#features", l: { en: "Features", bn: "ফিচার" } },
  { href: "/#universities", l: { en: "Universities", bn: "বিশ্ববিদ্যালয়" } },
  { href: "/#live", l: { en: "Live Exams", bn: "লাইভ পরীক্ষা" } },
  { href: "/#features", l: { en: "Battle", bn: "ব্যাটল" } },
  { href: "/#pricing", l: { en: "Pricing", bn: "মূল্য" } },
  { href: "/docs/", l: { en: "Docs", bn: "ডকস" } },
];

function Nav() {
  const { lang, set, t } = usePrefs();
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-plum-deep/95 backdrop-blur">
      <div className="mx-auto flex h-[82px] max-w-[1440px] items-center justify-between px-5 lg:px-20">
        <Link href="/" aria-label="Prep404 home">
          <Logo />
        </Link>
        <nav aria-label={t({ en: "Main", bn: "প্রধান" })} className="hidden lg:block">
          <ul className="flex gap-9 text-[15px] font-medium whitespace-nowrap text-cream/85">
            {navLinks.map((n) => (
              <li key={n.l.en}>
                <Link href={n.href} className="hover:text-white">
                  {t(n.l)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3 sm:gap-5">
          <button
            type="button"
            onClick={() => set({ lang: lang === "en" ? "bn" : "en" })}
            className="text-sm font-medium text-cream/85 hover:text-white"
            lang={lang === "en" ? "bn" : "en"}
          >
            {lang === "en" ? "বাংলা" : "English"}
          </button>
          <a href={APP_URL} className="hidden text-[15px] font-semibold text-white sm:inline">
            {t({ en: "Log in", bn: "লগ ইন" })}
          </a>
          <a href={planHref("free")} data-plan="free" className="inline-flex min-h-[42px] items-center rounded-xl bg-orange px-4 font-display text-[15px] font-bold text-plum-deep">
            {t({ en: "Start free", bn: "ফ্রি শুরু" })}
          </a>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  const { t } = usePrefs();
  return (
    <footer className="bg-plum-deep pb-28 text-cream sm:pb-20">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 pt-14 lg:grid-cols-[340px_repeat(4,1fr)] lg:gap-16 lg:px-20">
        <div>
          <Logo small />
          <p className="mt-3 text-sm text-cream/80">{t({ en: "Admission prep that adapts to you. Made in Dhaka.", bn: "তোমার মতো করে বদলায় এমন ভর্তি প্রস্তুতি। ঢাকায় তৈরি।" })}</p>
        </div>
        {copy.footerCols.map((col) => (
          <nav key={col.heading.en} aria-label={t(col.heading)}>
            <h2 className="text-sm font-bold text-white">{t(col.heading)}</h2>
            <ul className="mt-2.5 space-y-2.5 text-sm text-cream/80">
              {col.links.map((item) => (
                <li key={item.label.en}>
                  {item.href.startsWith("/") ? (
                    <Link href={item.href} className="hover:text-white">
                      {t(item.label)}
                    </Link>
                  ) : (
                    <a href={item.href} className="hover:text-white">
                      {t(item.label)}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <p className="mx-auto mt-10 max-w-[1440px] px-5 text-xs text-cream/70 lg:px-20">© 2026 Prep404</p>
    </footer>
  );
}

/** Header, footer, skip link and access bar shared by every page (Figma W1). */
export function SiteShell({ children, contentLang }: { children: React.ReactNode; contentLang?: "en" | "bn" }) {
  return (
    <PrefsProvider>
      <ShellInner contentLang={contentLang}>{children}</ShellInner>
    </PrefsProvider>
  );
}

function ShellInner({ children, contentLang }: { children: React.ReactNode; contentLang?: "en" | "bn" }) {
  const { t } = usePrefs();
  return (
    <>
      <a href="#main" className="skip-link">
        {t({ en: "Skip to content", bn: "মূল অংশে যাও" })}
      </a>
      <Nav />
      <main id="main" lang={contentLang} tabIndex={-1}>
        {children}
      </main>
      <Footer />
      <AccessBar />
    </>
  );
}
