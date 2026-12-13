"use client";

import Link from "next/link";
import { useState } from "react";
import { usePrefs } from "./Prefs";
import { SiteShell } from "./SiteChrome";

type L = { en: string; bn: string };

const SUPABASE_URL = (process.env.NEXT_PUBLIC_SUPABASE_URL || "").replace(/\/+$/, "");
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

/** 01XXXXXXXXX, accepting Bengali digits, +880 / 880 / spaces / dashes. */
function normalizeBdPhone(raw: string) {
  let d = raw.replace(/[০-৯]/g, (c) => String(c.charCodeAt(0) - 0x09e6)).replace(/\D/g, "");
  if (d.startsWith("880")) d = d.slice(2);
  return d;
}
const validPhone = (p: string) => /^01[3-9]\d{8}$/.test(p);

const perks: L[] = [
  { en: "Everything in Pro Season — all live mocks, national rank, Mistake Vault", bn: "প্রো সিজনের সবকিছু — সব লাইভ মক, জাতীয় র‍্যাঙ্ক, মিস্টেক ভল্ট" },
  { en: "Unlimited Bhaiya AI tutor in Bangla", bn: "বাংলায় আনলিমিটেড ভাইয়া এআই টিউটর" },
  { en: "Free until your exam day — ৳0, no card, no bKash", bn: "পরীক্ষার দিন পর্যন্ত ফ্রি — ৳০, কোনো কার্ড বা বিকাশ লাগবে না" },
];

const steps: L[] = [
  { en: "Fill this 2-minute form.", bn: "২ মিনিটের এই ফর্মটি পূরণ করো।" },
  {
    en: "Your school, madrasa or NGO partner confirms you — we never ask about family income here.",
    bn: "তোমার স্কুল, মাদ্রাসা বা এনজিও পার্টনার তোমাকে নিশ্চিত করবে — আমরা এখানে কখনো পারিবারিক আয় জিজ্ঞেস করি না।",
  },
  { en: "We text you when your Access Pass is on — usually within 3 days.", bn: "অ্যাক্সেস পাস চালু হলে আমরা এসএমএস পাঠাব — সাধারণত ৩ দিনের মধ্যে।" },
];

const field =
  "mt-1.5 block w-full min-h-12 rounded-xl border border-line bg-bg px-4 text-base text-ink outline-none focus:border-orange focus:ring-2 focus:ring-orange/30";

function Form() {
  const { lang, t } = usePrefs();
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    const f = new FormData(e.currentTarget);
    const phone = normalizeBdPhone(String(f.get("phone") || ""));
    const body = {
      full_name: String(f.get("name") || "").trim(),
      institution: String(f.get("institution") || "").trim(),
      partner_code: String(f.get("partner_code") || "").trim() || null,
      phone,
      note: String(f.get("note") || "").trim() || null,
      consent: f.get("consent") === "on",
      lang,
    };
    if (body.full_name.length < 2 || body.institution.length < 2) {
      setError(t({ en: "Enter your full name and school, college, or madrasa name.", bn: "তোমার পুরো নাম এবং স্কুল, কলেজ বা মাদ্রাসার নাম দাও।" }));
      return;
    }
    if (!validPhone(phone)) {
      setError(t({ en: "Enter an 11-digit Bangladeshi mobile number, like 017XXXXXXXX.", bn: "১১ সংখ্যার বাংলাদেশি মোবাইল নম্বর দাও, যেমন ০১৭XXXXXXXX।" }));
      return;
    }
    if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
      setError(t({ en: "Applications are not open on this site yet. Please try again later.", bn: "এই সাইটে এখনো আবেদন চালু হয়নি। পরে আবার চেষ্টা করো।" }));
      return;
    }
    setState("sending");
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/access_pass_applications`, {
        method: "POST",
        headers: {
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState("done");
    } catch {
      setState("idle");
      setError(t({ en: "Could not send your application. Check your connection and try again.", bn: "আবেদন পাঠানো যায়নি। ইন্টারনেট দেখে আবার চেষ্টা করো।" }));
    }
  };

  if (state === "done") {
    return (
      <div role="status" className="rounded-[28px] bg-[#146c3a] p-8 text-white">
        <h2 className="font-display text-2xl font-extrabold">{t({ en: "Application received ✓", bn: "আবেদন পেয়েছি ✓" })}</h2>
        <p className="mt-3 text-white/90">
          {t({
            en: "Your partner will confirm you, then we’ll text you when your Access Pass is on. You can start practising free right now.",
            bn: "তোমার পার্টনার নিশ্চিত করলে অ্যাক্সেস পাস চালু করে আমরা এসএমএস পাঠাব। এখনই ফ্রিতে প্র্যাকটিস শুরু করতে পারো।",
          })}
        </p>
        <Link href="/" className="mt-6 inline-flex min-h-12 items-center rounded-2xl bg-white px-6 font-display font-bold text-[#146c3a]">
          {t({ en: "Back to Prep404", bn: "Prep404-এ ফিরে যাও" })}
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate={false} className="rounded-[28px] border border-line bg-surface p-6 sm:p-8">
      <h2 className="font-display text-2xl font-extrabold text-ink">{t({ en: "Apply in 2 minutes", bn: "২ মিনিটে আবেদন করো" })}</h2>
      <div className="mt-6 grid gap-5">
        <label className="block font-semibold text-ink">
          {t({ en: "Your name", bn: "তোমার নাম" })}
          <input name="name" required minLength={2} maxLength={120} autoComplete="name" className={field} />
        </label>
        <label className="block font-semibold text-ink">
          {t({ en: "School, college or madrasa", bn: "স্কুল, কলেজ বা মাদ্রাসা" })}
          <input name="institution" required minLength={2} maxLength={160} className={field} />
        </label>
        <label className="block font-semibold text-ink">
          {t({ en: "Partner code", bn: "পার্টনার কোড" })} <span className="font-normal text-ink-2">({t({ en: "optional", bn: "ঐচ্ছিক" })})</span>
          <input name="partner_code" maxLength={40} autoCapitalize="characters" className={field} />
          <span className="mt-1 block text-sm font-normal text-ink-2">
            {t({ en: "Got a code from your teacher or NGO? Add it to get approved faster.", bn: "শিক্ষক বা এনজিও থেকে কোড পেয়েছ? দিলে দ্রুত অনুমোদন হবে।" })}
          </span>
        </label>
        <label className="block font-semibold text-ink">
          {t({ en: "Mobile number", bn: "মোবাইল নম্বর" })}
          <input name="phone" type="tel" inputMode="tel" required autoComplete="tel" placeholder="01XXXXXXXXX" className={field} />
        </label>
        <label className="block font-semibold text-ink">
          {t({ en: "A short note", bn: "ছোট একটা নোট" })} <span className="font-normal text-ink-2">({t({ en: "optional", bn: "ঐচ্ছিক" })})</span>
          <textarea
            name="note"
            maxLength={500}
            rows={3}
            placeholder={t({ en: "Which exam are you preparing for?", bn: "কোন ভর্তি পরীক্ষার প্রস্তুতি নিচ্ছ?" })}
            className={`${field} py-3`}
          />
        </label>
        <label className="flex items-start gap-3 text-ink">
          <input name="consent" type="checkbox" required className="mt-1 h-5 w-5 shrink-0 accent-[#146c3a]" />
          <span className="text-sm leading-relaxed">
            {t({
              en: "I agree that Prep404 may share my name and school with the partner who confirms me, and text me about my application.",
              bn: "আমি রাজি যে Prep404 আমার নাম ও প্রতিষ্ঠান নিশ্চিতকারী পার্টনারকে জানাতে পারে এবং আবেদন নিয়ে আমাকে এসএমএস পাঠাতে পারে।",
            })}{" "}
            <Link href="/privacy/" className="underline">
              {t({ en: "Privacy policy", bn: "প্রাইভেসি নীতি" })}
            </Link>
          </span>
        </label>
      </div>
      {error && (
        <p role="alert" className="mt-5 rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-800">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={state === "sending"}
        className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-2xl bg-[#146c3a] px-6 font-display text-base font-bold text-white disabled:opacity-60"
      >
        {state === "sending" ? t({ en: "Sending…", bn: "পাঠানো হচ্ছে…" }) : t({ en: "Send application", bn: "আবেদন পাঠাও" })}
      </button>
    </form>
  );
}

function Page() {
  const { lang, t } = usePrefs();
  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 lg:grid-cols-[1fr_minmax(0,520px)] lg:py-16">
      <section>
        <p className="text-xs font-bold tracking-[0.12em] text-accent uppercase">{t({ en: "Access Pass · ৳0", bn: "অ্যাক্সেস পাস · ৳০" })}</p>
        <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-ink lg:text-5xl">
          {t({ en: "Can’t pay right now? Prep free.", bn: "এখন পে করতে পারছ না? ফ্রিতে প্রস্তুতি নাও।" })}
        </h1>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-2">
          {t({
            en: "Access Pass gives you everything in Pro Season for free. It’s approved through your school, madrasa or an NGO partner — so you never have to explain your family’s income on a screen.",
            bn: "অ্যাক্সেস পাসে প্রো সিজনের সবকিছু ফ্রি। এটা অনুমোদন হয় তোমার স্কুল, মাদ্রাসা বা এনজিও পার্টনারের মাধ্যমে — তাই স্ক্রিনে কখনো পরিবারের আয় ব্যাখ্যা করতে হবে না।",
          })}
        </p>
        <ul className="mt-8 space-y-3">
          {perks.map((p) => (
            <li key={p.en} className="flex gap-3 text-ink">
              <span aria-hidden className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#146c3a] text-[11px] font-bold text-white">
                ✓
              </span>
              {t(p)}
            </li>
          ))}
        </ul>
        <h2 className="mt-10 font-display text-xl font-bold text-ink">{t({ en: "How it works", bn: "কীভাবে কাজ করে" })}</h2>
        <ol className="mt-4 space-y-3">
          {steps.map((s, i) => (
            <li key={s.en} className="flex gap-3 text-ink-2">
              <span className="font-display font-extrabold text-accent">{lang === "bn" ? "১২৩"[i] : i + 1}.</span>
              {t(s)}
            </li>
          ))}
        </ol>
      </section>
      <Form />
    </div>
  );
}

export default function AccessPass() {
  return (
    <SiteShell>
      <Page />
    </SiteShell>
  );
}
