"use client";

// Plans come live from the API, so prices changed in the admin panel show here without a redeploy.
// The cards below are what shows before the API answers, or if it can't be reached.
import { useEffect, useState } from "react";

const API = process.env.NEXT_PUBLIC_API_URL || "https://api.prep404.app";

type ApiPlan = { code: string; name: string; price_paisa: number | string; period_days: number; features: string[] };
type Card = { code: string; name: string; price: string; period: string; blurb: string; bullets: string[]; cta: string; style: "plain" | "featured" | "premium" };

const FEATURE_LABELS: Record<string, string> = {
  ai_tutor: "Unlimited Socratic AI hint streams",
  unlimited_mocks: "Negative Marking Full Mocks",
  omr_packs: "Printable OMR practice packs",
  unlimited_battles: "Unlimited 1v1 PvP speed battles",
};

const FALLBACK: Card[] = [
  { code: "free", name: "Cadet Free", price: "৳0", period: "/ forever", style: "plain", cta: "Start Free Practice",
    blurb: "Explore the syllabus and maintain daily problem-solving streaks.",
    bullets: ["Daily Practice Map (10 Q/day)", "High-DPI KaTeX Math viewer", "3 1v1 PvP speed battles daily", "Community discussion forum"] },
  { code: "pro_monthly", name: "Delta Pro Pass", price: "৳499", period: "/ month", style: "featured", cta: "Upgrade to Delta Pro",
    blurb: "The essential toolkit for serious admission candidates.",
    bullets: ["Unlimited 1v1 PvP speed battles", "Complete 15,000+ Question Bank", "Unlimited Socratic AI hint streams",
      "FSRS Spaced Repetition memory engine", "Negative Marking Full Mocks", "National live percentile leaderboard"] },
  { code: "pro_season", name: "Omega Season Pass", price: "৳1,299", period: "/ full season", style: "premium", cta: "Join Omega Season",
    blurb: "Complete admission cycle coverage until your final exam.",
    bullets: ["Everything in Delta Pro Pass", "All Private Uni Archives (NSU, BRAC, IUB, AUST)", "Readiness Analytics Gauge & Heatmap", "Priority VIP Doubt Resolution"] },
];

const taka = (paisa: number) => `৳${Math.round(paisa / 100).toLocaleString("en-US")}`;
const periodLabel = (days: number, paisa: number) =>
  paisa === 0 ? "/ forever" : days >= 28 && days <= 31 ? "/ month" : days >= 150 ? "/ full season" : `/ ${days} days`;

/** Live plans, keeping the marketing copy for plans we know. Unknown plans list their feature labels. */
export function toCards(plans: ApiPlan[]): Card[] {
  const live = plans.map((p): Card => {
    const paisa = Number(p.price_paisa);
    const known = FALLBACK.find((f) => f.code === p.code);
    return {
      code: p.code, name: p.name, price: taka(paisa), period: periodLabel(p.period_days, paisa),
      blurb: known?.blurb ?? "", cta: known?.cta ?? (paisa === 0 ? "Start Free Practice" : `Get ${p.name}`),
      bullets: known?.bullets ?? p.features.map((f) => FEATURE_LABELS[f] ?? f.replace(/_/g, " ")),
      style: known?.style ?? (paisa === 0 ? "plain" : "premium"),
    };
  });
  if (!live.some((c) => c.price === "৳0")) live.unshift(FALLBACK[0]);   // free tier exists even when not sold as a plan
  if (!live.some((c) => c.style === "featured")) {
    const firstPaid = live.find((c) => c.price !== "৳0"); if (firstPaid) firstPaid.style = "featured";
  }
  return live;
}

const BOX = {
  plain: "rounded-2xl border border-gray-800 bg-gray-900/60 p-8 flex flex-col justify-between",
  featured: "relative rounded-2xl border-2 border-blue-500 bg-gradient-to-b from-[#131d33] to-gray-900 p-8 flex flex-col justify-between shadow-xl shadow-blue-500/20",
  premium: "rounded-2xl border border-gray-800 bg-gray-900/60 p-8 flex flex-col justify-between",
};
const BUTTON = {
  plain: "block w-full rounded-xl border border-gray-700 bg-gray-800 py-3 text-center text-sm font-semibold text-white hover:bg-gray-700 transition",
  featured: "block w-full rounded-xl bg-blue-600 py-3 text-center text-sm font-bold text-white shadow-lg shadow-blue-500/30 hover:bg-blue-500 transition",
  premium: "block w-full rounded-xl border border-purple-500/50 bg-gradient-to-r from-purple-600 to-indigo-600 py-3 text-center text-sm font-bold text-white hover:opacity-90 transition",
};

export default function PricingCards() {
  const [cards, setCards] = useState<Card[]>(FALLBACK);
  useEffect(() => {
    const ctl = new AbortController();
    fetch(`${API}/api/v2/billing/plans`, { signal: ctl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { plans?: ApiPlan[] } | null) => { if (d?.plans?.length) setCards(toCards(d.plans)); })
      .catch(() => {});                      // keep the fallback cards
    return () => ctl.abort();
  }, []);

  return (
    <div className={`grid grid-cols-1 gap-8 max-w-5xl mx-auto ${cards.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
      {cards.map((c) => (
        <div key={c.code} className={BOX[c.style]}>
          {c.style === "featured" && (
            <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-blue-600 px-4 py-1 text-[11px] font-extrabold uppercase tracking-wide text-white shadow-sm">
              Most Popular
            </span>
          )}
          <div>
            <h3 className="text-xl font-bold text-white mb-2">{c.name}</h3>
            <div className="text-4xl font-black text-white mb-4">{c.price} <span className="text-sm font-normal text-gray-400">{c.period}</span></div>
            {c.blurb && <p className="text-xs text-gray-400 mb-6">{c.blurb}</p>}
            <ul className="space-y-3 text-sm text-gray-300 mb-8">
              {c.bullets.map((b) => (
                <li key={b} className="flex items-center gap-2"><span className="text-emerald-400 font-bold">✓</span> {b}</li>
              ))}
            </ul>
          </div>
          <a href="#demo" className={BUTTON[c.style]}>{c.cta}</a>
        </div>
      ))}
    </div>
  );
}
