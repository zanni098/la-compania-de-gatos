import { NextResponse } from "next/server";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase";

export const runtime = "nodejs";

type Payload = {
  name?: string;
  email?: string;
  company?: string;
  message?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let body: Payload;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = (body.name || "").trim();
  const email = (body.email || "").trim();
  const company = (body.company || "").trim();
  const message = (body.message || "").trim();

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Name, email, and message are required." },
      { status: 400 }
    );
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }
  if (message.length > 4000) {
    return NextResponse.json(
      { error: "Message is too long." },
      { status: 400 }
    );
  }

  if (!isSupabaseConfigured()) {
    // Demo mode: no database wired up yet, but the form still works.
    console.log("[contact] (demo mode) lead received:", {
      name,
      email,
      company,
    });
    return NextResponse.json({
      ok: true,
      message: "Thanks — we got your message and will be in touch shortly.",
    });
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json(
      { error: "Server is not configured correctly." },
      { status: 500 }
    );
  }

  const { error } = await supabase.from("leads").insert({
    name,
    email,
    company: company || null,
    message,
  });

  if (error) {
    console.error("[contact] supabase insert failed:", error.message);
    return NextResponse.json(
      { error: "We couldn't save your message. Please try again." },
      { status: 500 }
    );
  }

  return NextResponse.json({
    ok: true,
    message: "Thanks — we got your message and will be in touch shortly.",
  });
}
