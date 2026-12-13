"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AccessBar from "./AccessBar";
import Countdown from "./Countdown";
import FaqSection from "./FaqSection";
import { PrefsProvider, usePrefs } from "./Prefs";

type L = { en: string; bn: string };
const bi = (en: string, bn: string): L => ({ en, bn });

const PAY_URL = process.env.NEXT_PUBLIC_PAY_URL || "https://pay.prep404.app";
const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://pay.prep404.app";
const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://api.prep404.app";
const PLAY_URL = "https://play.google.com/store/apps/details?id=com.prep404.app";
const planHref = (plan: "free" | "access" | "pro" | "elite") => `${PAY_URL}/?plan=${plan}`;

/* ---------- shared bits ---------- */

const btnPrimary =
  "inline-flex min-h-12 items-center justify-center rounded-2xl bg-orange px-6 font-display text-base font-bold text-plum-deep shadow-lg shadow-orange/25 transition hover:brightness-105";
const btnGhostDark =
  "inline-flex min-h-12 items-center justify-center rounded-2xl border border-white/30 px-6 font-display text-base font-bold text-white transition hover:bg-white/10";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="text-xs font-bold tracking-[0.12em] text-accent uppercase">{children}</p>;
}

function Logo({ small }: { small?: boolean }) {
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

function Tick({ onDark }: { onDark?: boolean }) {
  return (
    <span
      aria-hidden
      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${onDark ? "bg-orange text-plum-deep" : "bg-orange/15 text-accent"}`}
    >
      ✓
    </span>
  );
}

/* ---------- nav ---------- */

const navLinks: { href: string; l: L }[] = [
  { href: "#features", l: { en: "Features", bn: "ফিচার" } },
  { href: "#universities", l: { en: "Universities", bn: "বিশ্ববিদ্যালয়" } },
  { href: "#live", l: { en: "Live Exams", bn: "লাইভ পরীক্ষা" } },
  { href: "#features", l: { en: "Battle", bn: "ব্যাটল" } },
  { href: "#pricing", l: { en: "Pricing", bn: "মূল্য" } },
  { href: "#faq", l: { en: "FAQ", bn: "প্রশ্নোত্তর" } },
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
          <ul className="flex gap-9 text-[15px] font-medium text-cream/85">
            {navLinks.map((n) => (
              <li key={n.l.en}>
                <a href={n.href} className="hover:text-white">
                  {t(n.l)}
                </a>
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
          <a href={planHref("free")} className="inline-flex min-h-[42px] items-center rounded-xl bg-orange px-4 font-display text-[15px] font-bold text-plum-deep">
            {t({ en: "Start free", bn: "ফ্রি শুরু" })}
          </a>
        </div>
      </div>
    </header>
  );
}

/* ---------- hero ---------- */

function FloatCard({ className, children }: { className: string; children: React.ReactNode }) {
  return (
    <div aria-hidden className={`absolute rounded-2xl bg-white p-4 text-plum-deep shadow-2xl shadow-black/30 ${className}`}>
      {children}
    </div>
  );
}

function PhoneMock() {
  const row = "rounded-2xl border border-[#f0dcc8] bg-white";
  return (
    <div className="relative mx-auto h-[580px] w-full max-w-[592px]" aria-hidden>
      <div className="absolute top-[60px] left-1/2 h-[460px] w-[460px] -translate-x-1/2 rounded-full bg-orange/20 blur-2xl" />
      <div className="absolute top-0 left-1/2 h-[580px] w-[290px] -translate-x-1/2 rounded-[44px] bg-[#1a0b17] p-3 shadow-2xl ring-1 ring-white/15">
        <div className="h-full space-y-3 overflow-hidden rounded-[34px] bg-[#fff8f0] p-4 text-plum-deep">
          <p className="pt-1.5 font-display text-base font-bold">Good evening, Nadia</p>
          <div className={`${row} flex items-center gap-3 p-3.5`}>
            <span className="h-12 w-12 rounded-full border-[5px] border-orange border-r-[#f0dcc8]" />
            <span>
              <span className="block text-[13px] font-bold">14 / 20 min today</span>
              <span className="block text-[11px] text-[#5d4656]">6 min to keep your streak</span>
            </span>
          </div>
          <div className="rounded-2xl bg-plum p-3.5 text-white">
            <p className="text-[13px] font-bold">12 cards due · ~4 min</p>
            <p className="mt-1 text-[11px] text-cream/80">Physics · Vectors is your weakest</p>
            <span className="mt-2.5 inline-block rounded-lg bg-orange px-3 py-2 text-[11px] font-bold text-plum-deep">Start review</span>
          </div>
          <div className={`${row} p-3.5`}>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-orange/15 px-3 py-1 text-[10px] font-bold text-[#c2410c]">
              <span className="pulse-dot h-2 w-2 rounded-full bg-[#e5484d]" /> LIVE IN 02:14:33
            </span>
            <p className="mt-2 text-[13px] font-bold">DU Ka Unit — Full Model #7</p>
            <p className="mt-1 text-[11px] text-[#5d4656]">4,812 seats booked</p>
          </div>
          <div className={`${row} flex items-center gap-2.5 p-3.5 text-xs font-semibold`}>
            <span className="h-7 w-7 rounded-lg bg-orange/15" /> Mistake Vault · 38
          </div>
          <div className={`${row} flex items-center gap-2.5 p-3.5 text-xs font-semibold`}>
            <span className="h-7 w-7 rounded-lg bg-plum/15" /> 1v1 Battle vs Rafi
          </div>
        </div>
      </div>

      <FloatCard className="float-card top-[70px] left-0 w-[210px]">
        <p className="text-xs text-[#5d4656]">Streak</p>
        <p className="mt-1.5 flex items-center gap-2 font-display text-[26px] font-extrabold text-[#c2410c]">
          23 days <span className="rounded-full bg-sun px-2 py-0.5 text-[10px] font-bold text-plum-deep">Best</span>
        </p>
      </FloatCard>
      <FloatCard className="float-card delay top-[150px] right-0 w-[200px]">
        <p className="text-xs text-[#5d4656]">National rank</p>
        <p className="mt-1.5 flex items-center gap-2 font-display text-[26px] font-extrabold">
          #87 <span className="rounded-full bg-[#dcfce7] px-2 py-0.5 text-[11px] font-bold text-[#146c3a]">▲ 55</span>
        </p>
      </FloatCard>
      <FloatCard className="float-card delay top-[400px] left-[10px] w-[250px]">
        <p className="flex items-center gap-2 text-[13px] font-bold">
          <span className="h-[26px] w-[26px] rounded-full bg-plum" /> Bhaiya AI
        </p>
        <p lang="bn" className="mt-2 text-xs leading-snug text-[#5d4656]">
          ভেক্টরের ডট প্রোডাক্ট মানে দুইটা ভেক্টর কতটা একই দিকে — চলো একটা ছবি দিয়ে বুঝি…
        </p>
      </FloatCard>
      <FloatCard className="float-card top-[440px] right-[12px] w-[200px]">
        <p className="text-xs text-[#5d4656]">Accuracy this week</p>
        <div className="mt-2 flex h-[54px] items-end gap-1.5">
          {[20, 32, 28, 40, 46, 38, 52].map((h, i) => (
            <span key={i} style={{ height: h }} className={`w-[18px] rounded ${i === 6 ? "bg-orange" : "bg-plum/20"}`} />
          ))}
        </div>
      </FloatCard>
    </div>
  );
}

function Hero() {
  const { t } = usePrefs();
  const stats: [string, L][] = [
    ["4.8★", { en: "Play Store", bn: "প্লে স্টোর" }],
    ["120k+", { en: "students", bn: "শিক্ষার্থী" }],
    ["2.4M", { en: "questions solved", bn: "প্রশ্ন সমাধান" }],
  ];
  return (
    <section aria-labelledby="hero-title" className="overflow-hidden bg-gradient-to-b from-plum-deep to-plum text-white">
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-5 py-16 lg:grid-cols-[640px_1fr] lg:gap-12 lg:px-20 lg:py-0 lg:h-[740px]">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-2 text-xs font-semibold text-cream ring-1 ring-white/15">
            <span className="pulse-dot h-2 w-2 rounded-full bg-sun" aria-hidden />
            {t({ en: "Admission 2027 season is live · 38 universities", bn: "ভর্তি ২০২৭ সিজন চলছে · ৩৮টি বিশ্ববিদ্যালয়" })}
          </p>
          <h1 id="hero-title" className="mt-7 font-display text-[40px] leading-[1.08] font-extrabold tracking-tight sm:text-[56px] lg:text-[64px]">
            {t({ en: "Crack your admission test.", bn: "ভর্তি পরীক্ষায় টিকে যাও।" })}
            <br />
            {t({ en: "One question at a time.", bn: "এক প্রশ্ন করে, এক ধাপ করে।" })}
          </h1>
          <p className="mt-7 max-w-[640px] text-lg leading-relaxed text-cream/85">
            {t({
              en: "Live model tests, a mistake vault that remembers for you, 1v1 battles and Bhaiya — an AI tutor who explains in Bangla. Built for DU, BUET, medical and private university hopefuls.",
              bn: "লাইভ মডেল টেস্ট, ভুল মনে রাখা মিস্টেক ভল্ট, ১v১ ব্যাটল আর ভাইয়া — বাংলায় বুঝিয়ে দেওয়া এআই টিউটর। ঢাবি, বুয়েট, মেডিকেল ও প্রাইভেট বিশ্ববিদ্যালয়ের জন্য।",
            })}
          </p>
          <div className="mt-7 flex flex-wrap gap-3.5">
            <a href={planHref("free")} className={btnPrimary}>
              {t({ en: "Take a free mock now", bn: "এখনই ফ্রি মক দাও" })}
            </a>
            <a href={PLAY_URL} className={btnGhostDark}>
              {t({ en: "Get the Android app", bn: "অ্যান্ড্রয়েড অ্যাপ নাও" })}
            </a>
          </div>
          <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2">
            {stats.map(([v, l]) => (
              <li key={v} className="flex items-baseline gap-1.5">
                <span className="font-display text-lg font-extrabold text-sun">{v}</span>
                <span className="text-sm text-cream/80">{t(l)}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="hidden sm:block">
          <PhoneMock />
        </div>
      </div>
    </section>
  );
}

/* ---------- universities ---------- */

const unis = ["DU", "BUET", "CU", "JU", "RU", "KUET", "RUET", "SUST", "Medical (DGHS)", "NSU", "BRAC U", "IUT", "AIUB", "EWU"];

function Universities() {
  const { t } = usePrefs();
  return (
    <section id="universities" aria-label={t({ en: "Universities", bn: "বিশ্ববিদ্যালয়" })} className="border-b border-line bg-surface">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center gap-x-4 gap-y-3 px-5 py-7 lg:px-20">
        <span className="text-sm text-ink-2">{t({ en: "Built for", bn: "যাদের জন্য" })}</span>
        <ul className="flex flex-wrap gap-2.5 lg:gap-4">
          {unis.map((u) => (
            <li key={u} className="rounded-full border border-line bg-bg px-3.5 py-1.5 text-[13px] font-semibold text-ink">
              {u}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- features bento ---------- */

function Card({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return <div className={`rounded-[28px] border border-line bg-surface p-8 ${className}`}>{children}</div>;
}

function IconBox({ tone, glyph }: { tone: string; glyph: string }) {
  return (
    <span aria-hidden className={`flex h-12 w-12 items-center justify-center rounded-2xl text-xl ${tone}`}>
      {glyph}
    </span>
  );
}

function Features() {
  const { t } = usePrefs();
  const board = [
    ["#1", "Tahsin R.", "98.25"],
    ["#2", "Ishrat J.", "96.50"],
    ["#86", t({ en: "You", bn: "তুমি" }), "81.75"],
    ["#87", "Arif H.", "81.50"],
  ];
  const omr = Array.from({ length: 24 }, (_, i) => [3, 11, 17, 21].includes(i));
  const plan: [string, L][] = [
    ["Week 1-3", { en: "Foundations", bn: "ভিত্তি" }],
    ["Week 4-7", { en: "Topic drills", bn: "টপিক ড্রিল" }],
    ["Week 8-10", { en: "Full mocks", bn: "ফুল মক" }],
    ["Week 11-12", { en: "Final sprint", bn: "শেষ দৌড়" }],
  ];
  return (
    <section id="features" aria-labelledby="features-title" className="bg-bg-alt">
      <div className="mx-auto max-w-[1440px] px-5 py-20 lg:px-20 lg:py-[104px]">
        <div className="text-center">
          <Eyebrow>{t({ en: "Everything in one app", bn: "সব এক অ্যাপে" })}</Eyebrow>
          <h2 id="features-title" className="mt-3.5 font-display text-4xl font-extrabold tracking-tight text-ink lg:text-[48px]">
            {t({ en: "Not another question bank.", bn: "শুধু আরেকটা প্রশ্নব্যাংক না।" })}
          </h2>
          <p className="mx-auto mt-3.5 max-w-[741px] text-lg text-ink-2">
            {t({
              en: "Prep404 decides what you should practise next — so every minute moves your rank.",
              bn: "এরপর কী প্র্যাকটিস করবে Prep404 ঠিক করে দেয় — যাতে প্রতিটা মিনিট র‍্যাঙ্ক বাড়ায়।",
            })}
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[760px_1fr]">
          <div className="rounded-[28px] bg-plum p-8 text-white lg:p-9">
            <IconBox tone="bg-white/10 text-sun" glyph="◎" />
            <h3 className="mt-5 font-display text-[28px] font-bold">{t({ en: "Live model tests, like the real hall", bn: "আসল হলের মতো লাইভ মডেল টেস্ট" })}</h3>
            <p className="mt-4 max-w-[688px] text-base leading-relaxed text-cream/85">
              {t({
                en: "Same timing, negative marking and question mix as your target unit. Results and national rank in seconds.",
                bn: "তোমার টার্গেট ইউনিটের মতো সময়, নেগেটিভ মার্কিং ও প্রশ্নের ধরন। ফলাফল ও জাতীয় র‍্যাঙ্ক কয়েক সেকেন্ডে।",
              })}
            </p>
            <ol className="mt-5 space-y-2.5 rounded-2xl bg-black/20 p-4" aria-label={t({ en: "Sample leaderboard", bn: "নমুনা লিডারবোর্ড" })}>
              {board.map(([r, n, s], i) => (
                <li
                  key={r}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm ${i === 2 ? "bg-orange font-bold text-plum-deep" : "bg-white/5"}`}
                >
                  <span>
                    <span className={`mr-3 font-bold ${i === 2 ? "" : "text-sun"}`}>{r}</span>
                    {n}
                  </span>
                  <span className="font-semibold tabular-nums">{s}</span>
                </li>
              ))}
            </ol>
          </div>

          <Card>
            <IconBox tone="bg-orange/15 text-accent" glyph="◉" />
            <h3 className="mt-4 font-display text-[28px] leading-tight font-bold text-ink">
              {t({ en: "A vault that remembers your mistakes", bn: "যে ভল্ট তোমার ভুল মনে রাখে" })}
            </h3>
            <p className="mt-4 leading-relaxed text-ink-2">
              {t({
                en: "Every wrong answer comes back right before you would forget it — spaced repetition (FSRS) tuned for admission tests.",
                bn: "প্রতিটা ভুল উত্তর ঠিক ভুলে যাওয়ার আগে ফিরে আসে — ভর্তি পরীক্ষার জন্য টিউন করা স্পেসড রিপিটিশন (FSRS)।",
              })}
            </p>
            <dl className="mt-4 grid grid-cols-3 gap-2.5">
              {[
                ["12", { en: "Due today", bn: "আজ বাকি" }, "bg-orange/12 text-accent"],
                ["38", { en: "Learning", bn: "শিখছ" }, "bg-[#3b82f6]/12 text-[#1d4ed8] dark:text-[#93c5fd]"],
                ["214", { en: "Mastered", bn: "আয়ত্তে" }, "bg-[#1f9d55]/12 text-[#146c3a]"],
              ].map(([v, l, c]) => (
                <div key={v as string} className={`rounded-2xl p-3.5 ${c}`}>
                  <dt className="sr-only">{t(l as L)}</dt>
                  <dd className="font-display text-2xl font-extrabold">{v as string}</dd>
                  <dd className="text-xs text-ink-2">{t(l as L)}</dd>
                </div>
              ))}
            </dl>
          </Card>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <Card className="p-8">
            <IconBox tone="bg-[#3b82f6]/12 text-[#1d4ed8]" glyph="⚔" />
            <h3 className="mt-3.5 font-display text-[22px] font-bold text-ink">{t({ en: "1v1 Battles", bn: "১v১ ব্যাটল" })}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-2">
              {t({
                en: "Challenge a friend or a stranger at your level. 10 questions, 2 minutes, bragging rights.",
                bn: "বন্ধু বা তোমার লেভেলের কাউকে চ্যালেঞ্জ করো। ১০ প্রশ্ন, ২ মিনিট, জেতার গর্ব।",
              })}
            </p>
            <div className="mt-3.5 flex items-center justify-between rounded-2xl bg-surface-2 px-4 py-3.5 font-display text-lg font-bold text-ink">
              <span>{t({ en: "You", bn: "তুমি" })} 7</span>
              <span className="rounded-full bg-orange px-3 py-1 text-xs text-plum-deep">VS</span>
              <span>5 Rafi</span>
            </div>
          </Card>
          <Card className="p-8">
            <IconBox tone="bg-plum/12 text-plum dark:text-cream" glyph="✦" />
            <h3 className="mt-3.5 font-display text-[22px] font-bold text-ink">{t({ en: "Bhaiya, your AI tutor", bn: "ভাইয়া, তোমার এআই টিউটর" })}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-2">
              {t({
                en: "Stuck? Ask in Bangla or English. Bhaiya explains step by step and never just gives the answer.",
                bn: "আটকে গেছ? বাংলা বা ইংরেজিতে জিজ্ঞেস করো। ভাইয়া ধাপে ধাপে বোঝায়, শুধু উত্তর বলে দেয় না।",
              })}
            </p>
            <div className="mt-3.5 rounded-2xl border border-sun/60 bg-sun/15 p-3.5 text-[13px] text-ink">
              <p className="font-semibold">“Why is the answer (C)?”</p>
              <p className="mt-2 text-ink-2">Because momentum is conserved in the x-direction only…</p>
            </div>
          </Card>
          <Card className="p-8">
            <IconBox tone="bg-[#1f9d55]/12 text-[#146c3a]" glyph="▦" />
            <h3 className="mt-3.5 font-display text-[22px] font-bold text-ink">{t({ en: "Scan your OMR sheet", bn: "OMR শিট স্ক্যান করো" })}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-2">
              {t({
                en: "Practised on paper? Snap the OMR sheet and get marks, rank and mistakes in your vault.",
                bn: "কাগজে প্র্যাকটিস করেছ? OMR শিটের ছবি তোলো — নম্বর, র‍্যাঙ্ক আর ভুলগুলো চলে যাবে ভল্টে।",
              })}
            </p>
            <div aria-hidden className="mt-3.5 flex flex-wrap gap-1.5 rounded-2xl bg-surface-2 p-3.5">
              {omr.map((f, i) => (
                <span key={i} className={`h-3.5 w-3.5 rounded-full border ${f ? "border-plum-deep bg-plum-deep dark:border-cream dark:bg-cream" : "border-ink-2/50"}`} />
              ))}
            </div>
          </Card>
        </div>

        <div className="mt-12 grid items-center gap-8 rounded-[28px] bg-orange p-8 text-plum-deep lg:grid-cols-[460px_1fr] lg:gap-10 lg:p-9">
          <div>
            <h3 className="font-display text-[28px] font-extrabold">{t({ en: "Your 90-day admission plan", bn: "তোমার ৯০ দিনের ভর্তি প্ল্যান" })}</h3>
            <p className="mt-3 leading-relaxed">
              {t({
                en: "Pick your target unit and exam date. Prep404 builds a day-by-day plan and adjusts it every time you practise.",
                bn: "টার্গেট ইউনিট ও পরীক্ষার তারিখ দাও। Prep404 দিনে দিনে প্ল্যান বানায় আর প্রতিবার প্র্যাকটিসে ঠিক করে নেয়।",
              })}
            </p>
          </div>
          <ol className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {plan.map(([w, l], i) => (
              <li key={w} className={`rounded-2xl p-4 ${i < 2 ? "bg-white" : "bg-white/25"}`}>
                <span className="block text-xs">{w}</span>
                <span className="mt-1 block font-display text-base font-bold">{t(l)}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ---------- how it works ---------- */

function HowItWorks() {
  const { t } = usePrefs();
  const steps: [L, L][] = [
    [
      { en: "Tell us your target", bn: "টার্গেট জানাও" },
      { en: "Unit, university and exam date. Takes 40 seconds.", bn: "ইউনিট, বিশ্ববিদ্যালয় ও পরীক্ষার তারিখ। ৪০ সেকেন্ড লাগে।" },
    ],
    [
      { en: "Take a 15-min diagnostic", bn: "১৫ মিনিটের ডায়াগনস্টিক দাও" },
      { en: "We find your weak topics before you waste time on strong ones.", bn: "শক্ত টপিকে সময় নষ্টের আগেই দুর্বল টপিক খুঁজে বের করি।" },
    ],
    [
      { en: "Follow today’s plan", bn: "আজকের প্ল্যান মেনে চলো" },
      { en: "Daily goal, due cards, one live mock a week. Watch your rank climb.", bn: "দৈনিক লক্ষ্য, বাকি কার্ড, সপ্তাহে একটা লাইভ মক। র‍্যাঙ্ক বাড়তে দেখো।" },
    ],
  ];
  return (
    <section aria-labelledby="how-title" className="bg-bg">
      <div className="mx-auto max-w-[1440px] px-5 py-20 lg:px-20 lg:py-24">
        <div className="text-center">
          <Eyebrow>{t({ en: "How it works", bn: "কীভাবে কাজ করে" })}</Eyebrow>
          <h2 id="how-title" className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink lg:text-[40px]">
            {t({ en: "From “where do I start?” to exam day", bn: "“কোথা থেকে শুরু করব?” থেকে পরীক্ষার দিন পর্যন্ত" })}
          </h2>
        </div>
        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map(([h, p], i) => (
            <li key={i} className="rounded-[28px] border border-line bg-surface p-8">
              <span className="font-display text-[40px] font-extrabold text-accent">0{i + 1}</span>
              <h3 className="mt-3 font-display text-[22px] font-bold text-ink">{t(h)}</h3>
              <p className="mt-3 leading-relaxed text-ink-2">{t(p)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- live band ---------- */

function LiveBand() {
  const { t } = usePrefs();
  return (
    <section id="live" aria-labelledby="live-title" className="bg-plum-deep text-white">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-5 py-12 lg:flex-row lg:items-center lg:justify-between lg:px-20">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-[#e5484d]/20 px-3 py-1.5 text-xs font-bold text-[#ffb4b6]">
            <span className="pulse-dot h-2 w-2 rounded-full bg-[#ff6b6e]" aria-hidden />
            {t({ en: "NEXT LIVE MOCK", bn: "পরের লাইভ মক" })}
          </p>
          <h2 id="live-title" className="mt-2.5 font-display text-[30px] font-extrabold">
            {t({ en: "DU Ka Unit — Full Model #7", bn: "ঢাবি ক ইউনিট — ফুল মডেল #৭" })}
          </h2>
          <p className="mt-2.5 text-cream/80">
            {t({
              en: "Friday 9:00 PM · 100 marks · 60 minutes · 4,812 booked",
              bn: "শুক্রবার রাত ৯টা · ১০০ নম্বর · ৬০ মিনিট · ৪,৮১২ জন বুক করেছে",
            })}
          </p>
        </div>
        <Countdown />
        <a href={planHref("free")} className={`${btnPrimary} self-start lg:self-auto`}>
          {t({ en: "Book my seat — free", bn: "আমার সিট বুক করো — ফ্রি" })}
        </a>
      </div>
    </section>
  );
}

/* ---------- testimonials ---------- */

function Testimonials() {
  const { t } = usePrefs();
  const quotes: [L, string, string, string][] = [
    [
      {
        en: "“Mistake Vault is unfair. It kept showing me the exact physics I kept getting wrong — until I stopped getting it wrong.”",
        bn: "“মিস্টেক ভল্ট আসলে অন্যায্য। যে ফিজিক্স ভুল করতাম, বারবার সেটাই দেখাত — যতক্ষণ না ভুল করা বন্ধ হলো।”",
      },
      "Sadia Afrin",
      "DU Ka Unit · Merit 312",
      "bg-orange",
    ],
    [
      { en: "“I did the live mock every Friday. The real exam felt like mock number 13.”", bn: "“প্রতি শুক্রবার লাইভ মক দিতাম। আসল পরীক্ষাটা মনে হলো ১৩ নম্বর মক।”" },
      "Tanvir Ahmed",
      "BUET · Merit 488",
      "bg-plum",
    ],
    [
      { en: "“Bhaiya explained organic chemistry in Bangla at 2 AM when nobody else would.”", bn: "“রাত ২টায় যখন কেউ ছিল না, ভাইয়া বাংলায় অর্গানিক কেমিস্ট্রি বুঝিয়ে দিয়েছে।”" },
      "Nusrat Jahan",
      "Medical · DMC",
      "bg-[#1f9d55]",
    ],
  ];
  return (
    <section aria-labelledby="t-title" className="bg-surface">
      <div className="mx-auto max-w-[1440px] px-5 py-20 lg:px-20 lg:py-24">
        <div className="text-center">
          <Eyebrow>{t({ en: "Students who made it", bn: "যারা পেরেছে" })}</Eyebrow>
          <h2 id="t-title" className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink lg:text-[40px]">
            {t({ en: "Last season, 3,200+ Prep404 students got a seat", bn: "গত সিজনে ৩,২০০+ Prep404 শিক্ষার্থী সিট পেয়েছে" })}
          </h2>
        </div>
        <ul className="mt-10 grid items-start gap-6 md:grid-cols-3">
          {quotes.map(([q, n, m, c]) => (
            <li key={n}>
              <figure className="rounded-[28px] border border-line bg-bg p-8">
                <blockquote className="leading-relaxed text-ink">{t(q)}</blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  <span aria-hidden className={`h-11 w-11 rounded-full ${c}`} />
                  <span>
                    <span className="block font-semibold text-ink">{n}</span>
                    <span className="block text-sm text-ink-2">{m}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- pricing ---------- */

type Plan = {
  id: "free" | "access" | "pro" | "elite";
  name: L;
  price: string;
  per: L;
  note: L;
  features: L[];
  cta: L;
  style: "light" | "green" | "featured" | "dark";
};

type ApiPlan = { code: string; price_paisa: number | string };

const makePlan = (
  id: Plan["id"],
  name: [string, string],
  price: string,
  per: [string, string],
  note: [string, string],
  features: [string, string][],
  cta: [string, string],
  style: Plan["style"],
): Plan => ({
  id,
  name: bi(name[0], name[1]),
  price,
  per: bi(per[0], per[1]),
  note: bi(note[0], note[1]),
  features: features.map(([en, bn]) => bi(en, bn)),
  cta: bi(cta[0], cta[1]),
  style,
});

const defaultPlans: Plan[] = [
  makePlan(
    "free",
    ["Free", "ফ্রি"],
    "৳0",
    ["forever", "সবসময়"],
    ["Try everything once", "সবকিছু একবার চেখে দেখো"],
    [
      ["3 model tests / month", "মাসে ৩টি মডেল টেস্ট"],
      ["Mistake Vault (50 cards)", "মিস্টেক ভল্ট (৫০ কার্ড)"],
      ["5 Bhaiya questions / day", "দিনে ৫টি ভাইয়া প্রশ্ন"],
      ["Weekly live mock", "সাপ্তাহিক লাইভ মক"],
    ],
    ["Start free", "ফ্রি শুরু"],
    "light",
  ),
  makePlan(
    "access",
    ["Access Pass", "অ্যাক্সেস পাস"],
    "৳0",
    ["need-based", "প্রয়োজনভিত্তিক"],
    ["Everything in Pro Season", "প্রো সিজনের সবকিছু"],
    [
      ["Verified via school, madrasa or NGO partner", "স্কুল, মাদ্রাসা বা এনজিও পার্টনারের মাধ্যমে যাচাই"],
      ["No income questions on screen", "স্ক্রিনে আয়ের কোনো প্রশ্ন নেই"],
      ["All live mocks + national rank", "সব লাইভ মক + জাতীয় র‍্যাঙ্ক"],
      ["Unlimited Bhaiya AI", "আনলিমিটেড ভাইয়া এআই"],
    ],
    ["Apply in 2 min", "২ মিনিটে আবেদন"],
    "green",
  ),
  makePlan(
    "pro",
    ["Pro Season", "প্রো সিজন"],
    "৳499",
    ["until exam day", "পরীক্ষার দিন পর্যন্ত"],
    ["Most students pick this", "বেশিরভাগ শিক্ষার্থী এটাই নেয়"],
    [
      ["Unlimited model tests", "আনলিমিটেড মডেল টেস্ট"],
      ["Unlimited Mistake Vault", "আনলিমিটেড মিস্টেক ভল্ট"],
      ["Unlimited Bhaiya AI", "আনলিমিটেড ভাইয়া এআই"],
      ["All live mocks + national rank", "সব লাইভ মক + জাতীয় র‍্যাঙ্ক"],
      ["OMR scanner", "OMR স্ক্যানার"],
    ],
    ["Get Pro Season", "প্রো সিজন নাও"],
    "featured",
  ),
  makePlan(
    "elite",
    ["Elite", "এলিট"],
    "৳1,299",
    ["until exam day", "পরীক্ষার দিন পর্যন্ত"],
    ["With mentor support", "মেন্টর সাপোর্টসহ"],
    [
      ["Everything in Pro", "প্রো-এর সবকিছু"],
      ["Weekly 1:1 mentor call", "সাপ্তাহিক ১:১ মেন্টর কল"],
      ["Personal study plan review", "ব্যক্তিগত স্টাডি প্ল্যান রিভিউ"],
      ["Priority doubt solving", "অগ্রাধিকার ভিত্তিতে প্রশ্ন সমাধান"],
    ],
    ["Talk to us", "কথা বলো"],
    "dark",
  ),
];

const formatTaka = (paisa: number) => `৳${Math.round(paisa / 100).toLocaleString("en-US")}`;

function mergeLivePlans(live: ApiPlan[]): Plan[] {
  const byCode = new Map(live.map((p) => [p.code.toLowerCase(), Number(p.price_paisa)]));
  const priceFor = (keys: string[], fallback: string) => {
    for (const k of keys) {
      const val = byCode.get(k);
      if (val !== undefined && Number.isFinite(val)) return formatTaka(val);
    }
    return fallback;
  };
  return defaultPlans.map((p) => {
    if (p.id === "pro") return { ...p, price: priceFor(["pro_season", "pro", "pro_monthly"], p.price) };
    if (p.id === "elite") return { ...p, price: priceFor(["elite", "elite_season", "omega_season"], p.price) };
    return p;
  });
}

function PlanCard({ p }: { p: Plan }) {
  const { t } = usePrefs();
  const s = {
    light: { box: "border border-line bg-surface text-ink lg:mt-[72px]", sub: "text-ink-2", cta: "border border-line bg-bg text-ink hover:border-orange" },
    green: { box: "bg-[#146c3a] text-white lg:mt-[72px]", sub: "text-white/85", cta: "bg-white text-[#146c3a]" },
    featured: { box: "bg-plum text-white shadow-2xl shadow-plum/30", sub: "text-cream/85", cta: "bg-orange text-plum-deep" },
    dark: { box: "bg-plum-deep text-white ring-1 ring-white/10 lg:mt-[72px]", sub: "text-cream/80", cta: "border border-white/30 text-white hover:bg-white/10" },
  }[p.style];
  const onDark = p.style !== "light";
  return (
    <li className={`flex flex-col rounded-[28px] p-8 ${s.box}`}>
      {p.style === "featured" && (
        <span className="mb-4 self-start rounded-full bg-sun px-3 py-1.5 text-xs font-bold text-plum-deep">
          {t({ en: "MOST POPULAR", bn: "সবচেয়ে জনপ্রিয়" })}
        </span>
      )}
      <h3 className="font-display text-xl font-bold">{t(p.name)}</h3>
      <p className="mt-4 flex items-baseline gap-2">
        <span className="font-display text-[44px] leading-none font-extrabold">{p.price}</span>
        <span className={`text-sm ${s.sub}`}>{t(p.per)}</span>
      </p>
      <p className={`mt-4 text-sm font-semibold ${p.style === "featured" ? "text-sun" : s.sub}`}>{t(p.note)}</p>
      <ul className="mt-5 flex-1 space-y-2.5 text-[15px]">
        {p.features.map((f) => (
          <li key={f.en} className="flex gap-2.5">
            <Tick onDark={onDark} />
            {t(f)}
          </li>
        ))}
      </ul>
      <a
        href={planHref(p.id)}
        className={`mt-6 inline-flex min-h-12 items-center justify-center rounded-2xl font-display font-bold transition ${s.cta}`}
        aria-label={`${t(p.cta)} — ${t(p.name)}`}
      >
        {t(p.cta)}
      </a>
    </li>
  );
}

function Pricing() {
  const { t } = usePrefs();
  const [plans, setPlans] = useState<Plan[]>(defaultPlans);

  useEffect(() => {
    const ctl = new AbortController();
    fetch(`${API_URL}/api/v2/billing/plans`, { signal: ctl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { plans?: ApiPlan[] } | null) => {
        if (d?.plans?.length) setPlans(mergeLivePlans(d.plans));
      })
      .catch(() => {});
    return () => ctl.abort();
  }, []);

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="bg-bg-alt">
      <div className="mx-auto max-w-[1440px] px-5 py-20 lg:px-20 lg:py-24">
        <div className="text-center">
          <Eyebrow>{t({ en: "Pricing", bn: "মূল্য" })}</Eyebrow>
          <h2 id="pricing-title" className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink lg:text-[40px]">
            {t({ en: "Start free. Upgrade when it’s serious.", bn: "ফ্রি শুরু করো। সিরিয়াস হলে আপগ্রেড।" })}
          </h2>
          <p className="mt-3 text-ink-2">
            {t({ en: "Pay with bKash, Nagad, Rocket or card. Cancel any time.", bn: "বিকাশ, নগদ, রকেট বা কার্ডে পে করো। যেকোনো সময় বাতিল।" })}
          </p>
        </div>
        <ul className="mt-10 grid items-start gap-6 md:grid-cols-2 xl:grid-cols-4">
          {plans.map((p) => (
            <PlanCard key={p.id} p={p} />
          ))}
        </ul>

        <div className="mt-10 flex flex-col gap-5 rounded-[28px] bg-[#146c3a] p-8 text-white md:flex-row md:items-center md:justify-between md:px-10">
          <div>
            <h3 className="font-display text-2xl font-extrabold lg:text-[26px]">
              {t({ en: "Can’t pay right now? Get Access Pass — free.", bn: "এখন পে করতে পারছ না? অ্যাক্সেস পাস নাও — ফ্রি।" })}
            </h3>
            <p className="mt-2 max-w-[860px] text-white/90">
              {t({
                en: "Everything in Pro Season, approved through your school, madrasa or an NGO partner. No income questions on screen.",
                bn: "প্রো সিজনের সবকিছু, তোমার স্কুল, মাদ্রাসা বা এনজিও পার্টনারের মাধ্যমে অনুমোদিত। স্ক্রিনে আয়ের কোনো প্রশ্ন নেই।",
              })}
            </p>
          </div>
          <a href={planHref("access")} className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-2xl bg-white px-7 font-display font-bold text-[#146c3a]">
            {t({ en: "Apply in 2 min →", bn: "২ মিনিটে আবেদন →" })}
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------- faq / cta / footer ---------- */

function Faq() {
  const { t } = usePrefs();
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-bg">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-20 lg:grid-cols-[420px_1fr] lg:gap-16 lg:px-20 lg:py-24">
        <div>
          <Eyebrow>{t({ en: "FAQ", bn: "প্রশ্নোত্তর" })}</Eyebrow>
          <h2 id="faq-title" className="mt-3 font-display text-3xl font-extrabold tracking-tight text-ink lg:text-[36px]">
            {t({ en: "Questions parents and students ask", bn: "অভিভাবক ও শিক্ষার্থীদের প্রশ্ন" })}
          </h2>
          <p className="mt-3 text-ink-2">
            {t({ en: "Still unsure? Message us on Facebook — a real person replies.", bn: "এখনো দ্বিধা? ফেসবুকে মেসেজ দাও — সত্যিকারের মানুষ উত্তর দেবে।" })}
          </p>
        </div>
        <FaqSection />
      </div>
    </section>
  );
}

function FinalCta() {
  const { t } = usePrefs();
  return (
    <section aria-labelledby="cta-title" className="bg-orange text-center text-plum-deep">
      <div className="mx-auto max-w-[1440px] px-5 py-20">
        <h2 id="cta-title" className="font-display text-4xl font-extrabold tracking-tight lg:text-[52px]">
          {t({ en: "Your seat is waiting.", bn: "তোমার সিট অপেক্ষা করছে।" })}
        </h2>
        <p className="mt-4 text-lg">
          {t({ en: "Join 120,000 students preparing smarter, not longer.", bn: "১,২০,০০০ শিক্ষার্থীর সাথে যোগ দাও — বেশি না, স্মার্টভাবে পড়ো।" })}
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3.5">
          <a href={planHref("free")} className="inline-flex min-h-12 items-center rounded-2xl bg-plum-deep px-6 font-display font-bold text-white">
            {t({ en: "Start free on web", bn: "ওয়েবে ফ্রি শুরু" })}
          </a>
          <a href={PLAY_URL} className="inline-flex min-h-12 items-center rounded-2xl border-2 border-plum-deep px-6 font-display font-bold">
            {t({ en: "Get the Android app", bn: "অ্যান্ড্রয়েড অ্যাপ নাও" })}
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const { t } = usePrefs();
  const cols: [L, [L, string][]][] = [
    [
      { en: "Product", bn: "প্রোডাক্ট" },
      [
        [{ en: "Live exams", bn: "লাইভ পরীক্ষা" }, "#live"],
        [{ en: "Mistake Vault", bn: "মিস্টেক ভল্ট" }, "#features"],
        [{ en: "Battle", bn: "ব্যাটল" }, "#features"],
        [{ en: "Bhaiya AI", bn: "ভাইয়া এআই" }, "#features"],
        [{ en: "Pricing", bn: "মূল্য" }, "#pricing"],
      ],
    ],
    [
      { en: "Universities", bn: "বিশ্ববিদ্যালয়" },
      [
        [{ en: "DU", bn: "ঢাবি" }, "#universities"],
        [{ en: "BUET", bn: "বুয়েট" }, "#universities"],
        [{ en: "Medical", bn: "মেডিকেল" }, "#universities"],
        [{ en: "Engineering", bn: "ইঞ্জিনিয়ারিং" }, "#universities"],
        [{ en: "Private", bn: "প্রাইভেট" }, "#universities"],
      ],
    ],
    [
      { en: "Company", bn: "কোম্পানি" },
      [
        [{ en: "About", bn: "আমাদের কথা" }, "#"],
        [{ en: "Careers", bn: "ক্যারিয়ার" }, "#"],
        [{ en: "Blog", bn: "ব্লগ" }, "#"],
        [{ en: "Contact", bn: "যোগাযোগ" }, "#faq"],
      ],
    ],
    [
      { en: "Legal", bn: "আইনি" },
      [
        [{ en: "Privacy", bn: "প্রাইভেসি" }, "/privacy/"],
        [{ en: "Terms", bn: "শর্তাবলি" }, "/privacy/"],
        [{ en: "Refund policy", bn: "রিফান্ড নীতি" }, "/privacy/"],
      ],
    ],
  ];
  return (
    <footer className="bg-plum-deep pb-28 text-cream sm:pb-20">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 pt-14 lg:grid-cols-[340px_repeat(4,1fr)] lg:gap-16 lg:px-20">
        <div>
          <Logo small />
          <p className="mt-3 text-sm text-cream/80">{t({ en: "Admission prep that adapts to you. Made in Dhaka.", bn: "তোমার মতো করে বদলায় এমন ভর্তি প্রস্তুতি। ঢাকায় তৈরি।" })}</p>
        </div>
        {cols.map(([h, links]) => (
          <nav key={h.en} aria-label={t(h)}>
            <h2 className="text-sm font-bold text-white">{t(h)}</h2>
            <ul className="mt-2.5 space-y-2.5 text-sm text-cream/80">
              {links.map(([l, href]) => (
                <li key={l.en}>
                  <a href={href} className="hover:text-white">
                    {t(l)}
                  </a>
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

function Page() {
  const { t } = usePrefs();
  return (
    <>
      <a href="#main" className="skip-link">
        {t({ en: "Skip to content", bn: "মূল অংশে যাও" })}
      </a>
      <Nav />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Universities />
        <Features />
        <HowItWorks />
        <LiveBand />
        <Testimonials />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <AccessBar />
    </>
  );
}

export default function Landing() {
  return (
    <PrefsProvider>
      <Page />
    </PrefsProvider>
  );
}
