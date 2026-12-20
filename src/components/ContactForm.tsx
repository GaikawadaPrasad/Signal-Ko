"use client";

import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { useState } from "react";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [refId, setRefId] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError("");

    const nextErrors: Record<string, string> = {};
    if (!name.trim()) nextErrors.name = "Please enter your name.";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!subject.trim()) nextErrors.subject = "Please enter a subject.";
    if (message.trim().length < 10) {
      nextErrors.message = "Please include at least 10 characters in your message.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSubmitError(data.error || "Unable to send message.");
        return;
      }
      setRefId(data.reference_id);
    } catch {
      setSubmitError("Network error while sending message. Your text was kept.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (refId) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-card)] p-8"
      >
        <div className="flex items-center gap-2.5 text-[var(--status-success)]">
          <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          <span className="font-display text-xs font-semibold uppercase tracking-[0.14em]">
            Message Received
          </span>
        </div>
        <h2 className="mt-3 font-display text-2xl font-bold text-[var(--text-ivory)]">
          Thanks for reaching out, {name}.
        </h2>
        <p className="mt-2 text-sm text-[var(--text-muted)]">
          Reference ID:{" "}
          <strong className="font-display text-[var(--accent-red)] tabular-nums">
            {refId}
          </strong>
        </p>
        <button
          type="button"
          onClick={() => {
            setRefId("");
            setSubject("");
            setMessage("");
          }}
          className="mt-6 inline-flex min-h-[44px] items-center rounded-[4px] border border-[var(--border-strong)] px-4 py-2 font-display text-sm text-[var(--text-ivory)]"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-6 rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-card)] p-6 sm:p-8"
    >
      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-[6px] border border-[var(--accent-red)] bg-[var(--accent-red-soft)] p-4 text-sm text-[var(--text-ivory)]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-red)]" />
          <span>{submitError}</span>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block font-display text-sm font-medium text-[var(--text-ivory)]"
          >
            Your Name <span className="text-[var(--accent-red)]">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((p) => ({ ...p, name: "" }));
            }}
            aria-invalid={Boolean(errors.name)}
            aria-describedby="contact-name-err"
            className="mt-2 min-h-[48px] w-full rounded-[4px] border border-[var(--border-strong)] bg-[#080808] px-4 py-3 text-[var(--text-ivory)]"
          />
          <p id="contact-name-err" className="mt-1 min-h-[1.2rem] text-xs text-[var(--status-error)]">
            {errors.name || ""}
          </p>
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block font-display text-sm font-medium text-[var(--text-ivory)]"
          >
            Email <span className="text-[var(--accent-red)]">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            spellCheck={false}
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((p) => ({ ...p, email: "" }));
            }}
            aria-invalid={Boolean(errors.email)}
            aria-describedby="contact-email-err"
            className="mt-2 min-h-[48px] w-full rounded-[4px] border border-[var(--border-strong)] bg-[#080808] px-4 py-3 text-[var(--text-ivory)]"
          />
          <p id="contact-email-err" className="mt-1 min-h-[1.2rem] text-xs text-[var(--status-error)]">
            {errors.email || ""}
          </p>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="block font-display text-sm font-medium text-[var(--text-ivory)]"
        >
          Subject <span className="text-[var(--accent-red)]">*</span>
        </label>
        <input
          id="contact-subject"
          type="text"
          required
          value={subject}
          onChange={(e) => {
            setSubject(e.target.value);
            if (errors.subject) setErrors((p) => ({ ...p, subject: "" }));
          }}
          aria-invalid={Boolean(errors.subject)}
          aria-describedby="contact-subject-err"
          className="mt-2 min-h-[48px] w-full rounded-[4px] border border-[var(--border-strong)] bg-[#080808] px-4 py-3 text-[var(--text-ivory)]"
          placeholder="Press, partnership, or general question"
        />
        <p id="contact-subject-err" className="mt-1 min-h-[1.2rem] text-xs text-[var(--status-error)]">
          {errors.subject || ""}
        </p>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block font-display text-sm font-medium text-[var(--text-ivory)]"
        >
          Message <span className="text-[var(--accent-red)]">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (errors.message) setErrors((p) => ({ ...p, message: "" }));
          }}
          aria-invalid={Boolean(errors.message)}
          aria-describedby="contact-message-err"
          className="mt-2 w-full rounded-[4px] border border-[var(--border-strong)] bg-[#080808] px-4 py-3 text-[var(--text-ivory)]"
        />
        <p id="contact-message-err" className="mt-1 min-h-[1.2rem] text-xs text-[var(--status-error)]">
          {errors.message || ""}
        </p>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        aria-busy={isSubmitting}
        className="sk-btn sk-btn-red disabled:opacity-60"
      >
        {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
        <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
      </button>
    </form>
  );
}
