import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, CTABand } from "@/components/ui";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Engagement plans for building and operating autonomous agent companies — from a single workflow pilot to a fully managed agent organization.",
};

const PLANS = [
  {
    name: "Pilot",
    price: "$1,500",
    cadence: "/ one-time",
    tagline: "Prove one workflow with agents in production.",
    features: [
      "1 automated workflow",
      "1 messaging platform",
      "Single runtime, best-fit",
      "2-week build & handover",
      "Email support",
    ],
    cta: "Start a pilot",
    featured: false,
  },
  {
    name: "Studio",
    price: "$3,900",
    cadence: "/ month",
    tagline: "A managed company of agents, operated for you.",
    features: [
      "Up to 5 workflows",
      "All four platforms",
      "Multi-runtime orchestration",
      "Paperclip governance & budgets",
      "Custom MCP tooling",
      "Priority support",
    ],
    cta: "Start a project",
    featured: true,
  },
  {
    name: "Scale",
    price: "Custom",
    cadence: "",
    tagline: "Bespoke agent operations at organization scale.",
    features: [
      "Unlimited workflows",
      "Dedicated runtimes",
      "Custom integrations & SLAs",
      "Security & compliance review",
      "Hands-on operations",
    ],
    cta: "Talk to us",
    featured: false,
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Pricing"
        title="Plans that scale from one workflow to a whole agent org."
        lede="Transparent engagement tiers. Payments are processed by our merchant of record; you can request a quote before any commitment. No account or sign-up required to get started."
      />

      <section className="container-x py-16 md:py-24">
        <div className="grid gap-6 lg:grid-cols-3">
          {PLANS.map((p) => (
            <div
              key={p.name}
              className={`relative flex flex-col rounded-2xl border p-8 ${
                p.featured
                  ? "border-ink bg-surface shadow-[0_24px_60px_-40px_rgba(20,20,25,0.4)]"
                  : "border-line bg-surface"
              }`}
            >
              {p.featured && (
                <span className="absolute right-6 top-6 rounded-full bg-brand px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-brand-ink">
                  Most popular
                </span>
              )}
              <h2 className="text-[18px] font-semibold text-ink">{p.name}</h2>
              <p className="mt-2 text-[14px] text-ink-2">{p.tagline}</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-[40px] font-semibold tracking-tight text-ink">
                  {p.price}
                </span>
                <span className="text-[14px] text-ink-3">{p.cadence}</span>
              </div>
              <ul className="mt-7 flex-1 space-y-3">
                {p.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2.5 text-[14px] text-ink-2"
                  >
                    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className={`btn mt-8 w-full ${
                  p.featured ? "btn-primary" : "btn-secondary"
                }`}
              >
                {p.cta}
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-line bg-muted p-8 text-[14px] leading-relaxed text-ink-2 md:p-10">
          <h3 className="text-[16px] font-semibold text-ink">
            Billing & payments
          </h3>
          <p className="mt-3 max-w-3xl">
            Prices are in USD and exclude any local taxes, which are calculated
            at checkout. Payments and subscriptions are handled by our merchant
            of record, who issues invoices and manages tax compliance. You can
            cancel a recurring plan at any time — see our{" "}
            <Link href="/refund" className="text-ink underline underline-offset-2">
              refund policy
            </Link>{" "}
            and{" "}
            <Link href="/terms" className="text-ink underline underline-offset-2">
              terms of service
            </Link>
            .
          </p>
        </div>
      </section>

      <CTABand />
    </>
  );
}
