import { NextResponse } from "next/server";
import { sendContactMessage } from "@/lib/email";

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "invalid_body" }, { status: 400 });
  }

  const { name, email, message, company } = body;

  // Honeypot anti-spam : ce champ caché ne doit jamais être rempli par un humain.
  if (typeof company === "string" && company.trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  if (
    typeof name !== "string" ||
    name.trim().length < 2 ||
    typeof email !== "string" ||
    !isValidEmail(email.trim()) ||
    typeof message !== "string" ||
    message.trim().length < 10
  ) {
    return NextResponse.json({ error: "invalid_fields" }, { status: 400 });
  }

  try {
    await sendContactMessage({
      name: name.trim().slice(0, 200),
      email: email.trim().slice(0, 200),
      message: message.trim().slice(0, 5000),
    });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[api/contact] failed to send message", error);
    return NextResponse.json({ error: "send_failed" }, { status: 500 });
  }
}
