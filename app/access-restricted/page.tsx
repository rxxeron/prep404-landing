import Link from "next/link";
import { APP_URL, SiteShell } from "../components/SiteChrome";

export default function LandingAccessRestrictedPage() {
  return (
    <SiteShell contentLang="en">
      <section className="bg-cream px-5 py-20 text-plum-deep lg:px-20">
        <div className="mx-auto max-w-2xl rounded-[28px] border border-plum-deep/10 bg-white p-8 shadow-sm sm:p-12">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-orange/30 bg-[#FFF3E6] text-orange">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current" strokeWidth="2">
                <rect x="4" y="11" width="16" height="10" rx="2" />
                <path d="M8 11V7a4 4 0 1 1 8 0v4" />
              </svg>
            </div>
            <div>
              <span className="inline-flex rounded-full bg-plum-deep px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                403 · Access Restricted
              </span>
              <h1 className="mt-3 font-display text-2xl font-extrabold text-plum-deep sm:text-3xl">
                This portal requires authorized access
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-plum-deep/75">
                You tried to open a restricted faculty, mentor, or administrative area. Switch to an authorized account or return to your student learning workspace.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={APP_URL}
              className="inline-flex min-h-12 items-center justify-center rounded-xl bg-orange px-6 font-display text-sm font-bold text-plum-deep transition hover:brightness-105"
            >
              Go to Student App
            </a>
            <Link
              href="/"
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-plum-deep/15 bg-white px-6 font-display text-sm font-semibold text-plum-deep transition hover:bg-cream"
            >
              Prep404 Home
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
