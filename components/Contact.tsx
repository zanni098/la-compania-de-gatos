import { ContactForm } from "./ContactForm";

export function Contact() {
  return (
    <section
      id="contact"
      className="border-t border-[var(--line)] bg-[var(--paper)]"
    >
      <div className="section py-24 md:py-32 grid lg:grid-cols-2 gap-14 lg:gap-20">
        <div>
          <p className="kicker">Start a project</p>
          <h2 className="display mt-4 text-[34px] md:text-[52px]">
            Let&apos;s put a <span className="flame-text">company of cats</span>{" "}
            to work.
          </h2>
          <p className="mt-5 text-[18px] text-[var(--ink-soft)] leading-relaxed">
            Tell us what you want to automate. We&apos;ll scope the agents, the
            runtimes, and the guardrails — and ship something that runs.
          </p>

          <div className="mt-10 space-y-4 text-[15px]">
            <Row k="Email" v="hello@compania-de-gatos.ai" />
            <Row k="Based" v="Remote · worldwide" />
            <Row k="Response" v="Within 1–2 business days" />
          </div>
        </div>

        <div className="card p-7 md:p-9">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center gap-4">
      <span className="w-20 text-[var(--muted)]">{k}</span>
      <span className="font-medium">{v}</span>
    </div>
  );
}
