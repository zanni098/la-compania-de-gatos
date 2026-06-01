import { NextResponse } from "next/server";

export const runtime = "nodejs";

const DIDIT_BASE = "https://verification.didit.me/v3";

type Json = Record<string, unknown>;

/** Resolve a workflow id: prefer env, else discover the first available one. */
async function resolveWorkflowId(apiKey: string): Promise<string | null> {
  const fromEnv = process.env.DIDIT_WORKFLOW_ID?.trim();
  if (fromEnv) return fromEnv;

  try {
    const res = await fetch(`${DIDIT_BASE}/workflows/`, {
      headers: { "x-api-key": apiKey },
      cache: "no-store",
    });
    if (!res.ok) return null;
    const data = (await res.json()) as Json;
    const list = (
      (Array.isArray(data) && data) ||
      (Array.isArray(data.workflows) && data.workflows) ||
      (Array.isArray(data.results) && data.results) ||
      []
    ) as Json[];
    if (list.length === 0) return null;

    // Prefer the account's default workflow, then any KYC workflow, else first.
    const pick =
      list.find((w) => w.is_default === true) ??
      list.find((w) => w.workflow_type === "kyc") ??
      list[0];
    const id = pick?.workflow_id ?? pick?.uuid ?? pick?.id;
    return typeof id === "string" ? id : null;
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  const apiKey = process.env.DIDIT_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json(
      {
        configured: false,
        error:
          "Identity verification is not configured yet. Set DIDIT_API_KEY to enable it.",
      },
      { status: 503 }
    );
  }

  const workflowId = await resolveWorkflowId(apiKey);
  if (!workflowId) {
    return NextResponse.json(
      {
        configured: false,
        error:
          "No Didit workflow found. Create a workflow in the Didit Console and set DIDIT_WORKFLOW_ID.",
      },
      { status: 503 }
    );
  }

  const origin = new URL(request.url).origin;

  try {
    const res = await fetch(`${DIDIT_BASE}/session/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
      },
      body: JSON.stringify({
        workflow_id: workflowId,
        callback: `${origin}/verify/complete`,
        // stateless: a random correlation id, nothing about the user is stored
        vendor_data: `lcdg-${Date.now()}`,
      }),
      cache: "no-store",
    });

    const data = (await res.json()) as Json;
    if (!res.ok) {
      return NextResponse.json(
        {
          configured: true,
          error:
            (data.detail as string) ||
            (data.error as string) ||
            "Could not start verification. Please try again.",
        },
        { status: 502 }
      );
    }

    const url = data.url as string | undefined;
    if (!url) {
      return NextResponse.json(
        { configured: true, error: "Verification provider returned no URL." },
        { status: 502 }
      );
    }

    return NextResponse.json({ configured: true, url });
  } catch {
    return NextResponse.json(
      { configured: true, error: "Verification provider is unreachable." },
      { status: 502 }
    );
  }
}
