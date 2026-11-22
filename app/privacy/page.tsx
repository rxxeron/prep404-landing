import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy • Prep404",
  description:
    "Official Privacy Policy of Prep404. Learn how we collect, safeguard, and respect candidate data, test results, and Socratic AI interactions.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0B0F19] text-[#F9FAFB]">
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 border-b border-gray-800/80 bg-[#0B0F19]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 font-extrabold text-white text-base">
              404
            </div>
            <span className="text-lg font-bold text-white">
              Prep<span className="text-blue-500">404</span>
            </span>
          </Link>

          <Link
            href="/"
            className="rounded-lg border border-gray-700 bg-gray-800/80 px-4 py-1.5 text-xs font-semibold text-gray-200 hover:bg-gray-700 transition"
          >
            ← Back to Home
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 py-14 px-6">
        <article className="mx-auto max-w-4xl rounded-2xl border border-gray-800 bg-gray-900/50 p-8 sm:p-12 shadow-2xl backdrop-blur-sm">
          {/* Document Header */}
          <div className="border-b border-gray-800 pb-8 mb-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1 text-xs font-semibold text-blue-400 mb-4">
              Official Legal Document • App Store & Play Store Compliant
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-3">
              Privacy Policy
            </h1>
            <p className="text-sm text-gray-400">
              <strong>Effective Date:</strong> October 2026 &nbsp;|&nbsp;{" "}
              <strong>Last Updated:</strong> October 22, 2026 &nbsp;|&nbsp;{" "}
              <strong>Entity:</strong> Prep404 Technologies Ltd. (Dhaka, Bangladesh)
            </p>
          </div>

          {/* Quick Summary Pill */}
          <div className="mb-10 rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-5 text-sm text-emerald-300 leading-relaxed">
            <strong className="block text-emerald-400 font-bold mb-1">
              🔒 Executive Privacy Pledge
            </strong>
            Prep404 exists to help students master university admission tests and competitive exams.{" "}
            <strong>We do not sell, rent, or monetize your personal information or study data with third-party advertisers.</strong>{" "}
            Your learning analytics, test scores, and Socratic AI queries are processed solely to personalize your study path and power real-time competitive features.
          </div>

          {/* Table of Contents */}
          <div className="mb-12 rounded-xl border border-gray-800 bg-gray-950/50 p-6 text-sm">
            <h3 className="font-bold text-white uppercase tracking-wider text-xs mb-3">
              Table of Contents
            </h3>
            <ol className="list-decimal list-inside space-y-1.5 text-gray-400">
              <li><a href="#section-1" className="hover:text-blue-400 transition">Introduction & Scope</a></li>
              <li><a href="#section-2" className="hover:text-blue-400 transition">Information We Collect</a></li>
              <li><a href="#section-3" className="hover:text-blue-400 transition">How We Use Your Information</a></li>
              <li><a href="#section-4" className="hover:text-blue-400 transition">Socratic AI & Automated Processing</a></li>
              <li><a href="#section-5" className="hover:text-blue-400 transition">Single-Device Session Security</a></li>
              <li><a href="#section-6" className="hover:text-blue-400 transition">Data Sharing & Third-Party Service Providers</a></li>
              <li><a href="#section-7" className="hover:text-blue-400 transition">Data Retention & Deletion Rights</a></li>
              <li><a href="#section-8" className="hover:text-blue-400 transition">Student & Minor Protections</a></li>
              <li><a href="#section-9" className="hover:text-blue-400 transition">Security Safeguards & Encryption</a></li>
              <li><a href="#section-10" className="hover:text-blue-400 transition">Contact Us & Grievance Officer</a></li>
            </ol>
          </div>

          {/* Section 1 */}
          <section id="section-1" className="mb-10">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">
              1. Introduction & Scope
            </h2>
            <p className="text-gray-300 text-sm leading-relaxed mb-3">
              Prep404 (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) operates the Prep404 mobile application (Flutter client), web application, and backend infrastructure. This Privacy Policy details our policies regarding the collection, usage, storage, and disclosure of personal data when you access or use our platform.
            </p>
            <p className="text-gray-300 text-sm leading-relaxed">
              By registering an account, verifying via OTP, or participating in practice maps, mock exams, and PvP battles, you consent to the data collection and practices described in this document.
            </p>
          </section>

          {/* Section 2 */}
          <section id="section-2" className="mb-10">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">
              2. Information We Collect
            </h2>
            <p className="text-gray-300 text-sm leading-relaxed mb-4">
              We collect information to deliver a customized, high-performance competitive exam preparation experience:
            </p>
            <div className="space-y-4">
              <div className="rounded-xl border border-gray-800 bg-gray-950/40 p-4">
                <h4 className="font-semibold text-white text-sm mb-1">A. Account Credentials & Verification</h4>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Bangladesh mobile telephone number (verified via SMS One-Time Password / OTP), optional student name, academic batch (e.g., HSC &apos;24, A-Level &apos;24), and curriculum medium (Bangla Version, English Version, Cambridge/Edexcel).
                </p>
              </div>

              <div className="rounded-xl border border-gray-800 bg-gray-950/40 p-4">
                <h4 className="font-semibold text-white text-sm mb-1">B. Academic & Target University Preferences</h4>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Your selected target institutions (such as North South University, BRAC University, Independent University Bangladesh, AUST, UIU, or BCS), chosen discipline/faculty (Engineering, BBA, Pharmacy), and syllabus milestones.
                </p>
              </div>

              <div className="rounded-xl border border-gray-800 bg-gray-950/40 p-4">
                <h4 className="font-semibold text-white text-sm mb-1">C. Learning Analytics & Cognitive Telemetry</h4>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Question response submissions, time elapsed per item, accuracy rates, negative marking scores, topic mastery ratings, and FSRS (Free Spaced Repetition Scheduler) memory stability and retention coefficients.
                </p>
              </div>

              <div className="rounded-xl border border-gray-800 bg-gray-950/40 p-4">
                <h4 className="font-semibold text-white text-sm mb-1">D. Real-time Multiplayer & PvP Records</h4>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Match records, win/loss tallies, speed-battle timestamps, league rating points (XP), and national leaderboard standings.
                </p>
              </div>

              <div className="rounded-xl border border-gray-800 bg-gray-950/40 p-4">
                <h4 className="font-semibold text-white text-sm mb-1">E. Device Identifier & Diagnostic Telemetry</h4>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Hardware device identifier (UUID), operating system type and version, IP address, and crash reports. Device identifiers are strictly used to enforce our single-device active session policy and mitigate unauthorized account sharing.
                </p>
              </div>
            </div>
          </section>

          {/* Section 3 */}
          <section id="section-3" className="mb-10">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">
              3. How We Use Your Information
            </h2>
            <p className="text-gray-300 text-sm leading-relaxed mb-3">
              Your data is utilized strictly for educational and operational functions:
            </p>
            <ul className="list-disc list-inside space-y-2 text-sm text-gray-300 leading-relaxed">
              <li><strong>Curriculum Personalization:</strong> Calibrating practice difficulty and generating countdowns toward your specific university entrance exams.</li>
              <li><strong>FSRS Spaced Repetition:</strong> Forecasting formula forgetting curves and prompting daily revision intervals.</li>
              <li><strong>Redis Real-time Leaderboards:</strong> Calculating instant national percentiles and league promotions across Alpha, Beta, Gamma, Delta, and Omega tiers.</li>
              <li><strong>Fraud Prevention & Integrity:</strong> Restricting simultaneous logins to a single active device to preserve competitive leaderboard authenticity.</li>
              <li><strong>Payment Processing:</strong> Reconciling subscription purchases through authorized Mobile Financial Services (bKash Direct, Nagad).</li>
            </ul>
          </section>

          {/* Section 4 */}
          <section id="section-4" className="mb-10">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">
              4. Socratic AI & Automated Processing
            </h2>
            <p className="text-gray-300 text-sm leading-relaxed mb-3">
              Prep404 incorporates a specialized Socratic AI Doubt Solver. When you request a hint or ask for formula clarification:
            </p>
            <ul className="list-disc list-inside space-y-2 text-sm text-gray-300 leading-relaxed">
              <li>Queries are transmitted securely via TLS 1.3 encryption.</li>
              <li>Prompts are processed strictly to yield progressive educational hints, not for commercial profiling.</li>
              <li>Under our enterprise API agreements, your queries are not used to train external public foundation models.</li>
            </ul>
          </section>

          {/* Section 5 */}
          <section id="section-5" className="mb-10">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">
              5. Single-Device Session Security
            </h2>
            <p className="text-gray-300 text-sm leading-relaxed">
              To safeguard user accounts and preserve the sanctity of competitive mock exams, Prep404 enforces a Redis-backed Single-Device Session Lock (<code>session:active:userId</code>). Logging into an account on a second device automatically terminates the earlier session in real time.
            </p>
          </section>

          {/* Section 6 */}
          <section id="section-6" className="mb-10">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">
              6. Data Sharing & Third-Party Service Providers
            </h2>
            <p className="text-gray-300 text-sm leading-relaxed mb-3">
              We partner with trusted enterprise infrastructure providers strictly for technical platform execution:
            </p>
            <ul className="list-disc list-inside space-y-2 text-sm text-gray-300 leading-relaxed">
              <li><strong>Payment Gateways:</strong> Authorized MFS aggregators (bKash, Nagad). Prep404 never accesses or stores your bKash PIN, bank passwords, or card CVVs.</li>
              <li><strong>SMS Gateways:</strong> Regulated telecommunication aggregators for delivering 6-digit OTP verification codes.</li>
              <li><strong>Cloud Storage & Database:</strong> High-security managed PostgreSQL and Redis clusters protected by strict firewall and VPC peering rules.</li>
              <li><strong>Legal Obligations:</strong> We will disclose information only when compelled by valid court orders or lawful directives under Bangladesh law.</li>
            </ul>
          </section>

          {/* Section 7 */}
          <section id="section-7" className="mb-10">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">
              7. Data Retention & Deletion Rights
            </h2>
            <p className="text-gray-300 text-sm leading-relaxed mb-3">
              You retain full ownership of your educational profile:
            </p>
            <ul className="list-disc list-inside space-y-2 text-sm text-gray-300 leading-relaxed">
              <li><strong>Account Deletion:</strong> You may request the total deletion of your profile, phone number, and test history at any time.</li>
              <li><strong>Data Export:</strong> You may request a machine-readable archive (JSON) of your practice question attempts and exam results.</li>
              <li><strong>How to Submit:</strong> Send an email from your registered address or stating your registered phone number to <a href="mailto:privacy@prep404.com" className="text-blue-400 underline">privacy@prep404.com</a> with the subject line <em>&quot;Account Deletion Request&quot;</em>. All identifying records will be purged within 7 business days.</li>
            </ul>
          </section>

          {/* Section 8 */}
          <section id="section-8" className="mb-10">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">
              8. Student & Minor Protections
            </h2>
            <p className="text-gray-300 text-sm leading-relaxed">
              Prep404 is intended for secondary school, higher secondary, college, and university admission candidates. For candidates under 18 years of age, registration must be undertaken with the knowledge and guidance of a parent or legal guardian. We do not knowingly display behavioral advertising to minors.
            </p>
          </section>

          {/* Section 9 */}
          <section id="section-9" className="mb-10">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">
              9. Security Safeguards & Encryption
            </h2>
            <p className="text-gray-300 text-sm leading-relaxed">
              We employ bank-grade security protocols, including AES-256 database encryption at rest, TLS 1.3 transport encryption, secure HTTP-only JWT session tokens, and automated rate limiters on SMS OTP requests to protect against brute-force attacks.
            </p>
          </section>

          {/* Section 10 */}
          <section id="section-10">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-3">
              10. Contact Us & Grievance Officer
            </h2>
            <p className="text-gray-300 text-sm leading-relaxed mb-4">
              If you have any questions, feedback, or concerns regarding this Privacy Policy or our data handling practices, please contact our Data Protection and Grievance team:
            </p>
            <div className="rounded-xl border border-gray-800 bg-gray-950/60 p-5 text-sm space-y-1.5 text-gray-300">
              <div><strong>Entity:</strong> Prep404 Technologies Ltd.</div>
              <div><strong>Email:</strong> <a href="mailto:privacy@prep404.com" className="text-blue-400 underline">privacy@prep404.com</a></div>
              <div><strong>Support Desk:</strong> <a href="mailto:support@prep404.com" className="text-blue-400 underline">support@prep404.com</a></div>
              <div><strong>Location:</strong> Dhaka, Bangladesh</div>
            </div>
          </section>
        </article>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800 bg-[#080B12] py-8 text-center text-xs text-gray-400">
        <div className="mx-auto max-w-5xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>© 2026 Prep404 Technologies Ltd. All rights reserved.</div>
          <div className="flex gap-4">
            <Link href="/" className="hover:text-white transition">Home</Link>
            <Link href="/privacy/" className="text-blue-400">Privacy Policy</Link>
            <a href="mailto:support@prep404.com" className="hover:text-white transition">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
