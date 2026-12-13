import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "../components/SiteChrome";
import { Bullets, DocCard, DocHero, DocSection, Steps, Toc } from "../components/DocKit";

export const metadata: Metadata = {
  title: "How Prep404 works • Docs",
  description:
    "Architecture, AI pipeline, answer-key accuracy, privacy and roadmap of Prep404, the admission prep platform for Bangladesh.",
};

const toc = [
  { id: "overview", label: "Overview" },
  { id: "architecture", label: "Architecture" },
  { id: "accuracy", label: "Answer accuracy" },
  { id: "ai", label: "AI tutor pipeline" },
  { id: "learning", label: "Learning engine" },
  { id: "people", label: "Mentors & community" },
  { id: "privacy", label: "Privacy & safety" },
  { id: "data", label: "Data lifecycle" },
  { id: "roadmap", label: "Roadmap" },
];

const services = [
  { name: "gateway", port: "4140", role: "nginx entry point. Routes every /api/v2 path and the battle WebSocket." },
  { name: "identity", port: "4141", role: "Profiles, consent ledger, academic targets, staff claims, support & deletion." },
  { name: "content", port: "4142", role: "Question bank, programs, universities, schedules, exam blueprints." },
  { name: "assessment", port: "4143", role: "Mock exams, practice, scoring, integrity signals, OMR results." },
  { name: "battle", port: "4144", role: "Real-time 1v1 battles over WebSocket, private rooms, Elo ratings." },
  { name: "progress", port: "4145", role: "FSRS vault, XP, streaks, Redis leaderboards, notifications." },
  { name: "ai", port: "4146", role: "Socratic AI tutor with streamed hints and hybrid RAG over textbooks." },
  { name: "billing", port: "4147", role: "Plans, bKash / Nagad / SSLCommerz payments, SMS auto-matching." },
  { name: "community", port: "4148", role: "Human mentoring, teacher classes/assignments, and peer study circles." },
];

export default function DocsPage() {
  return (
    <SiteShell contentLang="en">
      <DocHero
        eyebrow="Docs · Updated December 2026"
        title="How Prep404 works"
        lead="Prep404 helps Bangladeshi students prepare for university admission tests in engineering, medical, Dhaka University and private universities. Here is how it is built, how we keep answers correct, how the AI tutor behaves, and what we do with learner data."
      />
      <div className="mx-auto flex max-w-[1440px] gap-12 px-5 py-14 lg:px-20">
        <Toc items={toc} />
        <div className="min-w-0 flex-1 space-y-6">
          <DocSection id="overview" eyebrow="The platform" title="Overview">
            <div className="grid gap-4 sm:grid-cols-2">
              <DocCard title="Flutter app (Android, iOS, web)">Practice, mock exams, AI tutor, 1v1 battles, study circles, OMR sheet scanning, progress and plans. Bangla and English.</DocCard>
              <DocCard title="Admin studio (Next.js)">Question setting and review, exam scheduling, payments, mentor inbox, moderation. Role-based: setter, moderator, scheduler, support, super admin.</DocCard>
              <DocCard title="Backend (Fastify microservices)">Eight TypeScript services behind one nginx gateway, sharing PostgreSQL and Redis.</DocCard>
              <DocCard title="Automation">n8n workflows for notifications and content operations, plus GitHub Actions CI on every repository.</DocCard>
            </div>
          </DocSection>

          <DocSection id="architecture" eyebrow="Under the hood" title="Architecture">
            <p>Every request enters through the gateway. Learners sign in with Supabase and send its token; staff sign in to the admin studio and get a short-lived staff token that carries their role.</p>
            <div className="overflow-x-auto rounded-2xl border border-line">
              <table className="w-full text-left text-sm">
                <thead className="bg-surface-2 text-xs font-bold tracking-[0.08em] text-ink-2 uppercase">
                  <tr>
                    <th scope="col" className="px-4 py-3">Service</th>
                    <th scope="col" className="px-4 py-3">Port</th>
                    <th scope="col" className="px-4 py-3">Responsibility</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line bg-surface">
                  {services.map((s) => (
                    <tr key={s.name}>
                      <td className="px-4 py-3 font-mono font-semibold whitespace-nowrap text-plum dark:text-sun">{s.name}</td>
                      <td className="px-4 py-3 font-mono text-ink-2">{s.port}</td>
                      <td className="px-4 py-3">{s.role}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>Data lives in PostgreSQL with row-level security; service-only tables revoke all access from public roles. Redis holds leaderboards, matchmaking queues and session locks.</p>
          </DocSection>

          <DocSection id="accuracy" eyebrow="Our promise" title="Answer accuracy">
            <div className="rounded-2xl bg-plum-deep p-6 text-cream">
              <p className="font-display text-xl font-extrabold text-white">Every answer key and hint a learner sees has been checked by a human.</p>
              <p className="mt-1 text-cream/80">AI can draft. It never publishes.</p>
            </div>
            <Bullets
              items={[
                "Questions move through a setter → moderator review workflow in the admin studio before they go live.",
                "AI-generated variants and explanations are drafts until a moderator approves them.",
                "Answer keys are stripped from exam payloads sent to the app and only revealed after submission.",
                "Learners can report a wrong question or explanation in one tap; reports go to the moderation queue.",
              ]}
            />
          </DocSection>

          <DocSection id="ai" eyebrow="Bhaiya, your AI tutor" title="AI tutor pipeline">
            <Steps
              items={[
                ["Retrieve", "Hybrid search over textbook passages: pgvector embeddings (768-dimensional) plus PostgreSQL full-text search, so both meaning and exact terms match."],
                ["Guide, don't tell", "The tutor is Socratic: it streams hints step by step (server-sent events) and nudges the learner to the next step instead of handing over the answer."],
                ["Ground", "Hints are anchored to the retrieved passages and the human-verified answer key."],
                ["Escalate", "When the AI isn't enough, “Ask a mentor” sends the question to a human mentor."],
              ]}
            />
            <p>Models run on our own inference fleet through Ollama. We are fine-tuning a smaller model with QLoRA on our verified question bank so it explains Bangladeshi syllabus topics the way learners expect.</p>
          </DocSection>

          <DocSection id="learning" eyebrow="Practice that adapts" title="Learning engine">
            <div className="grid gap-4 sm:grid-cols-2">
              <DocCard title="Mistake Vault (FSRS)">Mistakes come back for review on a schedule that adapts to how well each learner remembers them.</DocCard>
              <DocCard title="Mock exams that feel real">Timed papers modelled on each university&apos;s format, and a printable OMR sheet you can scan with the camera.</DocCard>
              <DocCard title="1v1 battles with Elo">Live quiz battles over WebSocket. Ratings put learners against opponents at their level.</DocCard>
              <DocCard title="Exam integrity">Answer timing and focus signals are recorded so mock results reflect honest practice.</DocCard>
            </div>
          </DocSection>

          <DocSection id="people" eyebrow="Real people" title="Mentors & community">
            <div className="grid gap-4 sm:grid-cols-2">
              <DocCard title="Human mentoring">Learners ask a verified mentor about any question. Mentors claim, answer and close requests from the admin studio. Up to 3 open requests per learner, and learners rate each answer.</DocCard>
              <DocCard title="Study circles">Circles by exam track and level. Each has a weekly leaderboard (correct answers since Saturday), a “near your level” list, and 1v1 challenges between circle-mates.</DocCard>
            </div>
          </DocSection>

          <DocSection id="privacy" eyebrow="Built for under-18s" title="Privacy & safety">
            <Bullets
              items={[
                "Phone numbers and email addresses are blocked or redacted in mentor messages and in learner reports.",
                "Other learners see only a first name and initial, a level and weekly points. There is no chat between learners.",
                "Mentors appear by first name only, and every mentor reply is logged in the staff audit trail.",
                "We never sell learner data or show third-party ads.",
              ]}
            />
            <div className="flex flex-wrap gap-3 pt-1">
              <Link href="/privacy/" className="inline-flex min-h-11 min-w-11 items-center rounded-xl border border-line px-4 font-semibold text-accent underline underline-offset-2 hover:bg-surface-2">
                Privacy Policy
              </Link>
              <Link href="/delete-account/" className="inline-flex min-h-11 min-w-11 items-center rounded-xl border border-line px-4 font-semibold text-accent underline underline-offset-2 hover:bg-surface-2">
                Account Deletion Guide
              </Link>
              <Link href="/" className="inline-flex min-h-11 min-w-11 items-center rounded-xl border border-line px-4 font-semibold text-ink hover:bg-surface-2">
                Back to Home
              </Link>
            </div>
          </DocSection>

          <DocSection id="data" eyebrow="Your data" title="Data lifecycle">
            <Steps
              items={[
                ["Collect", "Answers, timings and progress needed to personalise practice."],
                ["Use", "Spaced-repetition schedules, weak-topic maps, leaderboards and recommendations."],
                ["Improve", "Learner reports and review queues help moderators fix unclear or wrong questions."],
                ["Protect", "Row-level security, service-only tables, role-based staff access and audit logs."],
              ]}
            />
          </DocSection>

          <DocSection id="roadmap" eyebrow="What's next" title="Roadmap">
            <Bullets
              items={[
                "BCS and job-exam tracks.",
                "SAT, GRE and GMAT for students applying abroad.",
                "The QLoRA-tuned tutor model in production.",
                "Mentor office hours and more study circles as the community grows.",
              ]}
            />
          </DocSection>
        </div>
      </div>
    </SiteShell>
  );
}
