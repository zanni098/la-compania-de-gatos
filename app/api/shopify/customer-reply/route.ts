import { NextResponse } from "next/server";
import { getAnthropicClient, isAnthropicConfigured } from "@/lib/anthropic";
import { getOrder, isShopifyConfigured } from "@/lib/shopify";

export const runtime = "nodejs";

type Body = {
  customerMessage?: string;
  orderNumber?: string;
  customerName?: string;
  storeName?: string;
};

export async function POST(req: Request) {
  let body: Body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const customerMessage = (body.customerMessage || "").trim();
  if (!customerMessage) {
    return NextResponse.json(
      { error: "customerMessage is required." },
      { status: 400 }
    );
  }

  if (!isAnthropicConfigured()) {
    return NextResponse.json(
      { error: "ANTHROPIC_API_KEY is not configured." },
      { status: 503 }
    );
  }

  let orderContext = "";
  if (body.orderNumber && isShopifyConfigured()) {
    try {
      const order = await getOrder(body.orderNumber);
      const items = order.line_items
        .map((l) => `${l.quantity}× ${l.title} @ ${l.price} ${order.currency}`)
        .join(", ");
      orderContext = `
Order details:
- Order: ${order.name}
- Status: ${order.financial_status} / fulfillment: ${order.fulfillment_status ?? "unfulfilled"}
- Items: ${items}
- Total: ${order.total_price} ${order.currency}
- Placed: ${new Date(order.created_at).toLocaleDateString()}
${order.shipping_address ? `- Ships to: ${order.shipping_address.city}, ${order.shipping_address.country}` : ""}`;
    } catch {
      // Order fetch failed — continue without order context
    }
  }

  const storeName = body.storeName || "our store";
  const customerName = body.customerName || "the customer";

  const anthropic = getAnthropicClient();

  const message = await anthropic.messages.create({
    model: "claude-opus-4-8",
    max_tokens: 768,
    thinking: { type: "adaptive" },
    messages: [
      {
        role: "user",
        content: `You are a friendly, professional customer support agent for ${storeName}.

Customer name: ${customerName}
${orderContext}

Customer message:
"""
${customerMessage}
"""

Write a helpful, warm, and concise reply email. Address them by first name. Resolve their concern if possible. If the issue requires manual action (refund, shipping investigation), acknowledge it and set a realistic expectation. Sign off as the ${storeName} Support Team.

Return only the reply text — no subject line, no markdown, no extra commentary.`,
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

  return NextResponse.json({ ok: true, reply: textBlock.text.trim() });
}
