import type { Metadata } from "next";
import Link from "next/link";
import { LegalShell } from "@/components/LegalShell";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "How La Compañía de Gatos handles the limited information you choose to share with us.",
};

export default function PrivacyPage() {
  return (
    <LegalShell
      eyebrow="Legal"
      title="Privacy policy"
      updated="1 June 2026"
    >
      <p>
        This Privacy Policy explains what information La Compañía de Gatos
        (&quot;we&quot;, &quot;us&quot;) collects and how we use it. We are
        privacy-first by design: the website does not require sign-up, does not
        create user accounts, and does not track you beyond what is described
        here.
      </p>

      <h2>1. Information we collect</h2>
      <p>We only collect information you actively choose to provide:</p>
      <ul>
        <li>
          <strong>Contact form:</strong> your name, email, optional company, and
          your message — submitted so we can respond to your enquiry.
        </li>
        <li>
          <strong>Identity verification (optional):</strong> if you choose to
          verify your identity, the check is performed by our provider, Didit.
          Your identity documents are processed by Didit directly and are{" "}
          <strong>not stored on our servers</strong>.
        </li>
      </ul>
      <p>
        We do not sell your data, and we do not use third-party advertising
        trackers.
      </p>

      <h2>2. How we use information</h2>
      <ul>
        <li>To respond to and follow up on your enquiry;</li>
        <li>To scope, deliver, and support an engagement you request;</li>
        <li>To comply with legal obligations.</li>
      </ul>

      <h2>3. Processors we use</h2>
      <ul>
        <li>
          <strong>Supabase</strong> — stores contact-form submissions securely.
        </li>
        <li>
          <strong>Vercel</strong> — hosts the website.
        </li>
        <li>
          <strong>Didit</strong> — performs optional identity verification.
        </li>
        <li>
          <strong>Our merchant of record</strong> — processes payments and
          related billing data when you purchase a plan.
        </li>
      </ul>

      <h2>4. Data retention</h2>
      <p>
        We keep contact-form messages only as long as needed to handle your
        enquiry and any resulting engagement, after which they are deleted on
        request. You may ask us to delete your data at any time.
      </p>

      <h2>5. Your rights</h2>
      <p>
        Depending on your jurisdiction, you may have rights to access, correct,
        or delete your personal data, and to object to certain processing. To
        exercise these rights, contact us via our{" "}
        <Link href="/contact">contact page</Link>.
      </p>

      <h2>6. Security</h2>
      <p>
        We use industry-standard measures to protect the limited data we hold.
        No method of transmission is perfectly secure, but we work to safeguard
        your information.
      </p>

      <h2>7. Changes</h2>
      <p>
        We may update this policy; material changes are reflected by the date
        above.
      </p>

      <h2>8. Contact</h2>
      <p>
        For privacy questions, reach us through our{" "}
        <Link href="/contact">contact page</Link>.
      </p>
    </LegalShell>
  );
}
