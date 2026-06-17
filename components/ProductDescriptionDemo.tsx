"use client";

import { useState } from "react";

type Result = {
  title: string;
  description: string;
  tags: string;
  metaTitle: string;
  metaDescription: string;
};

export function ProductDescriptionDemo() {
  const [title, setTitle] = useState("");
  const [productType, setProductType] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;

    setLoading(true);
    setResult(null);
    setError(null);

    try {
      const res = await fetch("/api/shopify/describe-product", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: title.trim(), productType: productType.trim() }),
      });

      const json = await res.json();

      if (!res.ok || json.error) {
        setError(json.error || "Something went wrong.");
        return;
      }

      setResult(json);
    } catch {
      setError("Network error — please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-2xl border border-line bg-surface overflow-hidden">
      <div className="border-b border-line bg-muted px-6 py-4">
        <p className="font-mono text-[12px] text-ink-3 uppercase tracking-widest">
          Live demo — product description agent
        </p>
      </div>

      <div className="p-6 md:p-8">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-[13px] font-medium text-ink-2 mb-1.5">
                Product title *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Bamboo Water Bottle 32oz"
                className="w-full rounded-lg border border-line bg-bg px-3.5 py-2.5 text-[14px] text-ink placeholder:text-ink-3 focus:outline-none focus:ring-2 focus:ring-brand"
                disabled={loading}
                required
              />
            </div>
            <div>
              <label className="block text-[13px] font-medium text-ink-2 mb-1.5">
                Product type (optional)
              </label>
              <input
                type="text"
                value={productType}
                onChange={(e) => setProductType(e.target.value)}
                placeholder="e.g. Drinkware, Apparel, Supplement"
                className="w-full rounded-lg border border-line bg-bg px-3.5 py-2.5 text-[14px] text-ink placeholder:text-ink-3 focus:outline-none focus:ring-2 focus:ring-brand"
                disabled={loading}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || !title.trim()}
            className="btn btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="inline-flex items-center gap-2">
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
                Claude is writing…
              </span>
            ) : (
              "Generate product listing"
            )}
          </button>
        </form>

        {error && (
          <div className="mt-4 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-[14px] text-red-700">
            {error}
          </div>
        )}

        {result && (
          <div className="mt-6 space-y-4">
            <ResultField label="Optimized title" value={result.title} mono={false} />
            <ResultField label="SEO meta title" value={result.metaTitle} mono={false} />
            <ResultField label="Meta description" value={result.metaDescription} mono={false} />
            <ResultField label="Tags" value={result.tags} mono={true} />
            <div>
              <p className="text-[12px] font-mono uppercase tracking-widest text-ink-3 mb-2">
                Product description (HTML)
              </p>
              <div
                className="prose prose-sm max-w-none rounded-lg border border-line bg-bg px-4 py-3 text-[14px] text-ink"
                dangerouslySetInnerHTML={{ __html: result.description }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ResultField({
  label,
  value,
  mono,
}: {
  label: string;
  value: string;
  mono: boolean;
}) {
  const [copied, setCopied] = useState(false);

  function copy() {
    navigator.clipboard.writeText(value).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <p className="text-[12px] font-mono uppercase tracking-widest text-ink-3">
          {label}
        </p>
        <button
          onClick={copy}
          className="text-[12px] text-ink-3 hover:text-ink transition-colors"
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <p
        className={`rounded-lg border border-line bg-bg px-4 py-3 text-[14px] text-ink ${
          mono ? "font-mono" : ""
        }`}
      >
        {value}
      </p>
    </div>
  );
}
