import { SiteShell } from "../components/SiteChrome";
import { DocHero } from "../components/DocKit";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service • Prep404",
  description:
    "Terms of Service governing use of the Prep404 web and mobile exam preparation platform, live mock exams, AI tutor, and paid season passes.",
};

export default function TermsPage() {
  return (
    <SiteShell contentLang="en">
      <DocHero
        eyebrow="Legal · Terms of Service"
        title="Terms of Service"
        lead="The rules and fair-use commitments for studying, taking live mock exams, and subscribing on Prep404."
      />
      <div className="mx-auto max-w-[1440px] px-5 py-14 lg:px-20">
        <article className="mx-auto max-w-4xl space-y-8 rounded-3xl border border-line bg-surface p-6 sm:p-12">
          <p className="border-b border-line pb-6 text-sm text-ink-2">
            <strong>Effective Date:</strong> October 2026 &nbsp;|&nbsp;{" "}
            <strong>Entity:</strong> Prep404 Technologies Ltd. (Dhaka, Bangladesh)
          </p>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-extrabold text-ink">1. Eligibility &amp; Accounts</h2>
            <p className="text-sm leading-relaxed text-ink-2">
              Prep404 is designed for HSC, A-Level, and Bangladesh university admission candidates. Each account is personal and limited to one active learner. Sharing credentials, automating submissions, or scraping question banks is prohibited and may result in suspension.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-extrabold text-ink">2. Subscriptions &amp; Billing</h2>
            <p className="text-sm leading-relaxed text-ink-2">
              Free accounts include daily practice and selected mock tests. Paid Pro and Elite plans are billed in BDT via bKash, Nagad, or supported payment gateways on <code>pay.prep404.app</code> and remain active for the stated billing period or admission season.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-extrabold text-ink">3. Exam Integrity &amp; AI Assistance</h2>
            <p className="text-sm leading-relaxed text-ink-2">
              Ranked live exams enforce anti-tampering checks and single-attempt grading. Ask Bhaiya AI explanations and human mentor replies are educational study aids and do not guarantee admission to any university.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-extrabold text-ink">4. Intellectual Property</h2>
            <p className="text-sm leading-relaxed text-ink-2">
              All curated questions, explanations, mock test blueprints, OMR layouts, and software belong to Prep404 Technologies Ltd. or their respective licensors.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-extrabold text-ink">5. Contact</h2>
            <p className="text-sm leading-relaxed text-ink-2">
              Questions regarding these Terms may be sent to{" "}
              <a href="mailto:support@prep404.app" className="font-semibold text-accent underline">
                support@prep404.app
              </a>
              .
            </p>
          </section>
        </article>
      </div>
    </SiteShell>
  );
}
