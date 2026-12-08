import { NextResponse } from "next/server";
import { site } from "@/lib/config";
import { isPathKey, paths } from "@/lib/ecosystem/content";
import { sendMail } from "@/lib/email";
import { clientKey, rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const INBOX = process.env.CONTACT_INBOX || site.email;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const clip = (value: unknown, max: number) => String(value ?? "").trim().slice(0, max);

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/**
 * The ecosystem page's contact dialog: one message to the studio inbox, with
 * the visitor as reply-to. Deliberately small — no calendar, no receipt.
 */
export async function POST(request: Request) {
  let input: Record<string, unknown> = {};
  try {
    input = await request.json();
  } catch {
    // An empty body fails validation below.
  }

  const limit = rateLimit(clientKey(request));
  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }

  // Honeypot: answer like a success so the bot stops trying, send nothing.
  if (clip(input.company, 200)) return NextResponse.json({ ok: true });

  const path = isPathKey(input.path) ? input.path : "business";
  const name = clip(input.name, 120);
  const email = clip(input.email, 200);
  const link = clip(input.link, 400);
  const message = clip(input.message, 5000);

  if (!name || !EMAIL.test(email) || !message) {
    return NextResponse.json({ ok: false }, { status: 422 });
  }

  const lines = [
    `Path: ${paths[path].kicker}`,
    `Name: ${name}`,
    `Email: ${email}`,
    link ? `Link: ${link}` : null,
    "",
    message,
  ].filter((l): l is string => l !== null);

  const result = await sendMail({
    to: [INBOX],
    subject: `${paths[path].subject} — ${name}`,
    text: lines.join("\n"),
    html: `<div style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.5">${lines
      .map((l) => (l ? escapeHtml(l) : "&nbsp;"))
      .join("<br>")}</div>`,
    replyTo: email,
  });

  // Locally, with no mail provider set, the message is logged and that is
  // enough. In production a message that went nowhere is a failure: the
  // visitor must not be told "we have your message".
  const loggedOnly = result.provider === "console";
  if (!result.delivered && (!loggedOnly || process.env.NODE_ENV === "production")) {
    return NextResponse.json({ ok: false }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
