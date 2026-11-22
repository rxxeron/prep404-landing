import Link from "next/link";
import SocraticDemo from "./components/SocraticDemo";
import FaqSection from "./components/FaqSection";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0B0F19] text-[#F9FAFB]">
      {/* 1. STICKY NAVIGATION BAR */}
      <header className="sticky top-0 z-50 border-b border-gray-800/80 bg-[#0B0F19]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF2DF] overflow-hidden shadow-lg shadow-[#F28C28]/20 border border-[#F28C28]/20">
              <img src="/prep404_square_logo_cream.png" alt="Prep404 Logo" className="h-full w-full object-contain" />
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-tight text-white block">
                Prep<span className="text-[#F28C28]">404</span>
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#F28C28] block -mt-1">
                Failure Not Found
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
            <a href="#features" className="hover:text-white transition">Features</a>
            <a href="#demo" className="hover:text-white transition">Interactive Demo</a>
            <a href="#universities" className="hover:text-white transition">Universities</a>
            <a href="#leagues" className="hover:text-white transition">Leagues</a>
            <a href="#pricing" className="hover:text-white transition">Pricing</a>
            <a href="#faq" className="hover:text-white transition">FAQ</a>
          </nav>

          <div className="flex items-center gap-4">
            <Link
              href="/privacy/"
              className="hidden sm:inline-block rounded-lg border border-gray-700/80 px-3.5 py-1.5 text-xs font-semibold text-gray-300 hover:border-gray-500 hover:text-white transition"
            >
              Privacy Policy
            </Link>
            <a
              href="#demo"
              className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 hover:bg-blue-500 transition"
            >
              Try Free Demo
            </a>
          </div>
        </div>
      </header>

      {/* 2. HERO SECTION */}
      <section className="relative overflow-hidden pt-20 pb-16 md:pt-28 md:pb-24 text-center">
        {/* Ambient lighting glows */}
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-gradient-to-br from-blue-600/20 via-purple-600/10 to-transparent blur-3xl" />

        <div className="relative mx-auto max-w-5xl px-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold text-blue-400 mb-6">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Next-Generation Exam & Socratic AI Engine
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1] mb-6">
            Stop Memorizing Answers.<br />
            <span className="bg-gradient-to-r from-blue-400 via-purple-300 to-emerald-400 bg-clip-text text-transparent">
              Master Exams with 1v1 Battles & Socratic AI.
            </span>
          </h1>

          <p className="mx-auto max-w-3xl text-base sm:text-xl text-gray-400 mb-10 leading-relaxed font-normal">
            Engineered for <span className="text-white font-medium">NSU, BRACU, IUB, AUST, UIU</span> admission tests and national competitive exams.
            Experience 120 FPS KaTeX math typesetting, real-time multiplayer speed battles, negative marking calibration, and progressive Socratic hints.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
            <a
              href="#demo"
              className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-7 py-3.5 text-base font-bold text-white shadow-xl shadow-blue-600/30 hover:from-blue-500 hover:to-indigo-500 hover:scale-[1.02] transition-all cursor-pointer"
            >
              🚀 Try Socratic Demo Now
            </a>
            <a
              href="#features"
              className="rounded-xl border border-gray-700 bg-gray-900/60 px-7 py-3.5 text-base font-semibold text-gray-200 hover:bg-gray-800 hover:border-gray-600 transition"
            >
              Explore Features
            </a>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 rounded-2xl border border-gray-800 bg-gray-900/50 p-6 backdrop-blur-sm">
            <div className="text-center border-r border-gray-800/80 last:border-none">
              <div className="text-2xl sm:text-3xl font-extrabold text-white">15,000<span className="text-blue-500">+</span></div>
              <div className="text-xs sm:text-sm text-gray-400 font-medium mt-1">Past & Model Questions</div>
            </div>
            <div className="text-center md:border-r border-gray-800/80 last:border-none">
              <div className="text-2xl sm:text-3xl font-extrabold text-white">&lt; 50<span className="text-blue-500">ms</span></div>
              <div className="text-xs sm:text-sm text-gray-400 font-medium mt-1">Redis Battle Latency</div>
            </div>
            <div className="text-center border-r border-gray-800/80 last:border-none">
              <div className="text-2xl sm:text-3xl font-extrabold text-white">100<span className="text-blue-500">%</span></div>
              <div className="text-xs sm:text-sm text-gray-400 font-medium mt-1">High-DPI KaTeX Math</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-extrabold text-white">5<span className="text-blue-500"> Tiers</span></div>
              <div className="text-xs sm:text-sm text-gray-400 font-medium mt-1">Alpha to Omega Leagues</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE LIVE DEMO */}
      <section id="demo" className="py-20 border-t border-gray-800/80 bg-gradient-to-b from-[#0B0F19] via-[#0E1526] to-[#0B0F19]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-400">Live Interactive Sandbox</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-2 mb-4">
              Experience the Socratic Question Engine
            </h2>
            <p className="mx-auto max-w-2xl text-gray-400 text-sm sm:text-base">
              Try a real NSU/BRACU Engineering admission calculus question. Pick an answer, or click for progressive Socratic hints that build problem-solving intuition without giving away the solution.
            </p>
          </div>

          <SocraticDemo />
        </div>
      </section>

      {/* 4. CORE FEATURES GRID */}
      <section id="features" className="py-20 border-t border-gray-800/80">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-400">Engineered for Excellence</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-2 mb-4">
              Why Prep404 Outperforms Static Coaching
            </h2>
            <p className="mx-auto max-w-2xl text-gray-400 text-sm sm:text-base">
              Built on modern distributed architecture, cognitive memory science, and competitive gaming psychology.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="rounded-2xl border border-gray-800 bg-gray-900/60 p-7 hover:border-gray-700 transition">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-xl font-bold text-blue-400 border border-blue-500/20">
                ∑
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Native KaTeX Math Engine</h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                Zero blurry photos or unreadable equation scans. Every calculus formula, matrix, and chemical reaction renders at high-DPI vector precision.
              </p>
            </div>

            {/* Card 2 */}
            <div className="rounded-2xl border border-gray-800 bg-gray-900/60 p-7 hover:border-gray-700 transition">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-xl font-bold text-purple-400 border border-purple-500/20">
                ⚡
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Real-Time 1v1 PvP Battles</h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                Match with candidates across Bangladesh in under 50ms using our Redis 7.2 WebSockets engine. Train speed, composure, and accuracy under competitive pressure.
              </p>
            </div>

            {/* Card 3 */}
            <div className="rounded-2xl border border-gray-800 bg-gray-900/60 p-7 hover:border-gray-700 transition">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-xl font-bold text-emerald-400 border border-emerald-500/20">
                🤖
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Socratic AI Doubt Solver</h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                Rather than spoiling answers, our AI provides progressive cognitive scaffolding that pinpoints your conceptual gaps and guides your deduction.
              </p>
            </div>

            {/* Card 4 */}
            <div className="rounded-2xl border border-gray-800 bg-gray-900/60 p-7 hover:border-gray-700 transition">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10 text-xl font-bold text-amber-400 border border-amber-500/20">
                🔄
              </div>
              <h3 className="text-lg font-bold text-white mb-2">FSRS Spaced Repetition</h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                State-of-the-art Free Spaced Repetition Scheduler tracks your memory stability and formula decay, scheduling pinpoint revisions right before you forget.
              </p>
            </div>

            {/* Card 5 */}
            <div className="rounded-2xl border border-gray-800 bg-gray-900/60 p-7 hover:border-gray-700 transition">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10 text-xl font-bold text-red-400 border border-red-500/20">
                🎯
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Negative Marking Simulator</h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                Exact 0.25 penalty calibration accurately mirrors official NSU, BRACU, and standard varsity exam rules, eliminating reckless guesswork.
              </p>
            </div>

            {/* Card 6 */}
            <div className="rounded-2xl border border-gray-800 bg-gray-900/60 p-7 hover:border-gray-700 transition">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-xl font-bold text-cyan-400 border border-cyan-500/20">
                🏆
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Redis Instant Leaderboards</h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                Sub-millisecond nation-wide percentile rankings using Redis Sorted Sets (<code>ZSET</code>). Gauge your authentic ranking among 100,000+ candidates instantly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. TARGET UNIVERSITIES */}
      <section id="universities" className="py-20 border-t border-gray-800/80 bg-[#0D121F]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-400">Targeted Admission Pathways</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-2 mb-4">
              Tailored for Bangladesh&apos;s Elite Campuses
            </h2>
            <p className="mx-auto max-w-2xl text-gray-400 text-sm sm:text-base">
              Specific syllabi, weightage mapping, and historical question archives for both HSC (Bangla/English) and Cambridge/Edexcel A-Levels.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            <div className="rounded-xl border border-gray-800 bg-gray-900/70 p-5 text-center hover:border-blue-500/50 transition">
              <div className="text-2xl font-black text-blue-400 mb-1">NSU</div>
              <div className="text-xs font-medium text-gray-300">North South University</div>
              <div className="mt-3 text-[11px] font-semibold text-amber-400">Engineering & BBA</div>
            </div>

            <div className="rounded-xl border border-gray-800 bg-gray-900/70 p-5 text-center hover:border-blue-500/50 transition">
              <div className="text-2xl font-black text-blue-400 mb-1">BRACU</div>
              <div className="text-xs font-medium text-gray-300">BRAC University</div>
              <div className="mt-3 text-[11px] font-semibold text-amber-400">CS, EEE & Pharmacy</div>
            </div>

            <div className="rounded-xl border border-gray-800 bg-gray-900/70 p-5 text-center hover:border-blue-500/50 transition">
              <div className="text-2xl font-black text-blue-400 mb-1">IUB</div>
              <div className="text-xs font-medium text-gray-300">Independent University</div>
              <div className="mt-3 text-[11px] font-semibold text-amber-400">SEPS & SBE Units</div>
            </div>

            <div className="rounded-xl border border-gray-800 bg-gray-900/70 p-5 text-center hover:border-blue-500/50 transition">
              <div className="text-2xl font-black text-blue-400 mb-1">AUST</div>
              <div className="text-xs font-medium text-gray-300">Ahsanullah University</div>
              <div className="mt-3 text-[11px] font-semibold text-amber-400">Engineering & Arch</div>
            </div>

            <div className="col-span-2 sm:col-span-1 rounded-xl border border-gray-800 bg-gray-900/70 p-5 text-center hover:border-blue-500/50 transition">
              <div className="text-2xl font-black text-blue-400 mb-1">UIU</div>
              <div className="text-xs font-medium text-gray-300">United International Uni</div>
              <div className="mt-3 text-[11px] font-semibold text-amber-400">CSE & Data Science</div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. LEAGUES & GAMIFICATION */}
      <section id="leagues" className="py-20 border-t border-gray-800/80">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-400">Competitive Ranked Progression</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-2 mb-4">
              Climb from Alpha to Omega Tier
            </h2>
            <p className="mx-auto max-w-2xl text-gray-400 text-sm sm:text-base">
              Earn XP through daily practice streaks, speed battles, and flawless problem sets. Top performers promote each Sunday.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div className="rounded-2xl border border-gray-800 bg-gray-900/60 p-6 text-center border-t-4 border-t-slate-400">
              <div className="text-3xl mb-2">🛡️</div>
              <div className="text-lg font-extrabold text-white">Alpha</div>
              <div className="text-xs text-gray-400 mt-1">0 – 999 XP</div>
              <p className="text-xs text-gray-300 mt-3 leading-relaxed">Foundational drills & syllabus orientation.</p>
            </div>

            <div className="rounded-2xl border border-gray-800 bg-gray-900/60 p-6 text-center border-t-4 border-t-blue-500">
              <div className="text-3xl mb-2">⚔️</div>
              <div className="text-lg font-extrabold text-white">Beta</div>
              <div className="text-xs text-gray-400 mt-1">1,000 – 2,499 XP</div>
              <p className="text-xs text-gray-300 mt-3 leading-relaxed">Speed trials & multi-step formula synthesis.</p>
            </div>

            <div className="rounded-2xl border border-gray-800 bg-gray-900/60 p-6 text-center border-t-4 border-t-emerald-500">
              <div className="text-3xl mb-2">🏅</div>
              <div className="text-lg font-extrabold text-white">Gamma</div>
              <div className="text-xs text-gray-400 mt-1">2,500 – 4,999 XP</div>
              <p className="text-xs text-gray-300 mt-3 leading-relaxed">Timed mock simulations & negative marking mastery.</p>
            </div>

            <div className="rounded-2xl border border-gray-800 bg-gray-900/60 p-6 text-center border-t-4 border-t-purple-500">
              <div className="text-3xl mb-2">💎</div>
              <div className="text-lg font-extrabold text-white">Delta</div>
              <div className="text-xs text-gray-400 mt-1">5,000 – 9,999 XP</div>
              <p className="text-xs text-gray-300 mt-3 leading-relaxed">High-rank matchmaking & university track dominance.</p>
            </div>

            <div className="rounded-2xl border border-gray-800 bg-gradient-to-b from-gray-900 to-amber-950/30 p-6 text-center border-t-4 border-t-amber-400">
              <div className="text-3xl mb-2">👑</div>
              <div className="text-lg font-extrabold text-amber-300">Omega</div>
              <div className="text-xs text-gray-400 mt-1">10,000+ XP</div>
              <p className="text-xs text-gray-300 mt-3 leading-relaxed">Top 1% national contenders & merit scholarship prospects.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. PRICING PLANS */}
      <section id="pricing" className="py-20 border-t border-gray-800/80 bg-gradient-to-b from-[#0B0F19] via-[#0E1526] to-[#0B0F19]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-400">Transparent Subscriptions</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-2 mb-4">
              Invest in Your Campus Dream
            </h2>
            <p className="mx-auto max-w-2xl text-gray-400 text-sm sm:text-base">
              Accessible pricing with instant local activation via bKash and Nagad.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Free Cadet */}
            <div className="rounded-2xl border border-gray-800 bg-gray-900/60 p-8 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Cadet Free</h3>
                <div className="text-4xl font-black text-white mb-4">৳0 <span className="text-sm font-normal text-gray-400">/ forever</span></div>
                <p className="text-xs text-gray-400 mb-6">Explore the syllabus and maintain daily problem-solving streaks.</p>
                <ul className="space-y-3 text-sm text-gray-300 mb-8">
                  <li className="flex items-center gap-2"><span className="text-emerald-400 font-bold">✓</span> Daily Practice Map (10 Q/day)</li>
                  <li className="flex items-center gap-2"><span className="text-emerald-400 font-bold">✓</span> High-DPI KaTeX Math viewer</li>
                  <li className="flex items-center gap-2"><span className="text-emerald-400 font-bold">✓</span> 3 1v1 PvP speed battles daily</li>
                  <li className="flex items-center gap-2"><span className="text-emerald-400 font-bold">✓</span> Community discussion forum</li>
                </ul>
              </div>
              <a href="#demo" className="block w-full rounded-xl border border-gray-700 bg-gray-800 py-3 text-center text-sm font-semibold text-white hover:bg-gray-700 transition">
                Start Free Practice
              </a>
            </div>

            {/* Delta Pro Pass (Featured) */}
            <div className="relative rounded-2xl border-2 border-blue-500 bg-gradient-to-b from-[#131d33] to-gray-900 p-8 flex flex-col justify-between shadow-xl shadow-blue-500/20">
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-blue-600 px-4 py-1 text-[11px] font-extrabold uppercase tracking-wide text-white shadow-sm">
                Most Popular
              </span>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Delta Pro Pass</h3>
                <div className="text-4xl font-black text-white mb-4">৳499 <span className="text-sm font-normal text-gray-400">/ month</span></div>
                <p className="text-xs text-gray-400 mb-6">The essential toolkit for serious admission candidates.</p>
                <ul className="space-y-3 text-sm text-gray-300 mb-8">
                  <li className="flex items-center gap-2"><span className="text-emerald-400 font-bold">✓</span> Unlimited 1v1 PvP speed battles</li>
                  <li className="flex items-center gap-2"><span className="text-emerald-400 font-bold">✓</span> Complete 15,000+ Question Bank</li>
                  <li className="flex items-center gap-2"><span className="text-emerald-400 font-bold">✓</span> Unlimited Socratic AI hint streams</li>
                  <li className="flex items-center gap-2"><span className="text-emerald-400 font-bold">✓</span> FSRS Spaced Repetition memory engine</li>
                  <li className="flex items-center gap-2"><span className="text-emerald-400 font-bold">✓</span> Negative Marking Full Mocks</li>
                  <li className="flex items-center gap-2"><span className="text-emerald-400 font-bold">✓</span> National live percentile leaderboard</li>
                </ul>
              </div>
              <a href="#demo" className="block w-full rounded-xl bg-blue-600 py-3 text-center text-sm font-bold text-white shadow-lg shadow-blue-500/30 hover:bg-blue-500 transition">
                Upgrade to Delta Pro
              </a>
            </div>

            {/* Omega Season Pass */}
            <div className="rounded-2xl border border-gray-800 bg-gray-900/60 p-8 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Omega Season Pass</h3>
                <div className="text-4xl font-black text-white mb-4">৳1,299 <span className="text-sm font-normal text-gray-400">/ full season</span></div>
                <p className="text-xs text-gray-400 mb-6">Complete admission cycle coverage until your final exam.</p>
                <ul className="space-y-3 text-sm text-gray-300 mb-8">
                  <li className="flex items-center gap-2"><span className="text-emerald-400 font-bold">✓</span> Everything in Delta Pro Pass</li>
                  <li className="flex items-center gap-2"><span className="text-emerald-400 font-bold">✓</span> All Private Uni Archives (NSU, BRAC, IUB, AUST)</li>
                  <li className="flex items-center gap-2"><span className="text-emerald-400 font-bold">✓</span> Readiness Analytics Gauge & Heatmap</li>
                  <li className="flex items-center gap-2"><span className="text-emerald-400 font-bold">✓</span> Priority VIP Doubt Resolution</li>
                </ul>
              </div>
              <a href="#demo" className="block w-full rounded-xl border border-purple-500/50 bg-gradient-to-r from-purple-600 to-indigo-600 py-3 text-center text-sm font-bold text-white hover:opacity-90 transition">
                Join Omega Season
              </a>
            </div>
          </div>

          <div className="mt-8 text-center text-xs text-gray-400 font-medium">
            Supported Payment Channels: <strong className="text-white">bKash Direct • Nagad • Rocket • Visa/Mastercard</strong>
          </div>
        </div>
      </section>

      {/* 8. FAQ SECTION */}
      <section id="faq" className="py-20 border-t border-gray-800/80">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-400">Got Questions?</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-2 mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <FaqSection />
        </div>
      </section>

      {/* 9. BOTTOM CALL TO ACTION */}
      <section className="py-20 border-t border-gray-800/80 text-center">
        <div className="mx-auto max-w-4xl px-6">
          <div className="rounded-3xl border border-blue-500/30 bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-transparent p-10 md:p-14 shadow-2xl">
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
              Ready to Secure Your University Seat?
            </h2>
            <p className="mx-auto max-w-xl text-gray-300 text-sm sm:text-base mb-8">
              Join thousands of ambitious candidates leveling up their problem-solving speed and securing top percentiles.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="#demo"
                className="rounded-xl bg-blue-600 px-7 py-3.5 text-base font-bold text-white shadow-xl shadow-blue-600/30 hover:bg-blue-500 transition"
              >
                Get Started Free
              </a>
              <Link
                href="/privacy/"
                className="rounded-xl border border-gray-700 bg-gray-900/60 px-7 py-3.5 text-base font-semibold text-gray-200 hover:bg-gray-800 transition"
              >
                Read Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 10. FOOTER */}
      <footer className="border-t border-gray-800 bg-[#080B12] py-14 text-sm text-gray-400">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
            <div>
              <Link href="/" className="flex items-center gap-3 mb-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FFF2DF] overflow-hidden border border-[#F28C28]/20">
                  <img src="/prep404_square_logo_cream.png" alt="Prep404 Logo" className="h-full w-full object-contain" />
                </div>
                <div>
                  <span className="text-lg font-bold text-white block">
                    Prep<span className="text-[#F28C28]">404</span>
                  </span>
                  <span className="text-[9px] font-bold uppercase tracking-wider text-[#F28C28] block -mt-0.5">
                    Failure Not Found
                  </span>
                </div>
              </Link>
              <p className="text-xs text-gray-400 leading-relaxed">
                Next-Generation Competitive Examination & Gamified Socratic AI Learning Platform for Bangladeshi candidates.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Platform</h4>
              <ul className="space-y-2 text-xs">
                <li><a href="#features" className="hover:text-white transition">Features</a></li>
                <li><a href="#demo" className="hover:text-white transition">Interactive Demo</a></li>
                <li><a href="#universities" className="hover:text-white transition">Universities</a></li>
                <li><a href="#leagues" className="hover:text-white transition">League Tiers</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Universities</h4>
              <ul className="space-y-2 text-xs">
                <li><a href="#universities" className="hover:text-white transition">North South University (NSU)</a></li>
                <li><a href="#universities" className="hover:text-white transition">BRAC University (BRACU)</a></li>
                <li><a href="#universities" className="hover:text-white transition">Independent University (IUB)</a></li>
                <li><a href="#universities" className="hover:text-white transition">AUST & UIU</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Legal & Support</h4>
              <ul className="space-y-2 text-xs">
                <li><Link href="/privacy/" className="hover:text-white transition">Privacy Policy</Link></li>
                <li><a href="mailto:support@prep404.com" className="hover:text-white transition">support@prep404.com</a></li>
                <li><a href="mailto:privacy@prep404.com" className="hover:text-white transition">privacy@prep404.com</a></li>
                <li><span className="text-gray-500">Dhaka, Bangladesh</span></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800/80 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <div>
              © 2026 Prep404 Technologies Ltd. All rights reserved.
            </div>
            <div className="flex gap-6">
              <Link href="/privacy/" className="hover:text-blue-400 transition">Privacy Policy</Link>
              <a href="#faq" className="hover:text-blue-400 transition">Terms of Service</a>
              <a href="mailto:support@prep404.com" className="hover:text-blue-400 transition">Contact Support</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
