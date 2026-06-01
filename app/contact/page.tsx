import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell us the workflow you want run autonomously. We'll scope the agents, runtimes, and governance — and operate it for you.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Start a project"
        title="Tell us what you want to automate."
        lede="Describe the workflow, the platforms, and the outcome. We'll come back with a scoped plan for the agents, runtimes, and governance to run it."
      />

      <section className="container-x py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="card p-8 md:p-10">
            <ContactForm />
          </div>

          <div className="space-y-8">
            <div>
              <h2 className="text-[16px] font-semibold text-ink">
                What happens next
              </h2>
              <ol className="mt-4 space-y-3 text-[14px] text-ink-2">
                {[
                  "We read your note and reply by email.",
                  "We scope the workflow, runtimes, and governance.",
                  "You get a fixed plan and timeline before anything starts.",
                ].map((s, i) => (
                  <li key={s} className="flex gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand text-[12px] font-semibold text-brand-ink">
                      {i + 1}
                    </span>
                    {s}
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-xl border border-line bg-muted p-6 text-[14px] leading-relaxed text-ink-2">
              <h3 className="text-[15px] font-semibold text-ink">
                No account needed
              </h3>
              <p className="mt-2">
                We don&apos;t require sign-up or sign-in, and we don&apos;t store
                accounts. Want to verify your identity for a sensitive
                engagement?{" "}
                <Link
                  href="/verify"
                  className="text-ink underline underline-offset-2"
                >
                  Use our verification flow
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
