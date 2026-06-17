import { NextResponse } from "next/server";
import { getAnthropicClient, isAnthropicConfigured } from "@/lib/anthropic";
import { isShopifyConfigured, updateProduct } from "@/lib/shopify";

export const runtime = "nodejs";

type Body = {
  title?: string;
  productType?: string;
  vendor?: string;
  tags?: string;
  productId?: string; // if provided, writes result back to Shopify
};

export async function POST(req: Request) {
  let body: Body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const title = (body.title || "").trim();
  if (!title) {
    return NextResponse.json(
      { error: "product title is required." },
      { status: 400 }
    );
  }

  if (!isAnthropicConfigured()) {
    return NextResponse.json(
      { error: "ANTHROPIC_API_KEY is not configured." },
      { status: 503 }
    );
  }

  const context = [
    `Product title: ${title}`,
    body.productType ? `Product type: ${body.productType}` : null,
    body.vendor ? `Vendor/brand: ${body.vendor}` : null,
    body.tags ? `Tags: ${body.tags}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const anthropic = getAnthropicClient();

  const message = await anthropic.messages.create({
    model: "claude-opus-4-8",
    max_tokens: 1024,
    thinking: { type: "adaptive" },
    messages: [
      {
        role: "user",
        content: `You are an expert Shopify copywriter. Write a compelling product listing for a Shopify store.

${context}

Return ONLY valid JSON with these exact keys:
{
  "title": "Optimized product title (concise, keyword-rich)",
  "description": "HTML description (2-3 paragraphs, use <p> and <ul> tags, highlight benefits)",
  "tags": "comma-separated SEO tags (max 10)",
  "metaTitle": "SEO meta title (max 60 chars)",
  "metaDescription": "SEO meta description (max 155 chars)"
}

No markdown fences, no extra text — only the JSON object.`,
      },
    ],
  });

  const textBlock = message.content.find((b) => b.type === "text");
  if (!textBlock || textBlock.type !== "text") {
    return NextResponse.json(
      { error: "Claude returned no text content." },
      { status: 500 }
    );
  }

  let parsed: Record<string, string>;
  try {
    parsed = JSON.parse(textBlock.text.trim());
  } catch {
    return NextResponse.json(
      { error: "Claude response was not valid JSON.", raw: textBlock.text },
      { status: 500 }
    );
  }

  if (body.productId && isShopifyConfigured()) {
    try {
      await updateProduct(body.productId, {
        title: parsed.title,
        body_html: parsed.description,
        tags: parsed.tags,
      });
      return NextResponse.json({ ok: true, updated: true, ...parsed });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Unknown error";
      return NextResponse.json(
        { ok: true, updated: false, shopifyError: msg, ...parsed },
        { status: 207 }
      );
    }
  }

  return NextResponse.json({ ok: true, updated: false, ...parsed });
}
