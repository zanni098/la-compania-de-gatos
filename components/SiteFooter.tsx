import Link from "next/link";
import { CatMark } from "@/components/Logo";

const GROUPS: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "Product",
    links: [
      { href: "/what-we-build", label: "What we build" },
      { href: "/runtimes", label: "Runtimes" },
      { href: "/orchestration", label: "Orchestration" },
      { href: "/platforms", label: "Platforms" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/pricing", label: "Pricing" },
      { href: "/contact", label: "Contact" },
      { href: "/verify", label: "Verify identity" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/terms", label: "Terms of service" },
      { href: "/privacy", label: "Privacy policy" },
      { href: "/refund", label: "Refund policy" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="bg-dark text-on-dark">
      <div className="container-x py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <CatMark size={30} tone="dark" />
              <span className="text-[15px] font-semibold tracking-tight">
                La Compañía <span className="opacity-60">de Gatos</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-on-dark-2">
              An AI-agent automation studio. We build and run autonomous
              companies of agents — governed, multi-platform, in production.
            </p>
          </div>

          {GROUPS.map((g) => (
            <div key={g.title}>
              <h3 className="text-[12px] font-semibold uppercase tracking-[0.08em] text-on-dark-2">
                {g.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-[14px] text-on-dark/85 hover:text-on-dark transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-line-dark pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] text-on-dark-2">
            © {new Date().getFullYear()} La Compañía de Gatos. All rights
            reserved.
          </p>
          <p className="text-[13px] text-on-dark-2">
            Built for autonomous work.
          </p>
        </div>
      </div>
    </footer>
  );
}
