import Link from "next/link";
import { CatMark } from "@/components/Logo";
import { ArrowLink, CTABand, Marquee } from "@/components/ui";
import { RUNTIMES, SERVICES, PLATFORMS, STATS } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      {/* ---------------- hero ---------------- */}
      <section className="relative overflow-hidden border-b border-line dotgrid">
        <div className="container-x grid items-center gap-14 py-20 md:grid-cols-[1.1fr_0.9fr] md:py-28">
          <div className="rise">
            <span className="eyebrow">AI-agent automation studio</span>
            <h1 className="display mt-6 text-ink">
              Autonomous companies,
              <br />
              run by agents.
            </h1>
            <p className="lede mt-6 max-w-xl">
              La Compañía de Gatos designs, deploys, and operates fleets of AI
              agents that work like a real organization — multi-runtime,
              governed, and live across the platforms your users already use.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-primary">
                Start a project
              </Link>
              <Link href="/what-we-build" className="btn btn-secondary">
                See what we build
              </Link>
            </div>
            <p className="mt-6 text-[13px] text-ink-3">
              No sign-up. No stored accounts. Just agents that ship work.
            </p>
          </div>

          {/* org-chart visual */}
          <div className="rise">
            <OrgCard />
          </div>
        </div>
      </section>

      <Marquee />

      {/* ---------------- stats ---------------- */}
      <section className="border-b border-line bg-surface">
        <div className="container-x grid grid-cols-2 gap-px overflow-hidden md:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="bg-surface px-2 py-10 text-center">
              <div className="text-[38px] font-semibold tracking-tight text-ink">
                {s.value}
              </div>
              <div className="mt-1 text-[13px] text-ink-2">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- what we build ---------------- */}
      <section className="container-x py-20 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="eyebrow">What we build</span>
            <h2 className="display-sm mt-4 max-w-xl text-ink">
              Not a chatbot. A coordinated org of specialized agents.
            </h2>
          </div>
          <ArrowLink href="/what-we-build">Explore the studio</ArrowLink>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {SERVICES.map((s) => (
            <article
              key={s.slug}
              className="card card-hover flex flex-col p-7"
            >
              <h3 className="text-[20px] font-semibold tracking-tight text-ink">
                {s.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-2">
                {s.summary}
              </p>
              <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {s.points.map((p) => (
                  <li
                    key={p}
                    className="flex items-start gap-2 text-[13.5px] text-ink-2"
                  >
                    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* ---------------- runtimes ---------------- */}
      <section className="border-y border-line bg-muted">
        <div className="container-x py-20 md:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="eyebrow">The runtimes</span>
              <h2 className="display-sm mt-4 max-w-xl text-ink">
                Five runtimes, matched to the work.
              </h2>
            </div>
            <ArrowLink href="/runtimes">Compare runtimes</ArrowLink>
          </div>

          <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
            {RUNTIMES.map((r) => (
              <div key={r.name} className="bg-surface p-7">
                <div className="flex items-center justify-between">
                  <h3 className="font-mono text-[15px] font-medium text-ink">
                    {r.name}
                  </h3>
                  <span className="rounded-full border border-line px-2.5 py-1 text-[11px] uppercase tracking-wide text-ink-2">
                    {r.role}
                  </span>
                </div>
                <p className="mt-4 text-[14px] leading-relaxed text-ink-2">
                  {r.blurb}
                </p>
              </div>
            ))}
            <div className="flex items-center justify-center bg-dark p-7 text-on-dark">
              <ArrowLinkDark href="/orchestration">
                See how they&apos;re orchestrated
              </ArrowLinkDark>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- platforms ---------------- */}
      <section className="container-x py-20 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="eyebrow">Where they run</span>
            <h2 className="display-sm mt-4 max-w-xl text-ink">
              Live on the platforms your users already use.
            </h2>
          </div>
          <ArrowLink href="/platforms">Platform details</ArrowLink>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PLATFORMS.map((p) => (
            <div key={p.name} className="card card-hover p-6">
              <h3 className="text-[16px] font-semibold text-ink">{p.name}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-ink-2">
                {p.blurb}
              </p>
            </div>
          ))}
        </div>
      </section>

      <CTABand />
    </>
  );
}

function ArrowLinkDark({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-1.5 text-[14px] font-medium text-on-dark"
    >
      {children}
      <span className="transition-transform duration-200 group-hover:translate-x-0.5">
        →
      </span>
    </Link>
  );
}

function OrgCard() {
  const node =
    "rounded-lg border px-3 py-2 text-[12.5px] font-medium text-center";
  return (
    <div className="rounded-2xl border border-line-dark bg-dark p-6 text-on-dark shadow-[0_30px_80px_-40px_rgba(0,0,0,0.6)] dotgrid-dark">
      <div className="flex items-center gap-2 text-[12px] text-on-dark-2">
        <CatMark size={18} tone="dark" />
        Paperclip · org runtime
      </div>

      <div className="mt-6 flex flex-col items-center gap-4">
        <div className={`${node} border-brand bg-brand text-brand-ink`}>
          CEO agent · OpenClaw
        </div>
        <div className="h-4 w-px bg-line-dark" />
        <div className="grid w-full grid-cols-2 gap-3">
          <div className={`${node} border-line-dark bg-dark-2 text-on-dark`}>
            CTO · OpenCode
          </div>
          <div className={`${node} border-line-dark bg-dark-2 text-on-dark`}>
            CMO · Hermes
          </div>
        </div>
        <div className="grid w-full grid-cols-3 gap-2">
          {["Pi", "ClawCode", "Hermes"].map((w) => (
            <div
              key={w}
              className="rounded-md border border-line-dark bg-dark px-2 py-1.5 text-center text-[11px] text-on-dark-2"
            >
              {w}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-line-dark pt-4 text-[11px] text-on-dark-2">
        <span>Budgets · governance · oversight</span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-brand" />
          running
        </span>
      </div>
    </div>
  );
}
