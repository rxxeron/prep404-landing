"use client";

import { useState } from "react";

interface FaqItem {
  q: string;
  a: string;
}

const faqs: FaqItem[] = [
  {
    q: "Does Prep404 support English Medium & Cambridge/Edexcel A-Level candidates?",
    a: "Yes! Prep404 features custom curriculum pathways for both HSC (Bangla & English Version) and Cambridge/Edexcel A-Levels. Questions, scientific terms, and explanation notations match your specific academic syllabus.",
  },
  {
    q: "How does the Socratic AI differ from standard ChatGPT or search engines?",
    a: "Generic AI chatbots immediately output the final answer key, which degrades active problem-solving retention during timed exams. Prep404's Socratic AI tutor diagnoses where your logic is stuck and yields progressive, hint-based scaffolding without spoiling the answer.",
  },
  {
    q: "How does the 1v1 PvP speed battle system work?",
    a: "Our backend runs on a high-throughput Redis 7.2 in-memory battle engine. When you initiate matchmaking, you are paired in under 50ms with a candidate of comparable league rating. You answer identical timed problem sets synchronously over WebSockets.",
  },
  {
    q: "How does negative marking work in full mock exams?",
    a: "Our exam simulator enforces the official 0.25 negative marking penalty for incorrect choices on 1-mark questions, accurately reflecting NSU, BRACU, and BCS testing standards. This trains candidates to strategically manage uncertainty and eliminate blind guessing.",
  },
  {
    q: "Can I practice questions and formula revisions offline?",
    a: "Yes. The Prep404 client stores your active practice maps, question sets, and FSRS spaced repetition review cards locally on your device, allowing you to revise seamlessly even with low or intermittent connectivity.",
  },
  {
    q: "Which payment channels are supported for Pro subscriptions?",
    a: "We support seamless, instant one-tap local payments via bKash Direct, Nagad, Rocket, as well as all major Visa/Mastercard debit and credit cards with instant automated plan activation.",
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            className="rounded-xl border border-gray-800 bg-gray-900/60 overflow-hidden transition-all duration-200 hover:border-gray-700"
          >
            <button
              onClick={() => toggle(idx)}
              className="flex w-full items-center justify-between p-5 text-left font-semibold text-white transition hover:text-blue-400 cursor-pointer"
            >
              <span className="text-base md:text-lg pr-4">{faq.q}</span>
              <span
                className={`text-xl text-gray-400 transition-transform duration-200 ${
                  isOpen ? "rotate-45 text-blue-400" : ""
                }`}
              >
                +
              </span>
            </button>

            {isOpen && (
              <div className="border-t border-gray-800/80 px-5 pb-5 pt-3 text-sm text-gray-300 leading-relaxed">
                {faq.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
