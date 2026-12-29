import { services as offered, type Service } from "./config";
import type { Dictionary } from "./i18n";

/**
 * One validator, imported by both the form and the API routes, so the
 * inline errors a visitor sees match exactly what the server enforces —
 * in whichever language they are reading the page.
 */

export type Intent = "call" | "message";
export type ErrorCopy = Dictionary["console"]["errors"];

export type ApplicationInput = {
  intent: Intent;
  name: string;
  email: string;
  services: string[];
  /** Company name or profile link. Optional, free text. */
  business: string;
  idea: string;
  slotStart?: string;
  visitorTimeZone?: string;
  locale?: string;
  /** Honeypot: real people never fill this in. The real field is `business`. */
  company?: string;
};

export type FieldErrors = Partial<Record<keyof ApplicationInput, string>>;

export type ValidatedApplication = {
  intent: Intent;
  name: string;
  email: string;
  services: Service[];
  business?: string;
  idea: string;
  slotStart?: string;
  visitorTimeZone?: string;
  locale: string;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

/** The body is whatever was posted, so nothing about its types can be trusted. */
const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");

/** An unknown zone would make every later date format throw, so it is dropped here. */
function timeZone(value: unknown): string | undefined {
  const zone = text(value);
  if (!zone || zone.length > 64) return undefined;
  try {
    new Intl.DateTimeFormat("en", { timeZone: zone });
    return zone;
  } catch {
    return undefined;
  }
}

export function validateApplication(
  input: Partial<ApplicationInput>,
  e: ErrorCopy,
): { ok: boolean; errors: FieldErrors; data?: ValidatedApplication } {
  const errors: FieldErrors = {};
  const intent: Intent = input.intent === "call" ? "call" : "message";

  const name = text(input.name);
  if (name.length < 2) errors.name = e.name;
  else if (name.length > 80) errors.name = e.nameLong;

  const email = text(input.email);
  if (!email) errors.email = e.emailMissing;
  else if (!EMAIL.test(email)) errors.email = e.emailInvalid;
  else if (email.length > 160) errors.email = e.emailLong;

  const asked: unknown[] = Array.isArray(input.services) ? input.services : [];
  const services = offered.filter((service) => asked.includes(service));
  if (services.length === 0) errors.services = e.services;

  const business = text(input.business);
  if (business.length > 200) errors.business = e.businessLong;

  const idea = text(input.idea);
  if (idea.length < 10) errors.idea = e.idea;
  else if (idea.length > 2000) errors.idea = e.ideaLong;

  if (intent === "call") {
    const slotStart = text(input.slotStart);
    if (!slotStart) errors.slotStart = e.slotMissing;
    else {
      const when = new Date(slotStart);
      if (Number.isNaN(when.getTime())) errors.slotStart = e.slotInvalid;
      else if (when.getTime() < Date.now()) errors.slotStart = e.slotPast;
    }
  }

  const ok = Object.keys(errors).length === 0;
  if (!ok) return { ok, errors };

  return {
    ok,
    errors,
    data: {
      intent,
      name,
      email,
      services,
      business: business || undefined,
      idea,
      slotStart: intent === "call" ? text(input.slotStart) : undefined,
      visitorTimeZone: timeZone(input.visitorTimeZone),
      locale: text(input.locale) || "en",
    },
  };
}

/** Silently drop honeypot hits: a bot should get a 200 and learn nothing. */
export function isBot(input: Partial<ApplicationInput>): boolean {
  return Boolean(text(input.company));
}

const REFERENCE_ALPHABET = "ACDEFGHJKLMNPQRSTUVWXYZ23456789";

/** MS-2026-K7Q4: a file number the sender can quote back to us. */
export function createReference(now = new Date()): string {
  let tail = "";
  const bytes = crypto.getRandomValues(new Uint8Array(4));
  for (const byte of bytes) tail += REFERENCE_ALPHABET[byte % REFERENCE_ALPHABET.length];
  return `MS-${now.getUTCFullYear()}-${tail}`;
}
