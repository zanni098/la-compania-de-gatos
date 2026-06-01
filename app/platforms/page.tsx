import type { Metadata } from "next";
import { PageHeader, CTABand } from "@/components/ui";
import { PLATFORMS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Platforms",
  description:
    "Conversational and automation bots across Telegram, WhatsApp, Discord, and Slack — with webhooks, HMAC-signed verification, and async pipelines.",
};

const ENGINEERING = [
  {
    t: "Webhook integrations",
    d: "Inbound events are handled through resilient webhook endpoints wired into each platform's API.",
  },
  {
    t: "HMAC-signed verification",
    d: "Every inbound request is cryptographically verified, so only authentic events reach your agents.",
  },
  {
    t: "Async messaging pipelines",
    d: "Messages flow through async pipelines that stay responsive under load and retry safely on failure.",
  },
  {
    t: "Conversational flow design",
    d: "Flows are designed for real usage — context, hand-offs, and graceful fallbacks, not a single prompt.",
  },
];

export default function PlatformsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Where they run"
        title="Bots on the platforms your users already use."
        lede="LLM-powered and automation bots across four channels, built with production engineering depth on the OpenClaw and Hermes runtimes."
      />

      <section className="container-x py-16 md:py-24">
        <div className="grid gap-5 sm:grid-cols-2">
          {PLATFORMS.map((p) => (
            <div key={p.name} className="card card-hover p-8">
              <h2 className="text-[20px] font-semibold tracking-tight text-ink">
                {p.name}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-2">
                {p.blurb}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <h2 className="text-[22px] font-semibold tracking-tight text-ink">
            Engineering depth, not a wrapper
          </h2>
          <div className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
            {ENGINEERING.map((x) => (
              <div key={x.t} className="bg-surface p-7">
                <h3 className="text-[16px] font-semibold text-ink">{x.t}</h3>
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
