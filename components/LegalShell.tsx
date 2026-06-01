import { PageHeader } from "@/components/ui";

export function LegalShell({
  eyebrow,
  title,
  updated,
  children,
}: {
  eyebrow: string;
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <PageHeader eyebrow={eyebrow} title={title} />
      <section className="container-x py-16 md:py-20">
        <div className="mx-auto max-w-3xl">
          <p className="mb-8 text-[13px] text-ink-3">Last updated: {updated}</p>
          <div className="prose-legal">{children}</div>
        </div>
      </section>
    </>
  );
}
