const platforms = [
  {
    name: "Telegram",
    d: "Bot API integrations with rich conversational flows.",
  },
  {
    name: "WhatsApp",
    d: "Business API messaging with verified, secure delivery.",
  },
  { name: "Discord", d: "Community and ops bots with slash commands." },
  { name: "Slack", d: "Internal automation and workflow assistants." },
];

function Glyph({ name }: { name: string }) {
  const common = {
    width: 26,
    height: 26,
    viewBox: "0 0 24 24",
    fill: "currentColor",
  } as const;
  switch (name) {
    case "Telegram":
      return (
        <svg {...common}>
          <path d="M21.9 4.3 18.5 20c-.2 1-.9 1.3-1.8.8l-4.9-3.6-2.4 2.3c-.3.3-.5.5-1 .5l.3-5 9.1-8.2c.4-.3-.1-.5-.6-.2L6.3 13.6 1.5 12c-1-.3-1-1 .2-1.5l18.7-7.2c.9-.3 1.6.2 1.5 1z" />
        </svg>
      );
    case "WhatsApp":
      return (
        <svg {...common}>
          <path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.8 4.9-1.3A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 20zm4.4-5.6c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.2-.4.2-.4.6-1.2.1-.2 0-.4 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2c0 1.3.9 2.5 1.1 2.7.1.2 1.9 2.9 4.6 4 .6.3 1.1.4 1.5.5.6.2 1.2.2 1.6.1.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1 0-.1-.2-.2-.4-.3z" />
        </svg>
      );
    case "Discord":
      return (
        <svg {...common}>
          <path d="M20 5.3A17 17 0 0 0 15.7 4l-.3.5a13 13 0 0 1 3.7 1.8 12 12 0 0 0-10.3 0A13 13 0 0 1 12.5 4.5L12.3 4A17 17 0 0 0 8 5.3 18 18 0 0 0 5 18a17 17 0 0 0 5.1 2.6l.6-1a11 11 0 0 1-1.8-.9l.4-.3a12 12 0 0 0 9.4 0l.4.3a11 11 0 0 1-1.8.9l.6 1A17 17 0 0 0 23 18a18 18 0 0 0-3-12.7zM9.7 15.5c-.9 0-1.6-.9-1.6-1.9s.7-1.9 1.6-1.9 1.6.9 1.6 1.9-.7 1.9-1.6 1.9zm4.6 0c-.9 0-1.6-.9-1.6-1.9s.7-1.9 1.6-1.9 1.6.9 1.6 1.9-.7 1.9-1.6 1.9z" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M6 8a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm5 0V6a2 2 0 1 1 2 2h-2zm0 0h2v2a2 2 0 1 1-2-2zm5 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm-5 5v2a2 2 0 1 1-2-2h2zm0 0H9v-2a2 2 0 1 1 2 2zM8 13a2 2 0 1 1-4 0 2 2 0 0 1 4 0z" />
        </svg>
      );
  }
}

export function Platforms() {
  return (
    <section id="platforms" className="section pb-24 md:pb-32">
      <div className="card overflow-hidden">
        <div className="p-8 md:p-12">
          <div className="max-w-[42rem]">
            <p className="kicker">Where agents go to work</p>
            <h2 className="display mt-4 text-[30px] md:text-[44px]">
              Meet users where they already are.
            </h2>
            <p className="mt-5 text-[17px] text-[var(--ink-soft)] leading-relaxed">
              We ship LLM-powered bots across four messaging platforms — built on
              OpenClaw and Hermes, secured with HMAC-signed verification and
              webhook integrations.
            </p>
          </div>

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {platforms.map((p) => (
              <div
                key={p.name}
                className="rounded-2xl border border-[var(--line)] bg-[var(--cream)] p-6 hover:bg-white transition-colors"
              >
                <div className="flame-text">
                  <Glyph name={p.name} />
                </div>
                <div className="mt-4 font-semibold text-[18px]">{p.name}</div>
                <p className="mt-2 text-[14px] text-[var(--ink-soft)] leading-relaxed">
                  {p.d}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
