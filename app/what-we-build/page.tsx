import type { Metadata } from "next";
import { PageHeader, CTABand } from "@/components/ui";
import { SERVICES } from "@/lib/content";

export const metadata: Metadata = {
  title: "What we build",
  description:
    "Multi-runtime agent operations, governed orchestration, multi-platform bots, and custom MCP tooling — built and operated for you.",
};

export default function WhatWeBuildPage() {
  return (
    <>
      <PageHeader
        eyebrow="What we build"
        title="We build and run autonomous companies of agents."
        lede="Not a single chatbot — a coordinated organization of specialized agents with defined authority, spend limits, and oversight, operating in production on your behalf."
      />

      <section className="container-x py-16 md:py-24">
        <div className="space-y-px overflow-hidden rounded-2xl border border-line bg-line">
          {SERVICES.map((s, i) => (
            <div
              key={s.slug}
              className="grid gap-8 bg-surface p-8 md:grid-cols-[0.9fr_1.1fr] md:p-12"
            >
              <div>
                <div className="font-mono text-[13px] text-ink-3">
                  0{i + 1}
                </div>
                <h2 className="mt-3 text-[26px] font-semibold tracking-tight text-ink">
                  {s.title}
                </h2>
                <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ink-2">
                  {s.summary}
                </p>
              </div>
              <ul className="grid content-start gap-3 sm:grid-cols-2">
                {s.points.map((p) => (
                  <li
                    key={p}
                    className="flex items-start gap-2.5 rounded-lg border border-line bg-bg px-4 py-3 text-[14px] text-ink"
                  >
                    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <CTABand />
    </>
  );
}
