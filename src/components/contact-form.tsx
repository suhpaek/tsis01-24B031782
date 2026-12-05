"use client";

import { FormEvent, useState } from "react";
type Props = { labels: { name: string; email: string; message: string; send: string; sending: string; sent: string; unavailable: string; failed: string } };

export function ContactForm({ labels }: Props) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "unavailable" | "failed">("idle");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(values) });
      const result = await response.json();
      setStatus(result.error === "unavailable" ? "unavailable" : response.ok ? "sent" : "failed");
      if (response.ok) form.reset();
    } catch {
      setStatus("failed");
    }
  }
  return <form className="contact-form" onSubmit={submit}>
    <label>{labels.name}<input name="name" autoComplete="name" required maxLength={80} /></label>
    <label>{labels.email}<input name="email" type="email" autoComplete="email" required maxLength={120} /></label>
    <label>{labels.message}<textarea name="message" required minLength={10} maxLength={2000} rows={4} /></label>
    <label className="honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
    <button className="button button-dark" type="submit" disabled={status === "sending"}>{status === "sending" ? labels.sending : labels.send}<span aria-hidden="true">↗</span></button>
    <p className="form-status" aria-live="polite">{status === "sent" ? labels.sent : status === "unavailable" ? labels.unavailable : status === "failed" ? labels.failed : ""}</p>
  </form>;
}
