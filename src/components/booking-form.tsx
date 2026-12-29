"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { services, site, type Service } from "@/lib/config";
import { clock, fullDate, shortDay, shortMonth } from "@/lib/dates";
import { fill, type Dictionary, type Locale } from "@/lib/i18n";
import type { FieldErrors, Intent } from "@/lib/validation";

type Availability = {
  durationMinutes: number;
  live: boolean;
  days: { date: string; slots: string[] }[];
};
type Result = { reference: string; meetLink?: string };

const EMPTY = { name: "", email: "", business: "", idea: "" };
type TextField = keyof typeof EMPTY;

/** Google Calendar's own appointment page, if one is configured. */
const APPOINTMENT_URL = process.env.NEXT_PUBLIC_GOOGLE_APPOINTMENT_URL;

export function BookingForm({ t }: { t: Dictionary }) {
  const c = t.console;
  const locale = t.locale as Locale;
  const [mode, setMode] = useState<Intent>("call");
  const [form, setForm] = useState(EMPTY);
  const [needs, setNeeds] = useState<Service[]>([]);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);

  const [availability, setAvailability] = useState<Availability | null>(null);
  const [slotsError, setSlotsError] = useState(false);
  const [date, setDate] = useState<string | null>(null);
  const [slot, setSlot] = useState<string | null>(null);

  const trap = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  const loadAvailability = useCallback(async () => {
    setSlotsError(false);
    setAvailability(null);
    setDate(null);
    setSlot(null);
    try {
      const response = await fetch("/api/availability", { cache: "no-store" });
      if (!response.ok) throw new Error(String(response.status));
      setAvailability((await response.json()) as Availability);
    } catch {
      setSlotsError(true);
    }
  }, []);

  useEffect(() => void loadAvailability(), [loadAvailability]);

  // Regroup by the visitor's own calendar day, so the list never offers a
  // "Tuesday" that is Monday night where they are.
  const days = useMemo(() => {
    const byDay = new Map<string, string[]>();
    for (const iso of availability?.days.flatMap((day) => day.slots) ?? []) {
      const key = new Date(iso).toLocaleDateString("en-CA");
      byDay.set(key, [...(byDay.get(key) ?? []), iso]);
    }
    return [...byDay]
      .map(([key, slots]) => ({ date: key, slots: slots.sort() }))
      .sort((a, b) => (a.date < b.date ? -1 : 1));
  }, [availability]);

  const activeDate = date ?? days[0]?.date;
  const times = days.find((day) => day.date === activeDate)?.slots ?? [];

  const clearError = (field: keyof FieldErrors) => setErrors((prev) => ({ ...prev, [field]: undefined }));
  const field = (name: TextField) => ({
    id: `ms-${name}`,
    name,
    value: form[name],
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `ms-${name}-error` : undefined,
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [name]: event.target.value }));
      clearError(name);
    },
  });

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSending(true);
    setNotice(null);
    try {
      const response = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          services: needs,
          intent: mode,
          slotStart: mode === "call" ? (slot ?? "") : undefined,
          visitorTimeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
          locale: t.locale,
          company: trap.current?.value ?? "",
        }),
      });
      const data = await response.json();
      if (response.ok && data.ok) {
        setResult(data as Result);
        requestAnimationFrame(() => doneRef.current?.focus());
        return;
      }
      setErrors(data.errors ?? {});
      setNotice(data.message ?? c.errors.generic);
      // Someone else took the time, so the list on screen is stale.
      if (response.status === 409) void loadAvailability();
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>("[data-invalid]")?.focus());
    } catch {
      setNotice(fill(c.errors.unreachable, { email: site.email }));
    } finally {
      setSending(false);
    }
  }

  if (result) {
    return <Done result={result} slot={mode === "call" ? slot : null} t={t} ref={doneRef} />;
  }

  return (
    <form className="book" id="apply" ref={formRef} onSubmit={onSubmit} noValidate>
      <div className="tabs" role="group" aria-label={c.tablistLabel}>
        {(
          [
            ["call", c.callTab, c.callNote],
            ["message", c.messageTab, c.messageNote],
          ] as const
        ).map(([id, label, note]) => (
          <button
            key={id}
            type="button"
            aria-pressed={mode === id}
            onClick={() => {
              setMode(id);
              setErrors({});
              setNotice(null);
            }}
          >
            <b>{label}</b>
            <span>{note}</span>
          </button>
        ))}
      </div>

      {mode === "call" ? (
        <>
          <Group title={c.stepDay}>
            {slotsError ? (
              <p className="hint">
                {c.slotsError}{" "}
                <button type="button" className="link" onClick={loadAvailability}>
                  {c.tryAgain}
                </button>{" "}
                {c.orMessage}
              </p>
            ) : !availability ? (
              <p className="hint">{c.loadingSlots}</p>
            ) : days.length === 0 ? (
              <p className="hint">{c.noSlots}</p>
            ) : (
              <div className="days">
                {days.map((day) => {
                  const d = new Date(`${day.date}T12:00:00`);
                  return (
                    <button
                      key={day.date}
                      type="button"
                      className="pick"
                      aria-pressed={day.date === activeDate}
                      onClick={() => {
                        setDate(day.date);
                        setSlot(null);
                      }}
                    >
                      <span>{shortDay(d, locale)}</span>
                      <b>{d.getDate()}</b>
                      <span>{shortMonth(d, locale)}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </Group>

          {times.length > 0 && availability ? (
            <Group
              title={c.stepTime}
              aside={`${availability.durationMinutes} ${c.minutes}`}
              error={errors.slotStart}
            >
              <div className="times">
                {times.map((iso, i) => (
                  <button
                    key={iso}
                    type="button"
                    className="pick"
                    aria-pressed={slot === iso}
                    data-invalid={errors.slotStart && i === 0 ? "" : undefined}
                    onClick={() => {
                      setSlot(iso);
                      clearError("slotStart");
                    }}
                  >
                    {clock(new Date(iso))}
                  </button>
                ))}
              </div>
              {availability.live ? null : (
                <p className="hint" style={{ marginTop: 12 }}>
                  {c.provisional}
                </p>
              )}
            </Group>
          ) : null}
        </>
      ) : null}

      <Group title={c.stepAbout}>
        <div className="fields">
          <div className="fld wide" role="group" aria-labelledby="ms-services">
            <span className="lb" id="ms-services">
              {c.fields.services}
            </span>
            <div className="needs">
              {services.map((service, i) => (
                <button
                  key={service}
                  type="button"
                  className="pick"
                  aria-pressed={needs.includes(service)}
                  data-invalid={errors.services && i === 0 ? "" : undefined}
                  onClick={() => {
                    setNeeds((prev) =>
                      prev.includes(service) ? prev.filter((s) => s !== service) : [...prev, service],
                    );
                    clearError("services");
                  }}
                >
                  {c.services[service]}
                </button>
              ))}
            </div>
            <ErrorText id="ms-services-error" text={errors.services} />
          </div>

          <div className="fld">
            <label htmlFor="ms-name">{c.fields.name}</label>
            <input
              {...field("name")}
              data-invalid={errors.name ? "" : undefined}
              autoComplete="name"
              required
            />
            <ErrorText id="ms-name-error" text={errors.name} />
          </div>
          <div className="fld">
            <label htmlFor="ms-email">{c.fields.email}</label>
            <input
              {...field("email")}
              data-invalid={errors.email ? "" : undefined}
              type="email"
              autoComplete="email"
              required
            />
            <ErrorText id="ms-email-error" text={errors.email} />
          </div>
          <div className="fld wide">
            <label htmlFor="ms-business">
              {c.fields.business} <small>({c.optional})</small>
            </label>
            <input {...field("business")} data-invalid={errors.business ? "" : undefined} />
            <ErrorText id="ms-business-error" text={errors.business} />
          </div>
          <div className="fld wide">
            <label htmlFor="ms-idea">{c.fields.idea}</label>
            <textarea
              {...field("idea")}
              data-invalid={errors.idea ? "" : undefined}
              rows={4}
              placeholder={c.fields.ideaPlaceholder}
              required
            />
            <ErrorText id="ms-idea-error" text={errors.idea} />
          </div>
        </div>
      </Group>

      {/* Honeypot: a filled "company" drops the message, so the real field is called "business". */}
      <div className="trap" aria-hidden="true">
        <label htmlFor="ms-company">Company</label>
        <input id="ms-company" ref={trap} name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="send">
        <p>{c.privacy}</p>
        <button type="submit" className="btn" disabled={sending}>
          {sending ? c.sending : mode === "call" ? c.submitCall : c.submitMessage}
        </button>
      </div>
      <p className="err" role="status">
        {notice}
      </p>

      {APPOINTMENT_URL && mode === "call" ? (
        <p className="hint">
          {c.preferGoogle}{" "}
          <a className="link" href={APPOINTMENT_URL} target="_blank" rel="noopener">
            {c.openAppointments}
          </a>
        </p>
      ) : null}
    </form>
  );
}

function Group({
  title,
  aside,
  error,
  children,
}: {
  title: string;
  aside?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <fieldset className="fs" aria-label={title}>
      <div className="fs-h">
        <b>{title}</b>
        {aside ? <span>{aside}</span> : null}
      </div>
      {children}
      <ErrorText text={error} />
    </fieldset>
  );
}

function ErrorText({ id, text }: { id?: string; text?: string }) {
  return text ? (
    <p className="err" id={id}>
      {text}
    </p>
  ) : null;
}

function Done({
  result,
  slot,
  t,
  ref,
}: {
  result: Result;
  slot: string | null;
  t: Dictionary;
  ref: React.Ref<HTMLDivElement>;
}) {
  const d = t.console.done;
  const when = slot && fullDate(new Date(slot), t.locale as Locale);

  return (
    <div className="book done" id="apply" ref={ref} tabIndex={-1}>
      <h3>{slot ? d.thanksCall : d.thanksMessage}</h3>
      <dl>
        {when ? (
          <>
            <div>
              <dt>{d.yourCall}</dt>
              <dd>{when}</dd>
            </div>
            <div>
              <dt>{d.joining}</dt>
              <dd>{result.meetLink ? <a href={result.meetLink}>{result.meetLink}</a> : d.sentToEmail}</dd>
            </div>
          </>
        ) : null}
        <div>
          <dt>{d.reference}</dt>
          <dd>{result.reference}</dd>
        </div>
      </dl>
      <a href={`mailto:${site.email}`}>{site.email}</a>
    </div>
  );
}
