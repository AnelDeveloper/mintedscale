import { site } from "./config";
import { en } from "./i18n/en";
import { fill, getDictionary } from "./i18n";
import { BOOKING } from "./slots";
import type { ValidatedApplication } from "./validation";

/** Never interpolate submitted text into HTML without this. */
function esc(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function formatSlot(iso: string, timeZone: string, language = "en-GB"): string {
  return new Intl.DateTimeFormat(language, {
    timeZone,
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date(iso));
}

const BACKGROUND = "#d8f5e7";
const CARD = "#ffffff";
const TEXT = "#08302a";
const SOFT = "#3b6358";
const LINE = "#d5e8df";
const SANS = "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif";

function shell(title: string, inner: string, lang = "en"): string {
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<title>${esc(title)}</title>
</head>
<body style="margin:0;padding:0;background:${BACKGROUND};">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${BACKGROUND};padding:32px 16px;">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:${CARD};border-radius:20px;">
  <tr><td style="padding:26px 28px 0;">
    <img src="${site.url}/logo.png" width="32" height="32" alt="" style="vertical-align:middle;border-radius:9px;">
    <span style="font:700 18px/1 ${SANS};letter-spacing:-0.03em;color:${TEXT};vertical-align:middle;">&nbsp;${esc(site.name)}</span>
  </td></tr>
  ${inner}
</table>
</td></tr>
</table>
</body>
</html>`;
}

function heading(title: string, body: string): string {
  return `<tr><td style="padding:26px 28px 8px;">
      <h1 style="margin:0;font:700 26px/1.2 ${SANS};letter-spacing:-0.03em;color:${TEXT};">${esc(title)}</h1>
      <p style="margin:10px 0 0;font:400 16px/1.6 ${SANS};color:${SOFT};">${esc(body)}</p>
    </td></tr>`;
}

/** `value` is HTML: escape anything a visitor typed before passing it in. */
function row(label: string, value: string): string {
  return `<tr>
    <td style="padding:12px 16px 12px 28px;border-top:1px solid ${LINE};width:34%;font:400 14px/1.5 ${SANS};color:${SOFT};vertical-align:top;">${esc(label)}</td>
    <td style="padding:12px 28px 12px 0;border-top:1px solid ${LINE};font:400 16px/1.5 ${SANS};color:${TEXT};vertical-align:top;">${value}</td>
  </tr>`;
}

const link = (href: string, label: string) =>
  `<a href="${esc(href)}" style="color:${TEXT};">${esc(label)}</a>`;
const small = (value: string) => `<br><span style="color:${SOFT};font-size:14px;">${esc(value)}</span>`;
const table = (rows: string[]) => `<tr><td style="padding:18px 0 20px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows.filter(Boolean).join("")}</table>
    </td></tr>`;

export type NotificationContext = {
  application: ValidatedApplication;
  reference: string;
  eventLink?: string;
  meetLink?: string;
  calendarWritten: boolean;
};

/** To the studio, in English. */
export function studioNotification({
  application: a,
  reference,
  eventLink,
  meetLink,
  calendarWritten,
}: NotificationContext) {
  const isCall = a.intent === "call";
  const type = isCall ? "Call" : "Message";
  const subject = `${isCall ? "New call booked" : "New message"}: ${a.name}`;
  const needs = a.services.map((s) => en.console.services[s]).join(", ");
  const slot = isCall && a.slotStart ? formatSlot(a.slotStart, BOOKING.timeZone) : null;

  const html = shell(
    subject,
    heading(isCall ? "New call booked" : "New message", `Reply to this email to reach ${a.name} directly.`) +
      table([
        row("Reference", esc(reference)),
        row("Name", esc(a.name)),
        row("Email", link(`mailto:${a.email}`, a.email)),
        row("Needs", esc(needs)),
        a.business ? row("Company or link", esc(a.business)) : "",
        row("Message", `<span style="white-space:pre-wrap;">${esc(a.idea)}</span>`),
        slot ? row("Time", esc(slot) + small(`${BOOKING.timeZone}, ${BOOKING.durationMinutes} min`)) : "",
        a.visitorTimeZone ? row("Their timezone", esc(a.visitorTimeZone)) : "",
        isCall
          ? row(
              "Calendar",
              calendarWritten
                ? [
                    "Event created",
                    eventLink && link(eventLink, "Open"),
                    meetLink && link(meetLink, "Meet link"),
                  ]
                    .filter(Boolean)
                    .join(", ")
                : `<strong style="color:#a3261b;">Not written. Add this to your calendar by hand.</strong>`,
            )
          : "",
      ]),
  );

  const text = [
    subject,
    `Reference: ${reference}`,
    `Type: ${type}`,
    `Name: ${a.name}`,
    `Email: ${a.email}`,
    `Needs: ${needs}`,
    a.business ? `Company or link: ${a.business}` : "",
    a.visitorTimeZone ? `Their timezone: ${a.visitorTimeZone}` : "",
    slot ? `Time: ${slot} (${BOOKING.timeZone})` : "",
    isCall ? `Calendar: ${calendarWritten ? eventLink || "event created" : "NOT WRITTEN, add by hand"}` : "",
    meetLink ? `Meet: ${meetLink}` : "",
    "Message:",
    a.idea,
  ]
    .filter(Boolean)
    .join("\n");

  return { subject, html, text };
}

/** To the person who wrote in, in the language they were reading. */
export function applicantReceipt({
  application: a,
  reference,
  meetLink,
}: {
  application: ValidatedApplication;
  reference: string;
  meetLink?: string;
}) {
  const t = getDictionary(a.locale);
  const r = t.receipt;
  const isCall = a.intent === "call";
  const subject = fill(isCall ? r.callSubject : r.messageSubject, { ref: reference });
  const title = isCall ? r.callTitle : r.messageTitle;
  const body = isCall ? r.callBody : r.messageBody;
  const zone = a.visitorTimeZone || BOOKING.timeZone;
  const when =
    isCall && a.slotStart ? formatSlot(a.slotStart, zone, t.locale === "bs" ? "bs-BA" : "en-GB") : null;

  const html = shell(
    subject,
    heading(title, body) +
      table([
        when ? row(r.time, esc(when) + small(`${zone}, ${BOOKING.durationMinutes} ${r.minutes}`)) : "",
        meetLink ? row(r.join, link(meetLink, meetLink)) : "",
        row(r.reference, esc(reference)),
        row(r.contact, link(`mailto:${site.email}`, site.email)),
      ]),
    t.htmlLang,
  );

  const text = [
    title,
    body,
    when ? `${r.time}: ${when} (${zone})` : "",
    meetLink ? `${r.join}: ${meetLink}` : "",
    `${r.reference}: ${reference}`,
    `${r.contact}: ${site.email}`,
  ]
    .filter(Boolean)
    .join("\n");

  return { subject, html, text };
}
