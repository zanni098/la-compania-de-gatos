import { NextResponse } from "next/server";
import { createHmac, timingSafeEqual } from "crypto";
import { getAnthropicClient, isAnthropicConfigured } from "@/lib/anthropic";

export const runtime = "nodejs";

async function verifyShopifyWebhook(
  req: Request,
  rawBody: string
): Promise<boolean> {
  const secret = process.env.SHOPIFY_WEBHOOK_SECRET;
  if (!secret) return false;

  const shopifyHmac = req.headers.get("x-shopify-hmac-sha256");
  if (!shopifyHmac) return false;

  const computed = createHmac("sha256", secret)
    .update(rawBody, "utf8")
    .digest("base64");

  const a = Buffer.from(computed);
  const b = Buffer.from(shopifyHmac);
  if (a.length !== b.length) return false;

  return timingSafeEqual(a, b);
}

export async function POST(req: Request) {
  const rawBody = await req.text();

  const webhookSecret = process.env.SHOPIFY_WEBHOOK_SECRET;
  if (webhookSecret) {
    const valid = await verifyShopifyWebhook(req, rawBody);
    if (!valid) {
      return NextResponse.json({ error: "Invalid webhook signature." }, { status: 401 });
    }
  }

  let order: Record<string, unknown>;
  try {
    order = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 });
  }

  if (!isAnthropicConfigured()) {
    console.log("[webhook/orders-created] ANTHROPIC_API_KEY not set — skipping Claude note.");
    return NextResponse.json({ ok: true, skipped: true });
  }

  const customerName =
    (order.shipping_address as { first_name?: string } | undefined)?.first_name ||
    (order.customer as { first_name?: string } | undefined)?.first_name ||
    "there";

  const lineItems = (
    order.line_items as Array<{ title: string; quantity: number }> | undefined
  )
    ?.map((l) => `${l.quantity}× ${l.title}`)
    .join(", ") ?? "your items";

  const orderName = (order.name as string) || "#????";

  const anthropic = getAnthropicClient();

  const message = await anthropic.messages.create({
    model: "claude-opus-4-8",
    max_tokens: 256,
    messages: [
      {
        role: "user",
        content: `Write a short, warm, personal order confirmation note for a Shopify customer.

Customer first name: ${customerName}
Order number: ${orderName}
Items ordered: ${lineItems}

Keep it under 4 sentences. Sound human and appreciative — not like a template. No subject line.`,
      },
    ],
  });

  const textBlock = message.content.find((b) => b.type === "text");
  const note = textBlock?.type === "text" ? textBlock.text.trim() : null;

  console.log(`[webhook/orders-created] order ${orderName} — generated note:`, note);

  return NextResponse.json({ ok: true, note });
}
