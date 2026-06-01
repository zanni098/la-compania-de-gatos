import type { Metadata } from "next";
import { PageHeader, CTABand } from "@/components/ui";
import { RUNTIMES } from "@/lib/content";

export const metadata: Metadata = {
  title: "Runtimes",
  description:
    "Five distinct agent runtimes — OpenClaw, OpenCode, ClawCode, Hermes, and Pi — run in parallel and matched to each task.",
};

export default function RuntimesPage() {
  return (
    <>
      <PageHeader
        eyebrow="The runtimes"
        title="Five runtimes, run in parallel and matched to the work."
        lede="Standardizing on one runtime is a single point of failure. We operate five, route each task to the runtime that fits, and stay resilient when any one underperforms."
      />

      <section className="container-x py-16 md:py-24">
        <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
          {RUNTIMES.map((r) => (
            <div key={r.name} className="bg-surface p-8 md:p-10">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-mono text-[18px] font-medium text-ink">
                  {r.name}
                </h2>
                <span className="rounded-full border border-line px-3 py-1 text-[11px] uppercase tracking-wide text-ink-2">
                  {r.role}
                </span>
              </div>
              <p className="mt-5 text-[15px] leading-relaxed text-ink-2">
                {r.blurb}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-line bg-muted p-8 md:p-12">
          <h3 className="text-[20px] font-semibold tracking-tight text-ink">
            Why multiple runtimes?
          </h3>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {[
              {
                t: "Fit",
                d: "Each runtime has strengths — conversation, code, latency. We match the runtime to the task instead of forcing one model everywhere.",
              },
              {
                t: "Resilience",
                d: "If a runtime degrades or rate-limits, work fails over to another. No single dependency takes the whole system down.",
              },
              {
                t: "Cost",
                d: "Lightweight runtimes like Pi handle high-frequency work cheaply; heavier runtimes are reserved for tasks that need them.",
              },
            ].map((x) => (
              <div key={x.t}>
                <div className="text-[15px] font-semibold text-ink">{x.t}</div>
                <p className="mt-2 text-[14px] leading-relaxed text-ink-2">
                  {x.d}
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
