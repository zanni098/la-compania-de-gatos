"use client";

import { useState } from "react";

type State = "idle" | "loading" | "error";

export function VerifyPanel() {
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState("");

  async function begin() {
    setState("loading");
    setError("");
    try {
      const res = await fetch("/api/verify", { method: "POST" });
      const json = await res.json();
      if (!res.ok || !json.url) {
        throw new Error(
          json.error || "Could not start verification right now."
        );
      }
      window.location.href = json.url as string;
    } catch (err) {
      setState("error");
      setError(
        err instanceof Error ? err.message : "Something went wrong. Try again."
      );
    }
  }

  return (
    <div className="card p-8 md:p-10">
      <div className="flex items-start gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-brand text-brand-ink">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 3l7 3v5c0 4.5-3 7.7-7 9-4-1.3-7-4.5-7-9V6l7-3z"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path
              d="M9 12l2 2 4-4"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div>
          <h2 className="text-[18px] font-semibold text-ink">
            Verify your identity
          </h2>
          <p className="mt-2 text-[14px] leading-relaxed text-ink-2">
            For sensitive engagements you can complete a quick, secure identity
            check powered by Didit. It opens in a hosted, encrypted flow — we
            never see or store your documents, and no account is created.
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={begin}
        disabled={state === "loading"}
        className="btn btn-primary mt-7 w-full disabled:opacity-60"
      >
        {state === "loading" ? "Starting…" : "Begin verification"}
      </button>

      {state === "error" && (
        <p
          role="alert"
          className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-[13.5px] text-amber-800"
        >
          {error}
        </p>
      )}

      <ul className="mt-7 space-y-2.5 border-t border-line pt-6 text-[13px] text-ink-2">
        {[
          "Hosted and encrypted by the verification provider",
          "No sign-up — nothing is stored on our side",
          "You can close the flow at any time",
        ].map((x) => (
          <li key={x} className="flex items-start gap-2.5">
            <span className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
            {x}
          </li>
        ))}
      </ul>
    </div>
  );
}
