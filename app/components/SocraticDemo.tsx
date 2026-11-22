"use client";

import { useState } from "react";

interface Option {
  id: string;
  text: string;
}

export default function SocraticDemo() {
  const [selected, setSelected] = useState<string | null>(null);
  const [hintStep, setHintStep] = useState<number>(0);

  const options: Option[] = [
    { id: "A", text: "0" },
    { id: "B", text: "1" },
    { id: "C", text: "2" },
    { id: "D", text: "π" },
  ];

  const handleSelect = (id: string) => {
    if (selected) return;
    setSelected(id);
  };

  const handleReset = () => {
    setSelected(null);
    setHintStep(0);
  };

  return (
    <div className="relative mx-auto max-w-3xl overflow-hidden rounded-2xl border border-gray-800 bg-gray-900/90 p-6 md:p-8 shadow-2xl backdrop-blur-md">
      {/* Decorative gradient top bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-emerald-400" />

      {/* Header bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-gray-800 pb-4">
        <span className="rounded-md bg-blue-500/10 px-3 py-1 text-xs font-bold text-blue-400 border border-blue-500/20">
          NSU & BRACU Engineering • Calculus Section
        </span>
        <div className="flex items-center gap-1.5 font-mono text-sm font-semibold text-amber-400">
          <span>⏱️ 00:45 Remaining</span>
        </div>
      </div>

      {/* Question Text */}
      <div className="mb-6 text-lg md:text-xl font-medium text-white leading-relaxed">
        নিচের সমাকলনটির (Definite Integral) সঠিক মান কোনটি?
        <div className="mt-3 inline-block rounded-lg bg-white/5 px-4 py-2 font-serif text-xl italic text-blue-300 border border-white/10 shadow-inner">
          ∫₀^π sin(x) dx
        </div>
      </div>

      {/* Options Grid */}
      <div className="mb-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {options.map((opt) => {
          const isCorrect = opt.id === "C";
          const isUserChoice = selected === opt.id;

          let btnClasses =
            "flex items-center gap-3 rounded-xl border border-gray-800 bg-gray-800/50 p-4 text-left transition-all duration-200 hover:border-blue-500/50 hover:bg-gray-800";
          let badgeClasses =
            "flex h-7 w-7 items-center justify-center rounded-lg bg-white/10 text-xs font-bold text-gray-200";

          if (selected) {
            if (isCorrect) {
              btnClasses =
                "flex items-center gap-3 rounded-xl border border-emerald-500 bg-emerald-500/10 p-4 text-left text-white";
              badgeClasses =
                "flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500 text-xs font-bold text-white shadow-sm";
            } else if (isUserChoice) {
              btnClasses =
                "flex items-center gap-3 rounded-xl border border-red-500 bg-red-500/10 p-4 text-left text-white";
              badgeClasses =
                "flex h-7 w-7 items-center justify-center rounded-lg bg-red-500 text-xs font-bold text-white";
            }
          }

          return (
            <button
              key={opt.id}
              onClick={() => handleSelect(opt.id)}
              disabled={selected !== null}
              className={btnClasses}
            >
              <span className={badgeClasses}>{opt.id}</span>
              <span className="font-semibold text-base">{opt.text}</span>
            </button>
          );
        })}
      </div>

      {/* Action Controls */}
      <div className="flex flex-wrap items-center gap-3">
        <button
          onClick={() => setHintStep((prev) => (prev === 0 ? 1 : prev))}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-purple-500/20 hover:from-purple-500 hover:to-indigo-500 transition-all cursor-pointer"
        >
          ✨ Need a Socratic Hint? (Progressive Guidance)
        </button>

        {selected && (
          <button
            onClick={handleReset}
            className="rounded-xl border border-gray-700 bg-gray-800 px-4 py-2.5 text-sm font-semibold text-gray-300 hover:bg-gray-700 hover:text-white transition cursor-pointer"
          >
            ↺ Reset Question
          </button>
        )}
      </div>

      {/* Socratic Hint Progression Box */}
      {hintStep > 0 && (
        <div className="mt-5 rounded-xl border border-purple-500/30 bg-purple-950/20 p-4 animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="mb-2 flex items-center gap-2 font-bold text-sm text-purple-300">
            <span>🧠 Socratic AI Step-by-Step Guidance</span>
          </div>

          <div className="space-y-3 text-sm text-gray-200">
            <div className="border-b border-purple-500/20 pb-2">
              <strong className="text-purple-400">ধাপ ১:</strong> স্মরণ করুন, sin(x)
              এর সাধারণ অনির্দিষ্ট সমাকলন (Indefinite Integral) কী হয়?
              <span className="ml-2 font-serif text-blue-300 italic">
                ∫ sin(x) dx = -cos(x)
              </span>
              ।
            </div>

            {hintStep >= 2 ? (
              <div className="pt-1">
                <strong className="text-purple-400">ধাপ ২:</strong> এবার নির্দিষ্ট
                সীমার মান (0 থেকে π) বসিয়ে বিয়োগ করুন:
                <div className="mt-1 font-serif text-blue-300 italic">
                  [-cos(π)] - [-cos(0)] = -(-1) - (-1) = 1 + 1 = 2
                </div>
              </div>
            ) : (
              <button
                onClick={() => setHintStep(2)}
                className="mt-2 text-xs font-semibold text-purple-300 underline hover:text-purple-200 cursor-pointer"
              >
                Show Next Hint Step →
              </button>
            )}
          </div>
        </div>
      )}

      {/* Result Banner */}
      {selected && (
        <div
          className={`mt-5 rounded-xl p-4 text-sm font-medium border ${
            selected === "C"
              ? "border-emerald-500/40 bg-emerald-950/30 text-emerald-300"
              : "border-red-500/40 bg-red-950/30 text-red-300"
          }`}
        >
          {selected === "C" ? (
            <div>
              🎉 <strong>চমৎকার! সঠিক উত্তর (C: 2)।</strong>
              <p className="mt-1 text-xs text-emerald-400/90">
                ∫ sin(x) dx = -cos(x)। সীমার মান বসালে: [-cos(π)] - [-cos(0)] =
                -(-1) - (-1) = 2। আপনি <strong>+১.০ মার্ক</strong> এবং{" "}
                <strong>+২৫ XP</strong> অর্জন করেছেন!
              </p>
            </div>
          ) : (
            <div>
              ❌ <strong>ভুল উত্তর! সঠিক উত্তর হলো (C: 2)।</strong>
              <p className="mt-1 text-xs text-red-400/90">
                নেগেটিভ মার্কিং পেনাল্টি: <strong>-০.২৫</strong>। সক্রেটিক এআই
                টিউটরের ইঙ্গিত দেখে ধারণা স্পষ্ট করুন।
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
