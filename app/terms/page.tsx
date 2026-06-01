import type { Metadata } from "next";
import Link from "next/link";
import { LegalShell } from "@/components/LegalShell";

export const metadata: Metadata = {
  title: "Terms of service",
  description:
    "The terms governing use of the La Compañía de Gatos website and services.",
};

export default function TermsPage() {
  return (
    <LegalShell
      eyebrow="Legal"
      title="Terms of service"
      updated="1 June 2026"
    >
      <p>
        These Terms of Service (&quot;Terms&quot;) govern your access to and use
        of the website and the agent-automation services (the
        &quot;Services&quot;) provided by La Compañía de Gatos (&quot;we&quot;,
        &quot;us&quot;, &quot;our&quot;). By accessing the site or engaging our
        Services, you agree to these Terms.
      </p>

      <h2>1. The Services</h2>
      <p>
        We design, deploy, and operate AI-agent systems on behalf of clients,
        including multi-runtime agent operations, orchestration, multi-platform
        bots, and custom tooling. The specific scope, deliverables, and timeline
        for any engagement are agreed in a separate written proposal or order.
      </p>

      <h2>2. Eligibility &amp; accounts</h2>
      <p>
        You must be able to form a legally binding contract to use the Services.
        The public website does not require you to create an account, sign in,
        or submit personal information beyond what you choose to send us through
        our contact form.
      </p>

      <h2>3. Orders, fees &amp; payment</h2>
      <p>
        Fees for engagements are set out on our{" "}
        <Link href="/pricing">pricing page</Link> or in your individual
        proposal. Payments are processed by our third-party merchant of record,
        which acts as the seller of record for transactions, issues invoices,
        and handles applicable taxes. By purchasing, you also agree to the
        payment provider&apos;s terms presented at checkout.
      </p>

      <h2>4. Acceptable use</h2>
      <p>You agree not to use the Services to:</p>
      <ul>
        <li>Violate any applicable law or regulation;</li>
        <li>
          Build automation intended to harm, defraud, or deceive third parties;
        </li>
        <li>Infringe the intellectual property or privacy rights of others;</li>
        <li>Attempt to disrupt or compromise the integrity of our systems.</li>
      </ul>

      <h2>5. Intellectual property</h2>
      <p>
        Unless otherwise agreed in writing, deliverables created specifically
        for you under an engagement are licensed or assigned to you on full
        payment. Our pre-existing tools, frameworks, and know-how remain our
        property.
      </p>

      <h2>6. Confidentiality</h2>
      <p>
        Each party will protect the other&apos;s non-public information disclosed
        during an engagement and use it only to perform under these Terms.
      </p>

      <h2>7. Warranties &amp; disclaimers</h2>
      <p>
        The website is provided &quot;as is&quot;. AI systems are probabilistic
        and may produce errors; we do not warrant that outputs will be accurate
        or uninterrupted. Service-specific commitments, if any, are stated in
        your proposal.
      </p>

      <h2>8. Limitation of liability</h2>
      <p>
        To the maximum extent permitted by law, neither party is liable for
        indirect, incidental, or consequential damages. Our aggregate liability
        for any engagement is limited to the fees paid for that engagement.
      </p>

      <h2>9. Termination</h2>
      <p>
        Either party may terminate an engagement as set out in the applicable
        proposal. Recurring plans may be cancelled in line with our{" "}
        <Link href="/refund">refund policy</Link>.
      </p>

      <h2>10. Changes to these Terms</h2>
      <p>
        We may update these Terms from time to time. Material changes will be
        reflected by updating the date above. Continued use of the Services
        after changes constitutes acceptance.
      </p>

      <h2>11. Contact</h2>
      <p>
        Questions about these Terms? Reach us through our{" "}
        <Link href="/contact">contact page</Link>.
      </p>
    </LegalShell>
  );
}
