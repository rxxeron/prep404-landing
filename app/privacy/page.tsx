import { SiteShell } from "../components/SiteChrome";
import { DocHero } from "../components/DocKit";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy • Prep404",
  description:
    "Official Privacy Policy of Prep404. Learn how we collect, safeguard, and respect candidate data, test results, and Socratic AI interactions.",
};


export default function PrivacyPolicyPage() {
  return (
    <SiteShell contentLang="en">
      <DocHero
        eyebrow="Legal"
        title="Privacy Policy"
        lead="How Prep404 collects, protects and respects learner data, test results and AI tutor conversations."
      />
      <div className="mx-auto max-w-[1440px] px-5 py-14 lg:px-20">
        <article className="mx-auto max-w-4xl rounded-3xl border border-line bg-surface p-6 sm:p-12">
          <p className="mb-8 border-b border-line pb-6 text-sm text-ink-2"><strong>Effective Date:</strong> October 2026 &nbsp;|&nbsp;{" "}
              <strong>Last Updated:</strong> December 24, 2026 &nbsp;|&nbsp;{" "}
              <strong>Entity:</strong> Prep404 Technologies Ltd. (Dhaka, Bangladesh)</p>
          {/* Quick Summary Pill */}
          <div className="mb-10 rounded-2xl bg-plum-deep p-6 text-sm text-cream/85 leading-relaxed">
            <strong className="mb-1 block font-display text-base font-extrabold text-white">
              🔒 Executive Privacy Pledge
            </strong>
            Prep404 exists to help students master university admission tests and competitive exams.{" "}
            <strong>We do not sell, rent, or monetize your personal information or study data with third-party advertisers.</strong>{" "}
            Your learning analytics, test scores, and Socratic AI queries are processed solely to personalize your study path and power real-time competitive features.
          </div>

          {/* Table of Contents */}
          <div className="mb-12 rounded-2xl border border-line bg-bg p-6 text-sm">
            <h3 className="mb-3 text-xs font-bold tracking-[0.12em] text-accent uppercase">
              Table of Contents
            </h3>
            <ol className="list-decimal list-inside space-y-1.5 text-ink-2">
              <li><a href="#section-1" className="inline-flex min-h-8 items-center hover:text-ink transition">Introduction & Scope</a></li>
              <li><a href="#section-2" className="inline-flex min-h-8 items-center hover:text-ink transition">Information We Collect</a></li>
              <li><a href="#section-3" className="inline-flex min-h-8 items-center hover:text-ink transition">How We Use Your Information</a></li>
              <li><a href="#section-4" className="inline-flex min-h-8 items-center hover:text-ink transition">Socratic AI & Automated Processing</a></li>
              <li><a href="#section-5" className="inline-flex min-h-8 items-center hover:text-ink transition">Signing In</a></li>
              <li><a href="#section-6" className="inline-flex min-h-8 items-center hover:text-ink transition">Data Sharing & Third-Party Service Providers</a></li>
              <li><a href="#section-7" className="inline-flex min-h-8 items-center hover:text-ink transition">Data Retention & Deletion Rights</a></li>
              <li><a href="#section-8" className="inline-flex min-h-8 items-center hover:text-ink transition">Student & Minor Protections</a></li>
              <li><a href="#section-9" className="inline-flex min-h-8 items-center hover:text-ink transition">Security Safeguards & Encryption</a></li>
              <li><a href="#section-10" className="inline-flex min-h-8 items-center hover:text-ink transition">Contact Us & Grievance Officer</a></li>
            </ol>
          </div>

          {/* Section 1 */}
          <section id="section-1" className="mb-10">
            <h2 className="mb-3 font-display text-xl font-extrabold text-ink sm:text-2xl">
              1. Introduction & Scope
            </h2>
            <p className="text-ink-2 text-sm leading-relaxed mb-3">
              Prep404 (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) operates the Prep404 mobile application (Flutter client), web application, and backend infrastructure. This Privacy Policy details our policies regarding the collection, usage, storage, and disclosure of personal data when you access or use our platform.
            </p>
            <p className="text-ink-2 text-sm leading-relaxed">
              By registering an account or using practice, mock exams and battles, you consent to the data collection and practices described in this document.
            </p>
          </section>

          {/* Section 2 */}
          <section id="section-2" className="mb-10">
            <h2 className="mb-3 font-display text-xl font-extrabold text-ink sm:text-2xl">
              2. Information We Collect
            </h2>
            <p className="text-ink-2 text-sm leading-relaxed mb-4">
              We collect information to deliver a customized, high-performance competitive exam preparation experience:
            </p>
            <div className="space-y-4">
              <div className="rounded-2xl border border-line bg-bg p-4">
                <h4 className="font-display font-bold text-ink text-sm mb-1">A. Account Details</h4>
                <p className="text-xs text-ink-2 leading-relaxed">
                  Your name and email address, an optional Bangladesh mobile number, academic batch (e.g., HSC &apos;24, A-Level &apos;24), and curriculum medium (Bangla Version, English Version, Cambridge/Edexcel).
                </p>
              </div>

              <div className="rounded-2xl border border-line bg-bg p-4">
                <h4 className="font-display font-bold text-ink text-sm mb-1">B. Academic & Target University Preferences</h4>
                <p className="text-xs text-ink-2 leading-relaxed">
                  Your selected target institutions (such as North South University, BRAC University, Independent University Bangladesh, AUST, UIU, or BCS), chosen discipline/faculty (Engineering, BBA, Pharmacy), and syllabus milestones.
                </p>
              </div>

              <div className="rounded-2xl border border-line bg-bg p-4">
                <h4 className="font-display font-bold text-ink text-sm mb-1">C. Learning Analytics & Cognitive Telemetry</h4>
                <p className="text-xs text-ink-2 leading-relaxed">
                  Question response submissions, time elapsed per item, accuracy rates, negative marking scores, topic mastery ratings, and FSRS (Free Spaced Repetition Scheduler) memory stability and retention coefficients.
                </p>
              </div>

              <div className="rounded-2xl border border-line bg-bg p-4">
                <h4 className="font-display font-bold text-ink text-sm mb-1">D. Real-time Multiplayer & PvP Records</h4>
                <p className="text-xs text-ink-2 leading-relaxed">
                  Match records, win/loss tallies, speed-battle timestamps, league rating points (XP), and national leaderboard standings.
                </p>
              </div>

              <div className="rounded-2xl border border-line bg-bg p-4">
                <h4 className="font-display font-bold text-ink text-sm mb-1">E. Device & Technical Logs</h4>
                <p className="text-xs text-ink-2 leading-relaxed">
                  The kind of device, app version and error reports, and an address for notifications if you turn them on. Our servers keep a technical log of requests and errors for 30 days, without your internet address. It helps us find and fix problems.
                </p>
              </div>
            </div>
          </section>

          {/* Section 3 */}
          <section id="section-3" className="mb-10">
            <h2 className="mb-3 font-display text-xl font-extrabold text-ink sm:text-2xl">
              3. How We Use Your Information
            </h2>
            <p className="text-ink-2 text-sm leading-relaxed mb-3">
              Your data is utilized strictly for educational and operational functions:
            </p>
            <ul className="list-disc list-inside space-y-2 text-sm text-ink-2 leading-relaxed marker:text-orange">
              <li><strong>Curriculum Personalization:</strong> Calibrating practice difficulty and generating countdowns toward your specific university entrance exams.</li>
              <li><strong>FSRS Spaced Repetition:</strong> Forecasting formula forgetting curves and prompting daily revision intervals.</li>
              <li><strong>Leaderboards:</strong> Working out ranks and leagues. Other learners see your first name and an initial.</li>
              <li><strong>Fraud Prevention & Integrity:</strong> Recording how long each answer takes, so that ranked exams stay fair.</li>
              <li><strong>Payment Processing:</strong> Reconciling subscription purchases through bKash and Nagad.</li>
            </ul>
          </section>

          {/* Section 4 */}
          <section id="section-4" className="mb-10">
            <h2 className="mb-3 font-display text-xl font-extrabold text-ink sm:text-2xl">
              4. Socratic AI & Automated Processing
            </h2>
            <p className="text-ink-2 text-sm leading-relaxed mb-3">
              Prep404 incorporates a specialized Socratic AI Doubt Solver. When you request a hint or ask for formula clarification:
            </p>
            <ul className="list-disc list-inside space-y-2 text-sm text-ink-2 leading-relaxed marker:text-orange">
              <li>Your message goes over an encrypted connection to our own tutor model, on servers we rent from Modal.</li>
              <li>Prompts are processed strictly to yield progressive educational hints, not for commercial profiling.</li>
              <li>We do not give or sell your messages to other companies to train their models.</li>
            </ul>
          </section>

          {/* Section 5 */}
          <section id="section-5" className="mb-10">
            <h2 className="mb-3 font-display text-xl font-extrabold text-ink sm:text-2xl">
              5. Signing In
            </h2>
            <p className="text-ink-2 text-sm leading-relaxed">
              You sign in through Supabase, with Google or with your email address. Sign out when you use a shared device. If you think somebody else uses your account, write to us and we will help.
            </p>
          </section>

          {/* Section 6 */}
          <section id="section-6" className="mb-10">
            <h2 className="mb-3 font-display text-xl font-extrabold text-ink sm:text-2xl">
              6. Data Sharing & Third-Party Service Providers
            </h2>
            <p className="text-ink-2 text-sm leading-relaxed mb-3">
              We use these companies to run Prep404:
            </p>
            <ul className="list-disc list-inside space-y-2 text-sm text-ink-2 leading-relaxed marker:text-orange">
              <li><strong>Payment Gateways:</strong> bKash and Nagad. Prep404 never accesses or stores your bKash PIN, bank passwords, or card CVVs.</li>
              <li><strong>Servers:</strong> Our database runs on our own server at Amazon Web Services, in Sydney. Our websites run on Cloudflare.</li>
              <li><strong>Sign-in:</strong> Supabase keeps your email address and your sign-in.</li>
              <li><strong>AI tutor:</strong> Modal runs the servers of our tutor model.</li>
              <li><strong>Notifications and error reports:</strong> Google Firebase delivers notifications; Sentry receives error reports of the app.</li>
              <li><strong>Usage statistics:</strong> Google Firebase and PostHog show us how the app is used. This is on until you turn it off in your profile settings.</li>
              <li><strong>Legal Obligations:</strong> We will disclose information only when compelled by valid court orders or lawful directives under Bangladesh law.</li>
            </ul>
          </section>

          {/* Section 7 */}
          <section id="section-7" className="mb-10">
            <h2 className="mb-3 font-display text-xl font-extrabold text-ink sm:text-2xl">
              7. Data Retention & Deletion Rights
            </h2>
            <p className="text-ink-2 text-sm leading-relaxed mb-3">
              You retain full ownership of your educational profile:
            </p>
            <ul className="list-disc list-inside space-y-2 text-sm text-ink-2 leading-relaxed marker:text-orange">
              <li><strong>Account Deletion:</strong> You can delete your account at any time in the app (Profile → Delete Account), which takes effect immediately, or by email as described below. Exam results stay without your name. See <a href="/delete-account/" className="font-semibold text-accent underline underline-offset-2">how to delete your account</a>.</li>
              <li><strong>Data Export:</strong> You may ask us for a copy of your practice answers and exam results. Write to privacy@prep404.app with the subject line <em>&quot;Copy of my data&quot;</em>.</li>
              <li><strong>Deletion by Email:</strong> Send an email from your registered address or stating your registered phone number to <a href="mailto:privacy@prep404.app" className="font-semibold text-accent underline underline-offset-2">privacy@prep404.app</a> with the subject line <em>&quot;Account Deletion Request&quot;</em>. All identifying records will be purged within 7 business days, except payment records: those stay for our accounts, with the wallet number that paid.</li>
            </ul>
          </section>

          {/* Section 8 */}
          <section id="section-8" className="mb-10">
            <h2 className="mb-3 font-display text-xl font-extrabold text-ink sm:text-2xl">
              8. Student & Minor Protections
            </h2>
            <p className="text-ink-2 text-sm leading-relaxed">
              Prep404 is intended for secondary school, higher secondary, college, and university admission candidates. For candidates under 18 years of age, registration must be undertaken with the knowledge and guidance of a parent or legal guardian. We do not knowingly display behavioral advertising to minors.
            </p>
          </section>

          {/* Section 9 */}
          <section id="section-9" className="mb-10">
            <h2 className="mb-3 font-display text-xl font-extrabold text-ink sm:text-2xl">
              9. Security Safeguards & Encryption
            </h2>
            <p className="text-ink-2 text-sm leading-relaxed">
              All traffic is encrypted with TLS. Email addresses and phone numbers are stored encrypted (AES-256). Staff can open only what their role needs, and what they do is logged.
            </p>
          </section>

          {/* Section 10 */}
          <section id="section-10">
            <h2 className="mb-3 font-display text-xl font-extrabold text-ink sm:text-2xl">
              10. Contact Us & Grievance Officer
            </h2>
            <p className="text-ink-2 text-sm leading-relaxed mb-4">
              If you have any questions, feedback, or concerns regarding this Privacy Policy or our data handling practices, please contact our Data Protection and Grievance team:
            </p>
            <div className="rounded-2xl border border-line bg-bg p-5 text-sm space-y-1.5 text-ink-2">
              <div><strong>Entity:</strong> Prep404 Technologies Ltd.</div>
              <div><strong>Email:</strong> <a href="mailto:privacy@prep404.app" className="font-semibold text-accent underline underline-offset-2">privacy@prep404.app</a></div>
              <div><strong>Support Desk:</strong> <a href="mailto:support@prep404.app" className="font-semibold text-accent underline underline-offset-2">support@prep404.app</a></div>
              <div><strong>Location:</strong> Dhaka, Bangladesh</div>
            </div>
          </section>
        </article>
      </div>
    </SiteShell>
  );
}
