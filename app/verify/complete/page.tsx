import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Verification complete",
  robots: { index: false },
};

export default function VerifyCompletePage() {
  return (
    <section className="container-x py-24 md:py-32">
      <div className="mx-auto max-w-lg text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand text-brand-ink">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
            <path
              d="M5 12.5l4.5 4.5L19 7.5"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h1 className="display-sm mt-6 text-ink">Thanks — you&apos;re all set.</h1>
        <p className="lede mt-4">
          Your verification was submitted to the provider. We don&apos;t store
          your documents or create an account — there&apos;s nothing else you
          need to do here.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-secondary">
            Back to home
          </Link>
          <Link href="/contact" className="btn btn-primary">
            Start a project
          </Link>
        </div>
      </div>
    </section>
  );
}
