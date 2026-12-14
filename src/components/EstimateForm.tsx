"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { CheckCircle2, Copy, Mail, Phone, Send } from "lucide-react";
import {
  estimateBody,
  estimateMailto,
  limits,
  normalizeEstimate,
  projectTypes,
  validateEstimate,
  type EstimateErrors,
  type EstimateFields,
} from "@/lib/estimate";
import { business, links } from "@/lib/site";

type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent" }
  | { kind: "email-draft"; fields: EstimateFields }
  | { kind: "failed"; fields: EstimateFields; message: string };

const fieldOrder: (keyof EstimateFields)[] = [
  "name",
  "phone",
  "email",
  "projectType",
  "location",
  "description",
];

const subscribeNothing = () => () => {};

const inputClass =
  "mt-1.5 block w-full rounded-md border border-stone-400 bg-white px-3.5 py-3 text-base text-ink placeholder:text-stone-500 aria-[invalid=true]:border-red-700 aria-[invalid=true]:ring-1 aria-[invalid=true]:ring-red-700";

export function EstimateForm({ directSend }: { directSend: boolean }) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<EstimateErrors>({});
  const [copied, setCopied] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);
  // False in the server render, so the button cannot submit before scripts load.
  const ready = useSyncExternalStore(subscribeNothing, () => true, () => false);

  useEffect(() => {
    if (status.kind !== "idle" && status.kind !== "sending") resultRef.current?.focus();
  }, [status]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const fields = normalizeEstimate(data);
    const found = validateEstimate(fields);
    setErrors(found);
    setCopied(false);

    const firstBad = fieldOrder.find((key) => found[key]);
    if (firstBad) {
      setStatus({ kind: "idle" });
      form.querySelector<HTMLElement>(`[name="${firstBad}"]`)?.focus();
      return;
    }

    if (!directSend) {
      setStatus({ kind: "email-draft", fields });
      window.location.href = estimateMailto(fields);
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const response = await fetch("/api/estimate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, company_website: data.company_website }),
      });
      const result = (await response.json().catch(() => null)) as { ok?: boolean } | null;
      if (response.ok && result?.ok) {
        form.reset();
        setStatus({ kind: "sent" });
        return;
      }
      setStatus({
        kind: "failed",
        fields,
        message:
          response.status === 429
            ? "Too many requests from this connection. Please call or email us instead."
            : "Your request was not sent.",
      });
    } catch {
      setStatus({ kind: "failed", fields, message: "Your request was not sent. Check your connection." });
    }
  }

  async function copyDetails(fields: EstimateFields) {
    try {
      await navigator.clipboard.writeText(`To: ${business.email}\n\n${estimateBody(fields)}`);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const describe = (key: keyof EstimateFields, hint?: string) => ({
    id: `estimate-${key}`,
    name: key,
    "aria-invalid": Boolean(errors[key]),
    "aria-describedby": errors[key] ? `estimate-${key}-error` : hint,
  });

  const error = (key: keyof EstimateFields) =>
    errors[key] ? (
      <p id={`estimate-${key}-error`} className="mt-1.5 text-sm font-semibold text-red-700">
        {errors[key]}
      </p>
    ) : null;

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <label htmlFor="estimate-name" className="font-semibold">
          Your name
        </label>
        <input {...describe("name")} autoComplete="name" maxLength={limits.name} required className={inputClass} />
        {error("name")}
      </div>

      <div>
        <label htmlFor="estimate-phone" className="font-semibold">
          Phone
        </label>
        <input
          {...describe("phone", "estimate-contact-hint")}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          maxLength={limits.phone}
          className={inputClass}
        />
        {error("phone")}
      </div>

      <div>
        <label htmlFor="estimate-email" className="font-semibold">
          Email
        </label>
        <input
          {...describe("email", "estimate-contact-hint")}
          type="email"
          autoComplete="email"
          maxLength={limits.email}
          className={inputClass}
        />
        {error("email")}
      </div>

      <p id="estimate-contact-hint" className="-mt-3 text-sm text-stone-600 sm:col-span-2">
        Give us a phone number, an email, or both.
      </p>

      <div>
        <label htmlFor="estimate-projectType" className="font-semibold">
          Project type
        </label>
        <select {...describe("projectType")} defaultValue="" required className={inputClass}>
          <option value="" disabled>
            Choose one
          </option>
          {projectTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
        {error("projectType")}
      </div>

      <div>
        <label htmlFor="estimate-location" className="font-semibold">
          Project location
        </label>
        <input
          {...describe("location")}
          placeholder="Town or street address"
          autoComplete="street-address"
          maxLength={limits.location}
          required
          className={inputClass}
        />
        {error("location")}
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="estimate-description" className="font-semibold">
          Tell us about the project
        </label>
        <textarea
          {...describe("description")}
          rows={5}
          maxLength={limits.description}
          required
          placeholder="Fence style you have in mind, rough length, number of gates, anything damaged…"
          className={inputClass}
        />
        {error("description")}
      </div>

      {/* Spam trap: hidden from people and screen readers. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="company_website">Leave this empty</label>
        <input id="company_website" name="company_website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="sm:col-span-2">
        <button type="submit" disabled={!ready || status.kind === "sending"} className="btn btn-primary w-full">
          {directSend ? <Send aria-hidden className="size-5" /> : <Mail aria-hidden className="size-5" />}
          {status.kind === "sending" ? "Sending…" : directSend ? "Send estimate request" : "Create my email request"}
        </button>
        <p className="mt-3 text-sm text-stone-600">
          {directSend
            ? "We use these details only to respond to your request."
            : `This opens a ready-to-send email to ${business.email} in your email app. Nothing is sent until you press Send there.`}
        </p>
        <noscript>
          <p className="mt-3 font-semibold">
            This form needs JavaScript. Please call {business.phone.display} or email {business.email}.
          </p>
        </noscript>
      </div>

      <div ref={resultRef} tabIndex={-1} role="status" className="empty:hidden sm:col-span-2">
        {status.kind === "sent" && (
          <div className="rounded-lg border-2 border-pine-700 bg-pine-50 p-5">
            <p className="flex items-center gap-2 font-semibold text-pine-900">
              <CheckCircle2 aria-hidden className="size-5" /> Your request was sent.
            </p>
            <p className="mt-1">
              If it is urgent, call <a className="link" href={links.tel}>{business.phone.display}</a>.
            </p>
          </div>
        )}

        {(status.kind === "email-draft" || status.kind === "failed") && (
          <div className="rounded-lg border-2 border-cedar-700 bg-cedar-50 p-5">
            <p className="font-semibold">
              {status.kind === "failed" ? status.message : "One more step: press Send in your email app."}
            </p>
            <p className="mt-1">
              {status.kind === "failed"
                ? "Email it to us or call instead — your details are still filled in."
                : "Your request has not been sent yet. If no email window opened, copy the details or call us."}
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a className="btn btn-outline btn-sm" href={estimateMailto(status.fields)}>
                <Mail aria-hidden className="size-4" /> Open email
              </a>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => copyDetails(status.fields)}>
                <Copy aria-hidden className="size-4" /> {copied ? "Copied" : "Copy details"}
              </button>
              <a className="btn btn-outline btn-sm" href={links.tel}>
                <Phone aria-hidden className="size-4" /> {business.phone.display}
              </a>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}
