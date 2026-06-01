const items = [
  "OpenClaw",
  "OpenCode",
  "ClawCode",
  "Hermes",
  "Pi",
  "Paperclip",
  "Claude Code",
  "litellm",
  "Telegram",
  "WhatsApp",
  "Discord",
  "Slack",
  "Supabase",
  "Vertex AI",
];

export function Marquee() {
  const row = [...items, ...items];
  return (
    <section className="py-10 border-y border-[var(--line)] bg-[var(--paper)] overflow-hidden">
      <div className="section">
        <p className="kicker text-center mb-7">
          The agent stack we build & orchestrate
        </p>
      </div>
      <div className="relative">
        <div className="marquee-track">
          {row.map((item, i) => (
            <span
              key={i}
              className="mx-7 text-[19px] font-medium text-[var(--ink-soft)] whitespace-nowrap"
            >
              {item}
              <span className="mx-7 flame-text">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
