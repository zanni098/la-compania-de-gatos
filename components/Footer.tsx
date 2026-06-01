import { CatMark } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-[var(--ink)] text-[var(--cream)]">
      <div className="section py-16">
        <div className="grid md:grid-cols-[1.4fr_1fr_1fr] gap-12">
          <div>
            <div className="flex items-center gap-2.5">
              <CatMark size={28} />
              <span className="font-semibold tracking-tight text-[16px]">
                La Compañía de Gatos
              </span>
            </div>
            <p className="mt-4 max-w-[36ch] text-[15px] text-[#bdb1a0] leading-relaxed">
              An AI-agent automation studio. We build and run autonomous
              companies of agents — governed, multi-platform, and in production.
            </p>
          </div>

          <div>
            <div className="kicker text-[#9b8f7c]">Explore</div>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              <FootLink href="#services" label="What we build" />
              <FootLink href="#runtimes" label="Runtimes" />
              <FootLink href="#orchestration" label="Orchestration" />
              <FootLink href="#platforms" label="Platforms" />
            </ul>
          </div>

          <div>
            <div className="kicker text-[#9b8f7c]">Get started</div>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              <FootLink href="#contact" label="Start a project" />
              <FootLink href="mailto:hello@compania-de-gatos.ai" label="Email us" />
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[13px] text-[#9b8f7c]">
          <span>
            © {new Date().getFullYear()} La Compañía de Gatos. All rights
            reserved.
          </span>
          <span className="font-mono">Built for autonomous work.</span>
        </div>
      </div>
    </footer>
  );
}

function FootLink({ href, label }: { href: string; label: string }) {
  return (
    <li>
      <a
        href={href}
        className="text-[#cabfae] hover:text-[var(--cream)] transition-colors"
      >
        {label}
      </a>
    </li>
  );
}
