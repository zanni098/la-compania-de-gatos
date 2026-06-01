import type { Metadata } from "next";
import { PageHeader, CTABand } from "@/components/ui";

export const metadata: Metadata = {
  title: "Company",
  description:
    "La Compañía de Gatos is an AI-agent automation studio that designs, deploys, and operates autonomous companies of agents for clients.",
};

const PRINCIPLES = [
  {
    t: "Autonomy with accountability",
    d: "Agents should run on their own — but inside org charts, budgets, and governance. Freedom without limits isn't automation, it's risk.",
  },
  {
    t: "Right runtime for the job",
    d: "We don't marry one model. We run five runtimes and route work to whichever fits, then fail over when one struggles.",
  },
  {
    t: "Production, not demos",
    d: "Webhooks, signed verification, async pipelines, real monitoring. We ship agents that survive contact with real users.",
  },
  {
    t: "No lock-in, no fluff",
    d: "No forced sign-ups or hoarded data. We build the system, operate it, and keep it understandable.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Company"
        title="An AI-agent studio that runs companies of agents."
        lede="We design, deploy, and operate multi-agent systems for clients — building and running autonomous companies on their behalf, rather than shipping a single product."
      />

      <section className="container-x py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <h2 className="display-sm text-ink">What we believe</h2>
            <p className="lede mt-5">
              The future of software is teams of agents doing real work. The
              hard part isn&apos;t a clever prompt — it&apos;s orchestration,
              governance, and reliability. That&apos;s what we do.
            </p>
          </div>
          <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
            {PRINCIPLES.map((p) => (
              <div key={p.t} className="bg-surface p-7">
                <h3 className="text-[16px] font-semibold text-ink">{p.t}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-ink-2">
                  {p.d}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </>
  );
}
