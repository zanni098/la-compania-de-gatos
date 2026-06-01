export function CTA() {
  return (
    <section className="section pb-24 md:pb-32">
      <div className="relative overflow-hidden rounded-3xl flame-bg px-8 py-16 md:px-16 md:py-24 text-white">
        <div
          aria-hidden
          className="absolute inset-0 opacity-20 mix-blend-overlay"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, #fff 0, transparent 40%), radial-gradient(circle at 80% 70%, #fff 0, transparent 35%)",
          }}
        />
        <div className="relative max-w-[40rem]">
          <h2 className="display text-[34px] md:text-[60px]">
            Own your autonomous workforce.
          </h2>
          <p className="mt-5 text-[18px] md:text-[20px] text-white/90 leading-relaxed">
            Build, govern, and deploy a company of agents with complete control.
            We handle the runtimes, the orchestration, and the guardrails.
          </p>
          <a
            href="#contact"
            className="btn mt-9 bg-[var(--ink)] text-[var(--cream)] hover:shadow-[0_8px_30px_-8px_rgba(0,0,0,0.5)]"
          >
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
        </div>
      </div>
    </section>
  );
}
