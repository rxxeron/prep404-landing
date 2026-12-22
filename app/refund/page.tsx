import { SiteShell } from "../components/SiteChrome";
import { DocHero } from "../components/DocKit";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund Policy • Prep404",
  description:
    "Prep404 Refund & Cancellation Policy for bKash, Nagad, and digital season pass purchases in Bangladesh.",
};

export default function RefundPolicyPage() {
  return (
    <SiteShell contentLang="en">
      <DocHero
        eyebrow="Legal · Billing & Refunds"
        title="Refund Policy"
        lead="Clear, student-friendly rules for duplicate payments, verification issues, and plan cancellations."
      />
      <div className="mx-auto max-w-[1440px] px-5 py-14 lg:px-20">
        <article className="mx-auto max-w-4xl space-y-8 rounded-3xl border border-line bg-surface p-6 sm:p-12">
          <p className="border-b border-line pb-6 text-sm text-ink-2">
            <strong>Effective Date:</strong> October 2026 &nbsp;|&nbsp;{" "}
            <strong>Support:</strong> support@prep404.app
          </p>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-extrabold text-ink">1. Duplicate or Failed Activation</h2>
            <p className="text-sm leading-relaxed text-ink-2">
              If you were charged twice via bKash or Nagad, or your payment was verified but your plan did not activate within 24 hours, you are eligible for a <strong>100% refund</strong> to your original mobile wallet within 3–5 business days.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-extrabold text-ink">2. 7-Day Fair-Use Refund Window</h2>
            <p className="text-sm leading-relaxed text-ink-2">
              For first-time Pro or Elite purchases, you may request a full refund within <strong>7 days</strong> of purchase provided fewer than 2 ranked full-length mock exams and fewer than 10 AI tutor turns have been consumed on the paid entitlement.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-extrabold text-ink">3. How to Request a Refund</h2>
            <p className="text-sm leading-relaxed text-ink-2">
              Email{" "}
              <a href="mailto:support@prep404.app?subject=Refund%20Request" className="font-semibold text-accent underline">
                support@prep404.app
              </a>{" "}
              with your registered email/phone, bKash or Nagad Transaction ID (TrxID), and payment amount. Our finance team reviews every request under dual-control verification.
            </p>
          </section>
        </article>
      </div>
    </SiteShell>
  );
}
