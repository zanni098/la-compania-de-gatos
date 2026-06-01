export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* ambient flame glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full blur-3xl opacity-25"
        style={{
          background:
            "radial-gradient(circle at center, #ff7a00 0%, #f5301e 40%, transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-20 left-[-12%] h-[420px] w-[420px] rounded-full blur-3xl opacity-20"
        style={{
          background:
            "radial-gradient(circle at center, #ffc400 0%, #ff7a00 45%, transparent 70%)",
        }}
      />

      <div className="section pt-20 pb-24 md:pt-28 md:pb-32 relative">
        <div className="rise inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--paper)] px-3.5 py-1.5 text-[13px] text-[var(--ink-soft)]">
          <span className="flame-text font-semibold">●</span>
          An AI-agent automation studio
        </div>

        <h1 className="rise display mt-7 text-[44px] sm:text-[64px] md:text-[80px] max-w-[16ch]">
          Autonomous AI.
          <br />
          On a <span className="flame-text">leash.</span>
        </h1>

        <p className="rise mt-6 max-w-[56ch] text-[18px] md:text-[20px] text-[var(--ink-soft)] leading-relaxed">
          We design, deploy, and operate fleets of AI agents that run like a
          real company — with org charts, budgets, and governance. From a single
          bot to an autonomous org, La Compañía de Gatos ships agentic systems
          that actually do the work.
        </p>

        <div className="rise mt-9 flex flex-wrap items-center gap-3">
          <a href="#contact" className="btn btn-flame">
            Start a project
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 12h14M13 6l6 6-6 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
          <a href="#services" className="btn btn-ghost">
            See what we build
          </a>
        </div>

        {/* stat strip */}
        <div className="rise mt-16 grid grid-cols-2 md:grid-cols-4 gap-px overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--line)]">
          {[
            { k: "5", v: "agent runtimes in production" },
            { k: "4", v: "messaging platforms automated" },
            { k: "24/7", v: "autonomous operation" },
            { k: "MCP", v: "custom tooling & data" },
          ].map((s) => (
            <div key={s.v} className="bg-[var(--paper)] p-6">
              <div className="display text-3xl md:text-4xl flame-text">
                {s.k}
              </div>
              <div className="mt-1.5 text-[13px] text-[var(--muted)] leading-snug">
                {s.v}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
