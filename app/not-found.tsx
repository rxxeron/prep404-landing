import Link from "next/link";
import { APP_URL, SiteShell } from "./components/SiteChrome";

export default function LandingNotFound() {
  return (
    <SiteShell contentLang="en">
      <section className="bg-cream px-5 py-20 text-plum-deep lg:px-20">
        <div className="mx-auto max-w-2xl rounded-[28px] border border-plum-deep/10 bg-white p-8 text-center shadow-sm sm:p-12">
          <div className="mx-auto inline-flex items-baseline gap-2 rounded-2xl border border-orange/25 bg-[#FFF3E6] px-7 py-3.5">
            <span className="font-display text-5xl font-extrabold tracking-tight text-plum-deep sm:text-6xl">4</span>
            <span className="font-display text-5xl font-extrabold tracking-tight text-[var(--orange-ink)] sm:text-6xl">04</span>
          </div>

          <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.16em] text-[var(--orange-ink)]">
            Page not found
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-plum-deep sm:text-4xl">
            Failure not found — just this route
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-plum-deep/75">
            The link you followed may be outdated or mistyped. Jump back to the main Prep404 page or open the student web app.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex min-h-12 items-center justify-center rounded-xl bg-orange px-6 font-display text-sm font-bold text-plum-deep transition hover:brightness-105"
            >
              Back to Home
            </Link>
            <a
              href={APP_URL}
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-plum-deep/15 bg-white px-6 font-display text-sm font-semibold text-plum-deep transition hover:bg-cream"
            >
              Open Web App
            </a>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
