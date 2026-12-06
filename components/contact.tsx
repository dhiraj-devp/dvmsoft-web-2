"use client";

import type { SiteInfo } from "@/lib/cms-types";
import { useState } from "react";

type Fields = {
  name: string;
  email: string;
  company: string;
  message: string;
};

type Errors = Partial<Record<"name" | "email" | "message", string>>;

function emptyFields(intent?: string): Fields {
  return { name: "", email: "", company: "", message: intent ?? "" };
}
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact({
  site,
  title = "Start a project.",
  lede = "Your name, email, and a short note: what you need and when. We will reply with a plan and a timeline.",
  intent,
}: {
  site: Pick<SiteInfo, "email" | "emailHref" | "phone" | "phoneHref" | "location">;
  title?: string;
  lede?: string;
  intent?: string;
}) {
  const [fields, setFields] = useState<Fields>(() => emptyFields(intent));
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function update<K extends keyof Fields>(key: K, value: Fields[K]) {
    setFields((current) => ({ ...current, [key]: value }));
    if (key !== "company") {
      setErrors((current) => ({ ...current, [key]: undefined }));
    }
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next: Errors = {};
    if (!fields.name.trim()) next.name = "Add your name.";
    if (!fields.email.trim()) next.email = "Add an email.";
    else if (!emailPattern.test(fields.email.trim())) next.email = "That email does not look complete.";
    if (!fields.message.trim()) next.message = "Tell us what you need.";
    setErrors(next);
    if (next.name || next.email || next.message) return;
    const response = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...fields, intent }),
    });
    if (!response.ok) {
      setErrors({ message: "Could not send just now. Try email instead." });
      return;
    }
    setSent(true);
  }

  return (
    <section id="contact" className="contact-band section">
      <div className="shell relative grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5 lg:pt-4">
          <h2 className="h2">{title}</h2>
          <p className="mt-5 max-w-md text-base leading-7 text-muted">{lede}</p>
          <div className="mt-10 space-y-3 text-sm">
            <a className="link block" href={site.emailHref}>
              {site.email}
            </a>
            <a className="link block" href={site.phoneHref}>
              {site.phone}
            </a>
            <p className="text-ink">{site.location}</p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="contact-panel p-6 md:p-9">
            {sent ? (
              <div role="status" className="py-6">
                <p className="text-2xl tracking-tight">Received.</p>
                <p className="mt-3 max-w-md text-sm leading-6 text-muted">
                  We’ll reply with the next step.
                </p>
                <button
                  type="button"
                  className="btn btn-ghost mt-8"
                  onClick={() => {
                    setSent(false);
                    setFields(emptyFields(intent));
                    setErrors({});
                  }}
                >
                  Write another note
                </button>
              </div>
            ) : (
              <form className="grid gap-5 sm:grid-cols-2" noValidate onSubmit={onSubmit}>
                {intent ? <input type="hidden" name="intent" value={intent} /> : null}
                <Field
                  id="name"
                  label="Name"
                  value={fields.name}
                  error={errors.name}
                  autoComplete="name"
                  onChange={(value) => update("name", value)}
                />
                <Field
                  id="email"
                  label="Email"
                  type="email"
                  value={fields.email}
                  error={errors.email}
                  autoComplete="email"
                  onChange={(value) => update("email", value)}
                />
                <Field
                  id="company"
                  label="Company"
                  value={fields.company}
                  autoComplete="organization"
                  optional
                  wide
                  onChange={(value) => update("company", value)}
                />
                <Field
                  id="message"
                  label="What you need"
                  value={fields.message}
                  error={errors.message}
                  multiline
                  wide
                  onChange={(value) => update("message", value)}
                />
                <div className="sm:col-span-2 sm:flex sm:justify-end">
                  <button type="submit" className="btn btn-primary w-full sm:w-auto">
                    Send note
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  value,
  error,
  onChange,
  type = "text",
  autoComplete,
  optional = false,
  multiline = false,
  wide = false,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  autoComplete?: string;
  optional?: boolean;
  multiline?: boolean;
  wide?: boolean;
}) {
  const describedBy = error ? `${id}-error` : undefined;
  const className = `contact-field mt-2 w-full rounded-xl border px-4 text-sm ${
    multiline ? "min-h-36 resize-y py-3" : "h-12"
  }`;

  return (
    <div className={wide ? "sm:col-span-2" : undefined}>
      <label htmlFor={id} className="text-sm">
        {label}
      </label>
      {multiline ? (
        <textarea
          id={id}
          name={id}
          value={value}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={className}
          onChange={(event) => onChange(event.target.value)}
        />
      ) : (
        <input
          id={id}
          name={id}
          type={type}
          value={value}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          aria-required={!optional}
          className={className}
          onChange={(event) => onChange(event.target.value)}
        />
      )}
      {error ? (
        <p id={`${id}-error`} role="alert" className="contact-error mt-2 text-sm">
          {error}
        </p>
      ) : null}
    </div>
  );
}
