const services = [
  {
    title: "Multi-runtime agent operations",
    desc: "We run five distinct agent runtimes in parallel and match each to the job — so workflows stay fast and resilient if any one runtime underperforms.",
    points: [
      "OpenClaw, OpenCode, ClawCode, Hermes & Pi",
      "Runtime selection per task",
      "Failover & redundancy",
      "Deployed into live client workflows",
    ],
  },
  {
    title: "Governed orchestration",
    desc: "Using Paperclip, we structure agents like a real organization — roles, reporting lines, and hard limits, not a single runaway chatbot.",
    points: [
      "CEO / CTO / CMO agent roles",
      "Org charts & reporting lines",
      "Budgets & spend ceilings",
      "Governance & oversight rules",
    ],
  },
  {
    title: "Multi-platform bots",
    desc: "Conversational and automation bots across the channels your users already live in, engineered for production reliability and security.",
    points: [
      "Telegram, WhatsApp, Discord & Slack",
      "Webhook integrations",
      "HMAC-signed verification",
      "Async messaging pipelines",
    ],
  },
  {
    title: "Custom MCP tooling",
    desc: "We extend agents with bespoke tools and data pipelines via the Model Context Protocol, so they can reach the systems that matter.",
    points: [
      "Custom MCP servers in TypeScript",
      "Apify-powered data collection",
      "Tendem-compatible workflow stack",
      "Standardized tool interfaces",
    ],
  },
];

function Check() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      className="mt-0.5 shrink-0"
    >
      <circle cx="12" cy="12" r="11" fill="#FF7A00" opacity="0.12" />
      <path
        d="M7.5 12.5l3 3 6-6.5"
        stroke="#F5301E"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Services() {
  return (
    <section id="services" className="section py-24 md:py-32">
      <div className="max-w-[42rem]">
        <p className="kicker">What we build</p>
        <h2 className="display mt-4 text-[34px] md:text-[52px]">
          Do it all with a <span className="flame-text">company of agents.</span>
        </h2>
        <p className="mt-5 text-[18px] text-[var(--ink-soft)] leading-relaxed">
          Four building blocks that turn a pile of models into a coordinated,
          governed workforce — deployed and operated end-to-end.
        </p>
      </div>

      <div className="mt-14 grid md:grid-cols-2 gap-5">
        {services.map((s) => (
          <div
            key={s.title}
            className="card p-8 md:p-9 transition-transform duration-200 hover:-translate-y-1"
          >
            <h3 className="text-[22px] md:text-[24px] font-semibold tracking-tight">
              {s.title}
            </h3>
            <p className="mt-3 text-[15.5px] text-[var(--ink-soft)] leading-relaxed">
              {s.desc}
            </p>
            <ul className="mt-6 space-y-3">
              {s.points.map((p) => (
                <li key={p} className="flex gap-3 text-[15px]">
                  <Check />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
