"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/config";
import { isPathKey, paths, type PathKey } from "@/lib/ecosystem/content";

type Form = { name: string; email: string; link: string; message: string };
type Errors = Partial<Record<"name" | "email" | "message", string>>;

const EMPTY: Form = { name: "", email: "", link: "", message: "" };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * One dialog behind every contact control on the page. The controls are real
 * mailto: links carrying `data-contact="talent|brands|business"`: with
 * JavaScript a click opens this dialog on that path, without it the visitor's
 * email app opens instead. The form posts to /api/contact, which emails the
 * studio inbox; if that fails, the visitor is told so and given the address.
 */
export function EcoContact() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const [path, setPath] = useState<PathKey>("talent");
  const [form, setForm] = useState<Form>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"editing" | "sending" | "sent" | "failed">("editing");

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const trigger = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-contact]");
      const key = trigger?.dataset.contact;
      if (!isPathKey(key)) return;
      e.preventDefault();
      setPath(key);
      setErrors({});
      setState((s) => (s === "failed" ? "editing" : s));
      dialogRef.current?.showModal();
      nameRef.current?.focus();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const close = () => dialogRef.current?.close();

  const field = (key: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const value = e.target.value;
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const next: Errors = {};
    if (!form.name.trim()) next.name = "Please add your name.";
    if (!EMAIL.test(form.email.trim())) next.email = "Please add a valid email address.";
    if (!form.message.trim()) next.message = "Tell us a little about what you want to build.";
    setErrors(next);
    if (Object.keys(next).length) {
      const first = Object.keys(next)[0];
      e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setState("sending");
    try {
      const honeypot = new FormData(e.currentTarget).get("company");
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ path, ...form, company: honeypot ?? "" }),
      });
      setState(res.ok ? "sent" : "failed");
    } catch {
      setState("failed");
    }
  };

  const p = paths[path];
  const err = (key: keyof Errors) => ({
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `eco-f-${key}-error` : undefined,
  });

  return (
    <dialog
      ref={dialogRef}
      className="eco-modal"
      aria-labelledby="eco-form-title"
      onClose={() => {
        // After a successful send, the next opening starts with a clean form.
        if (state === "sent") {
          setForm(EMPTY);
          setState("editing");
        }
      }}
      onClick={(e) => {
        // The scrim is the dialog element itself; the panel stops here.
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="eco-modal__panel">
        <div className="eco-modal__head">
          <div>
            <p className="eco-kicker">{p.kicker}</p>
            <h2 id="eco-form-title">{p.title}</h2>
          </div>
          <button type="button" className="eco-modal__close" aria-label="Close" onClick={close}>
            ×
          </button>
        </div>

        {state === "sent" ? (
          <div role="status">
            <p className="eco-thanks">Thank you, {form.name.trim()}.</p>
            <p>We have your message and will reply to {form.email.trim()}.</p>
            <button type="button" className="eco-btn eco-btn--secondary" style={{ minHeight: 48 }} onClick={close}>
              Close
            </button>
          </div>
        ) : (
          <form noValidate className="eco-form" onSubmit={onSubmit}>
            <div className="eco-field">
              <label htmlFor="eco-f-name">Name</label>
              <input
                ref={nameRef}
                id="eco-f-name"
                name="name"
                type="text"
                autoComplete="name"
                value={form.name}
                onChange={field("name")}
                {...err("name")}
              />
              <span id="eco-f-name-error" role="alert" className="eco-error">
                {errors.name}
              </span>
            </div>
            <div className="eco-field">
              <label htmlFor="eco-f-email">Email</label>
              <input
                id="eco-f-email"
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                value={form.email}
                onChange={field("email")}
                {...err("email")}
              />
              <span id="eco-f-email-error" role="alert" className="eco-error">
                {errors.email}
              </span>
            </div>
            <div className="eco-field">
              <label htmlFor="eco-f-link">
                Link <span>— {p.link}</span>
              </label>
              <input
                id="eco-f-link"
                name="link"
                type="url"
                inputMode="url"
                autoComplete="url"
                placeholder="https://"
                value={form.link}
                onChange={field("link")}
              />
            </div>
            <div className="eco-field">
              <label htmlFor="eco-f-message">Message</label>
              <textarea id="eco-f-message" name="message" rows={4} value={form.message} onChange={field("message")} {...err("message")} />
              <span id="eco-f-message-error" role="alert" className="eco-error">
                {errors.message}
              </span>
            </div>
            <div className="eco-hp" aria-hidden="true">
              <label htmlFor="eco-f-company">Company</label>
              <input id="eco-f-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            {state === "failed" ? (
              <p role="alert" className="eco-error">
                We could not send this just now. Please try again, or write to {site.email}.
              </p>
            ) : null}

            <button type="submit" className="eco-btn eco-btn--primary" disabled={state === "sending"}>
              {state === "sending" ? "Sending…" : "Send"}
            </button>
            <p className="eco-form__alt">
              Or write to <a href={`mailto:${site.email}`}>{site.email}</a>
            </p>
          </form>
        )}
      </div>
    </dialog>
  );
}
