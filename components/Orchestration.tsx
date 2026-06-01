export function Orchestration() {
  return (
    <section id="orchestration" className="section py-24 md:py-32">
      <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
        <div>
          <p className="kicker">Orchestration via Paperclip</p>
          <h2 className="display mt-4 text-[34px] md:text-[52px]">
            Agents with an <span className="flame-text">org chart.</span>
          </h2>
          <p className="mt-5 text-[18px] text-[var(--ink-soft)] leading-relaxed">
            The difference between a demo and a deployment is governance. We give
            every autonomous company a structure: who reports to whom, what each
            agent is allowed to spend, and where a human stays in the loop.
          </p>

          <div className="mt-9 space-y-5">
            {[
              {
                t: "Hierarchical roles",
                d: "Runtimes are assigned CEO, CTO, and CMO roles with clear responsibilities.",
              },
              {
                t: "Budgets & spend ceilings",
                d: "Hard limits keep autonomous spend predictable and auditable.",
              },
              {
                t: "Governance & oversight",
                d: "Rules and approval gates ensure agents stay on-mission.",
              },
            ].map((x) => (
              <div key={x.t} className="flex gap-4">
                <div className="mt-1 h-2.5 w-2.5 rounded-full flame-bg shrink-0" />
                <div>
                  <div className="font-semibold text-[16px]">{x.t}</div>
                  <div className="text-[15px] text-[var(--ink-soft)]">
                    {x.d}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* org chart visual */}
        <div className="card p-8 md:p-10">
          <div className="flex flex-col items-center">
            <Node label="CEO" sub="OpenClaw" tone="flame" />
            <Connector />
            <div className="grid grid-cols-2 gap-6 w-full">
              <div className="flex flex-col items-center">
                <Node label="CTO" sub="OpenCode" />
                <Connector small />
                <Node label="Engineer" sub="ClawCode" muted />
              </div>
              <div className="flex flex-col items-center">
                <Node label="CMO" sub="Hermes" />
                <Connector small />
                <Node label="Outreach" sub="Pi" muted />
              </div>
            </div>
          </div>
          <div className="mt-8 hairline pt-5 flex items-center justify-between text-[13px] text-[var(--muted)] font-mono">
            <span>budget: capped</span>
            <span>governance: on</span>
            <span>status: running</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Node({
  label,
  sub,
  tone,
  muted,
}: {
  label: string;
  sub: string;
  tone?: "flame";
  muted?: boolean;
}) {
  return (
    <div
      className={`w-full max-w-[170px] rounded-xl border px-4 py-3 text-center ${
        tone === "flame"
          ? "flame-bg text-white border-transparent"
          : muted
          ? "bg-[var(--cream)] border-[var(--line)]"
          : "bg-[var(--paper)] border-[var(--line)]"
      }`}
    >
      <div className="font-semibold text-[15px] leading-tight">{label}</div>
      <div
        className={`font-mono text-[12px] ${
          tone === "flame" ? "text-white/85" : "text-[var(--muted)]"
        }`}
      >
        {sub}
      </div>
    </div>
  );
}

function Connector({ small }: { small?: boolean }) {
  return (
    <div
      className={`w-px bg-[var(--line)] ${small ? "h-5" : "h-7"}`}
      aria-hidden
    />
  );
}
