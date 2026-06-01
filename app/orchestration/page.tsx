import type { Metadata } from "next";
import { PageHeader, CTABand } from "@/components/ui";

export const metadata: Metadata = {
  title: "Orchestration",
  description:
    "Using Paperclip, we structure agents like a real organization — hierarchical roles, org charts, budgets, and governance across autonomous AI companies.",
};

const LAYERS = [
  {
    role: "CEO agent",
    runtime: "OpenClaw",
    desc: "Sets direction, decomposes goals, and delegates to function leads.",
    tone: "brand" as const,
  },
  {
    role: "CTO / CMO agents",
    runtime: "OpenCode · Hermes",
    desc: "Function leads that own a domain and coordinate their own workers.",
    tone: "dark" as const,
  },
  {
    role: "Worker agents",
    runtime: "ClawCode · Pi",
    desc: "Execute scoped tasks under budgets and governance, reporting upward.",
    tone: "muted" as const,
  },
];

export default function OrchestrationPage() {
  return (
    <>
      <PageHeader
        eyebrow="Orchestration"
        title="Agents structured like a real company."
        lede="With Paperclip as the orchestration layer, we assign hierarchical roles, define org charts and reporting lines, and enforce budgets and governance — so autonomy stays accountable."
      />

      <section className="container-x py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div className="space-y-4">
            {LAYERS.map((l) => (
              <div
                key={l.role}
                className={`rounded-xl border p-6 ${
                  l.tone === "brand"
                    ? "border-brand bg-brand/10"
                    : l.tone === "dark"
                    ? "border-line bg-surface"
                    : "border-line bg-muted"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-[16px] font-semibold text-ink">
                    {l.role}
                  </h3>
                  <span className="font-mono text-[12px] text-ink-2">
                    {l.runtime}
                  </span>
                </div>
                <p className="mt-2 text-[14px] leading-relaxed text-ink-2">
                  {l.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-8">
            {[
              {
                t: "Hierarchical roles",
                d: "Different runtimes are assigned CEO, CTO, and CMO roles with defined authority — not a flat swarm of equal agents.",
              },
              {
                t: "Org charts & reporting",
                d: "Agents have reporting lines. Work flows down as delegation and up as results, just like a real org.",
              },
              {
                t: "Budgets & spend ceilings",
                d: "Every agent operates under explicit spend limits, so autonomous work can never run away with cost.",
              },
              {
                t: "Governance & oversight",
                d: "Policies define what agents may and may not do, with human oversight at the decision points that matter.",
              },
            ].map((x) => (
              <div key={x.t} className="border-l-2 border-brand pl-5">
                <h3 className="text-[17px] font-semibold tracking-tight text-ink">
                  {x.t}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-2">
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
