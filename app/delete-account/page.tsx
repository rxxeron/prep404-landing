import type { Metadata } from "next";
import { SiteShell } from "../components/SiteChrome";
import { Bullets, DocHero, DocSection, Steps } from "../components/DocKit";

export const metadata: Metadata = {
  title: "Delete your account • Prep404",
  description: "How to permanently delete your Prep404 account and data, from the app or by email.",
};

export default function DeleteAccountPage() {
  return (
    <SiteShell contentLang="en">
      <DocHero
        eyebrow="Account · Data deletion"
        title="Delete your Prep404 account"
        lead="You can permanently delete your account and study data at any time, in the app or by email. Deletion can't be undone."
      />
      <div className="mx-auto max-w-4xl space-y-6 px-5 py-14">
        <DocSection id="in-app" eyebrow="Fastest" title="Delete it in the app">
          <Steps
            items={[
              ["Open Profile", "Sign in to the Prep404 app and open your profile."],
              ["Delete Account", "Scroll to the bottom and tap Delete Account."],
              ["Review", "See exactly what will be deleted, then tap Continue."],
              ["Confirm", "Type DELETE and tap Delete my account permanently. It takes a few seconds."],
            ]}
          />
        </DocSection>

        <DocSection id="email" eyebrow="Can't sign in?" title="Ask us by email">
          <p>
            Email{" "}
            <a
              href="mailto:privacy@prep404.app?subject=Account%20Deletion%20Request"
              className="font-semibold text-accent underline underline-offset-2"
            >
              privacy@prep404.app
            </a>{" "}
            with the subject “Account Deletion Request”. Send it from the email address or include the phone
            number you signed up with. We may ask you to verify the account is yours, and complete email requests
            within 7 business days.
          </p>
        </DocSection>

        <DocSection id="what" eyebrow="What happens" title="What is deleted">
          <Bullets
            items={[
              "Your profile, sign-in and target universities.",
              "Practice history and your Mistake Vault.",
              "AI tutor chats, mentor questions, study circle memberships and battle rating.",
              "Your plan and any time left on it.",
            ]}
          />
          <p>
            We keep payment records for our accounts, including the wallet number that paid. Your exam results stay without your name, so that other ranks don&apos;t change. We also keep one record that an account was deleted, with no name, email or phone number in it.
          </p>
        </DocSection>
      </div>
    </SiteShell>
  );
}
