import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import { VerifyPanel } from "@/components/VerifyPanel";

export const metadata: Metadata = {
  title: "Verify identity",
  description:
    "Optional, stateless identity verification powered by Didit. No sign-up, no stored data.",
};

export default function VerifyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Identity verification"
        title="A quick, secure identity check — only when it matters."
        lede="Some engagements need verified identity. This is entirely optional, runs in a hosted encrypted flow, and stores nothing on our side."
      />

      <section className="container-x py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <h2 className="display-sm text-ink">How it works</h2>
            <ol className="mt-6 space-y-5">
              {[
                {
                  t: "Start the check",
                  d: "We create a one-off verification session and open the provider's hosted flow.",
                },
                {
                  t: "Complete it securely",
                  d: "You verify directly with Didit. Your documents never touch our servers.",
                },
                {
                  t: "Return to us",
                  d: "Once done, you're sent back here. We keep no account and no stored record.",
                },
              ].map((s, i) => (
                <li key={s.t} className="flex gap-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink text-[12px] font-semibold text-white">
                    {i + 1}
                  </span>
                  <div>
                    <div className="text-[15px] font-semibold text-ink">
                      {s.t}
                    </div>
                    <p className="mt-1 text-[14px] leading-relaxed text-ink-2">
                      {s.d}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <VerifyPanel />
        </div>
      </section>
    </>
  );
}
