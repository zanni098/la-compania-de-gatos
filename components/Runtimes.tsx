const runtimes = [
  {
    name: "OpenClaw",
    role: "Primary workhorse",
    desc: "Drives most conversational flows and tool use across client deployments.",
  },
  {
    name: "OpenCode",
    role: "Code & automation",
    desc: "Handles code generation and developer-facing automation tasks.",
  },
  {
    name: "ClawCode",
    role: "Hybrid runtime",
    desc: "Bridges conversational and coding workloads where both are needed.",
  },
  {
    name: "Hermes",
    role: "Messaging backbone",
    desc: "Powers async messaging pipelines and webhook-driven integrations.",
  },
  {
    name: "Pi",
    role: "Lightweight agent",
    desc: "Fast, focused agent for narrow, high-frequency tasks.",
  },
];

export function Runtimes() {
  return (
    <section
      id="runtimes"
      className="border-y border-[var(--line)] bg-[var(--ink)] text-[var(--cream)]"
    >
      <div className="section py-24 md:py-32">
        <div className="max-w-[42rem]">
          <p className="kicker text-[#c9b79a]">The runtimes</p>
          <h2 className="display mt-4 text-[34px] md:text-[52px] text-[var(--cream)]">
            Five runtimes,
            <br />
            one <span className="flame-text">coordinated</span> workforce.
          </h2>
          <p className="mt-5 text-[18px] text-[#cabfae] leading-relaxed">
            We don&apos;t bet on a single model or framework. Each runtime plays
            to its strengths, and Paperclip keeps them working together.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-px overflow-hidden rounded-2xl bg-white/10">
          {runtimes.map((r, i) => (
            <div
              key={r.name}
              className="bg-[var(--ink)] p-8 hover:bg-[#1d1812] transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="text-[28px] font-semibold tracking-tight">
                  {r.name}
                </span>
                <span className="font-mono text-[12px] text-[#9b8f7c]">
                  0{i + 1}
                </span>
              </div>
              <div className="mt-1 text-[13px] flame-text font-semibold uppercase tracking-wide">
                {r.role}
              </div>
              <p className="mt-4 text-[15px] text-[#c4b9a8] leading-relaxed">
                {r.desc}
              </p>
            </div>
          ))}
          <div className="bg-gradient-to-br from-[#ff7a00] to-[#f5301e] p-8 flex flex-col justify-between">
            <span className="text-[28px] font-semibold tracking-tight text-white">
              + yours
            </span>
            <p className="mt-4 text-[15px] text-white/90 leading-relaxed">
              Need a specific model or framework in the mix? We integrate it via
              litellm and a unified tool layer.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
