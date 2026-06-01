import type { Metadata } from "next";
import Link from "next/link";
import { LegalShell } from "@/components/LegalShell";

export const metadata: Metadata = {
  title: "Refund policy",
  description:
    "Our refund and cancellation policy for La Compañía de Gatos engagements and plans.",
};

export default function RefundPage() {
  return (
    <LegalShell
      eyebrow="Legal"
      title="Refund and cancellation policy"
      updated="1 June 2026"
    >
      <p>
        We want you to be satisfied with our Services. This policy explains when
        refunds and cancellations apply. Payments are processed by our merchant
        of record; approved refunds are issued through the same provider, back
        to your original payment method.
      </p>

      <h2>1. Pilot engagements (one-time)</h2>
      <p>
        For fixed-scope pilot engagements, you may request a full refund within{" "}
        <strong>7 days</strong> of payment provided work has not yet begun. Once
        work has started, refunds are pro-rated for any portion not yet
        delivered.
      </p>

      <h2>2. Subscription plans (recurring)</h2>
      <ul>
        <li>
          You may cancel a recurring plan at any time; cancellation stops the
          next renewal.
        </li>
        <li>
          New subscribers may request a full refund within{" "}
          <strong>14 days</strong> of the first payment if you are not
          satisfied.
        </li>
        <li>
          After the first 14 days, payments for the current billing period are
          non-refundable, but you will retain access until the end of that
          period.
        </li>
      </ul>

      <h2>3. Custom / Scale engagements</h2>
      <p>
        Refund and cancellation terms for bespoke engagements are defined in the
        individual proposal or order and take precedence over the general terms
        above.
      </p>

      <h2>4. How to request a refund</h2>
      <p>
        Contact us through our <Link href="/contact">contact page</Link> with
        your order details. We aim to review refund requests within 5 business
        days. Approved refunds are typically processed within 5–10 business days
        by the payment provider, depending on your bank.
      </p>

      <h2>5. Non-refundable items</h2>
      <p>
        Third-party costs already incurred on your behalf (for example, paid API
        usage or infrastructure) are non-refundable to the extent they have been
        consumed.
      </p>

      <h2>6. Contact</h2>
      <p>
        Questions about refunds? Reach us through our{" "}
        <Link href="/contact">contact page</Link>.
      </p>
    </LegalShell>
  );
}
