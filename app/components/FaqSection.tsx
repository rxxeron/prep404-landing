"use client";

import { useId, useState } from "react";
import { usePrefs } from "./Prefs";

type L = { en: string; bn: string };

const faqs: { q: L; a: L }[] = [
  {
    q: { en: "Is the question bank based on real past papers?", bn: "প্রশ্নব্যাংক কি আসল পুরনো প্রশ্ন থেকে?" },
    a: {
      en: "Yes. 18,000+ questions from DU, BUET, medical and private university papers since 2010, each checked by teachers and tagged by topic and difficulty.",
      bn: "হ্যাঁ। ২০১০ থেকে ঢাবি, বুয়েট, মেডিকেল ও প্রাইভেট বিশ্ববিদ্যালয়ের ১৮,০০০+ প্রশ্ন — প্রতিটি শিক্ষকের যাচাই করা, টপিক ও কঠিনতা অনুযায়ী সাজানো।",
    },
  },
  {
    q: { en: "Can I use Prep404 on a computer?", bn: "কম্পিউটারে কি Prep404 চালানো যায়?" },
    a: {
      en: "Yes. Start free on the web from any browser — your progress syncs with the Android app on the same account.",
      bn: "হ্যাঁ। যেকোনো ব্রাউজারে ওয়েবে ফ্রি শুরু করো — একই অ্যাকাউন্টে অ্যান্ড্রয়েড অ্যাপের সাথে অগ্রগতি সিঙ্ক হবে।",
    },
  },
  {
    q: { en: "How do bKash and Nagad payments work?", bn: "বিকাশ ও নগদে পেমেন্ট কীভাবে হয়?" },
    a: {
      en: "Pick a plan, pay with bKash, Nagad, Rocket or card, and your plan activates automatically. You can also send money and we match it by SMS, or a parent can pay through a share link.",
      bn: "প্ল্যান বেছে বিকাশ, নগদ, রকেট বা কার্ডে পে করো — প্ল্যান নিজে থেকেই চালু হবে। সেন্ড মানি করলে SMS দিয়ে মিলিয়ে নিই, অথবা অভিভাবক শেয়ার লিংকে পে করতে পারেন।",
    },
  },
  {
    q: { en: "Does it work offline?", bn: "অফলাইনে কি কাজ করে?" },
    a: {
      en: "Your due review cards and downloaded question sets work offline. Results sync the next time you are online.",
      bn: "রিভিউ কার্ড ও ডাউনলোড করা প্রশ্নসেট অফলাইনে চলে। অনলাইনে এলে ফলাফল সিঙ্ক হয়।",
    },
  },
  {
    q: { en: "Is my data safe?", bn: "আমার তথ্য কি নিরাপদ?" },
    a: {
      en: "We never sell your data. Results and chats are encrypted, and you can delete your account at any time. See our privacy policy for details.",
      bn: "আমরা কখনো তোমার তথ্য বিক্রি করি না। ফলাফল ও চ্যাট এনক্রিপ্টেড, যেকোনো সময় অ্যাকাউন্ট মুছে ফেলা যায়। বিস্তারিত প্রাইভেসি পলিসিতে।",
    },
  },
];

export default function FaqSection() {
  const { t } = usePrefs();
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();

  return (
    <div className="space-y-3">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        const panel = `${base}-p${i}`;
        return (
          <div
            key={i}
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
              {t(f.a)}
            </div>
          </div>
        );
      })}
    </div>
  );
}
