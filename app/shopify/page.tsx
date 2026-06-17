import type { Metadata } from "next";
import { PageHeader, CTABand } from "@/components/ui";
import { ProductDescriptionDemo } from "@/components/ProductDescriptionDemo";

export const metadata: Metadata = {
  title: "Shopify Autopilot",
  description:
    "We wire Claude AI into your Shopify store — product listings written in seconds, customer replies drafted instantly, and order workflows that run themselves.",
};

const FEATURES = [
  {
    icon: "01",
    title: "AI-generated product listings",
    body: "Drop in a product name and Claude returns an SEO-optimized title, HTML description, meta tags, and keyword tags — in under 10 seconds. Write once, ship immediately.",
  },
  {
    icon: "02",
    title: "Instant customer reply drafts",
    body: "Paste a customer message, and Claude fetches the order details from Shopify then writes a warm, accurate reply. Your support team reviews and sends — never starts from blank.",
  },
  {
    icon: "03",
    title: "Order webhook automation",
    body: "Every new order triggers a personalized confirmation note via Claude — no templates, no copy-paste. Feels hand-written because it's generated fresh for every customer.",
  },
  {
    icon: "04",
    title: "Runs on your existing store",
    body: "Three API keys. No plugins, no per-seat fees, no new dashboard to learn. Plugs into symbiothus.myshopify.com or any Shopify store in under an hour.",
  },
];

const NUMBERS = [
  { value: "$29", label: "estimated monthly API cost for a mid-size store" },
  { value: "~8s", label: "to generate a full product listing from a title" },
  { value: "3", label: "API keys to get started (Anthropic + Shopify)" },
  { value: "0", label: "new dashboards or plugins required" },
];

export default function ShopifyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Shopify Autopilot"
        title="Your Shopify store, run by Claude."
        lede="Product descriptions, customer replies, and order workflows — automated with Claude AI and wired directly into the Shopify Admin API. No plugins. Just results."
      />

      {/* Numbers */}
      <section className="container-x py-12 md:py-16">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
          {NUMBERS.map((n) => (
            <div key={n.label} className="bg-surface px-6 py-8">
              <div className="text-[38px] font-semibold tracking-tight text-brand">
                {n.value}
              </div>
              <div className="mt-1 text-[13px] leading-snug text-ink-2">
                {n.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="container-x py-8 md:py-12">
        <div className="space-y-px overflow-hidden rounded-2xl border border-line bg-line">
          {FEATURES.map((f) => (
            <div key={f.icon} className="bg-surface p-8 md:p-10 grid md:grid-cols-[0.9fr_1.1fr] gap-6">
              <div>
                <div className="font-mono text-[13px] text-ink-3">{f.icon}</div>
                <h2 className="mt-3 text-[22px] font-semibold tracking-tight text-ink">
                  {f.title}
                </h2>
              </div>
              <p className="text-[15px] leading-relaxed text-ink-2 md:pt-8">
                {f.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Live demo */}
      <section className="container-x py-12 md:py-20">
        <div className="mb-8">
          <p className="eyebrow">Try it now</p>
          <h2 className="display-sm mt-2">Generate a product listing</h2>
          <p className="lede mt-3 max-w-xl">
            Type any product name below and Claude will write the full listing —
            SEO title, HTML description, and keyword tags — live in your browser.
          </p>
        </div>
        <ProductDescriptionDemo />
      </section>

      {/* How it works */}
      <section className="container-x py-12 md:py-20 border-t border-line">
        <p className="eyebrow">How it works</p>
        <h2 className="display-sm mt-2 mb-10">Three endpoints. Full autopilot.</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              endpoint: "POST /api/shopify/describe-product",
              title: "Product description agent",
              desc: "Send a product title. Receive an optimized listing. Pass a productId and it writes the result straight back to Shopify.",
            },
            {
              endpoint: "POST /api/shopify/customer-reply",
              title: "Customer support agent",
              desc: "Send the customer message and order number. Claude fetches order details from Shopify and drafts a personal reply.",
            },
            {
              endpoint: "POST /api/shopify/webhooks/orders-created",
              title: "Order webhook agent",
              desc: "Register this URL in Shopify webhooks. Every new order triggers a personalized confirmation note — verified with HMAC-SHA256.",
            },
          ].map((e) => (
            <div
              key={e.endpoint}
              className="rounded-xl border border-line bg-surface p-6"
            >
              <p className="font-mono text-[11px] text-brand break-all">{e.endpoint}</p>
              <h3 className="mt-3 text-[17px] font-semibold text-ink">{e.title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-ink-2">{e.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <CTABand />
    </>
  );
}
