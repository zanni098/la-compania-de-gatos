import Link from "next/link";
import { STACK } from "@/lib/content";

export function ArrowLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-1.5 text-[14px] font-medium text-ink transition-colors hover:text-ink ${className}`}
    >
      {children}
      <span className="transition-transform duration-200 group-hover:translate-x-0.5">
        →
      </span>
    </Link>
  );
}

export function PageHeader({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
}) {
  return (
    <section className="border-b border-line bg-bg dotgrid">
      <div className="container-x py-16 md:py-24">
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="display-sm mt-5 max-w-3xl text-ink">{title}</h1>
        {lede && <p className="lede mt-5 max-w-2xl">{lede}</p>}
      </div>
    </section>
  );
}

export function CTABand() {
  return (
    <section className="bg-dark text-on-dark">
      <div className="container-x py-20 md:py-28">
        <div className="max-w-2xl">
          <h2 className="display-sm text-on-dark">
            Put a company of agents to work.
          </h2>
          <p className="mt-5 text-[17px] leading-relaxed text-on-dark-2">
            Tell us the workflow you want run autonomously. We&apos;ll scope the
            agents, runtimes, and governance — and operate it for you.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="btn btn-brand">
              Start a project
            </Link>
            <Link href="/pricing" className="btn btn-ghost-dark">
              See pricing
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Marquee() {
  const items = [...STACK, ...STACK];
  return (
    <div className="marquee-mask overflow-hidden border-y border-line bg-surface py-5">
      <div className="marquee-track">
        {items.map((item, i) => (
          <span
            key={i}
            className="mx-5 inline-flex items-center gap-2.5 whitespace-nowrap text-[14px] font-medium text-ink-2"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brand" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
