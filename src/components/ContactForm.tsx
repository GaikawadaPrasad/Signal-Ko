"use client";

import { AlertCircle } from "lucide-react";
import { useState } from "react";
import { SubmitActionButton } from "@/components/SubmitActionButton";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [invalidShake, setInvalidShake] = useState(false);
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
    if (Object.keys(nextErrors).length > 0) {
      setInvalidShake(true);
      window.setTimeout(() => setInvalidShake(false), 320);
      return;
    }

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

  return (
    <div className="sk-card-shell p-6 sm:p-8">
      {refId ? (
        <div role="status" aria-live="polite" className="sk-grow-reveal">
          <div className="inline-flex items-center gap-2.5 rounded-[2px] border border-[rgba(92,201,139,0.38)] bg-[rgba(92,201,139,0.08)] px-3 py-1.5 text-[var(--status-success)] sk-confirm-pulse">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="sk-check-draw h-4 w-4 shrink-0"
            >
              <path d="M5 13l4 4L19 7" />
            </svg>
            <span className="font-display text-xs font-semibold uppercase tracking-[0.14em]">
              Message Received
            </span>
          </div>
          <h2 className="mt-4 font-display text-2xl font-semibold text-[var(--text-ivory)]">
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
            className="sk-btn mt-6"
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-[2px] border border-[var(--accent-red)] bg-[var(--accent-red-soft)] p-4 text-sm text-[var(--text-ivory)]"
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
            className="mt-2 min-h-[48px] w-full rounded-[2px] border border-[var(--border-strong)] bg-[#080808] px-4 py-3 text-[var(--text-ivory)]"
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
            className="mt-2 min-h-[48px] w-full rounded-[2px] border border-[var(--border-strong)] bg-[#080808] px-4 py-3 text-[var(--text-ivory)]"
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
          className="mt-2 min-h-[48px] w-full rounded-[2px] border border-[var(--border-strong)] bg-[#080808] px-4 py-3 text-[var(--text-ivory)]"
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
          className="mt-2 w-full rounded-[2px] border border-[var(--border-strong)] bg-[#080808] px-4 py-3 text-[var(--text-ivory)]"
        />
        <p id="contact-message-err" className="mt-1 min-h-[1.2rem] text-xs text-[var(--status-error)]">
          {errors.message || ""}
        </p>
      </div>

          <div className={invalidShake ? "sk-shake" : ""}>
            <SubmitActionButton
              isSubmitting={isSubmitting}
              idleLabel="Send Message"
              stages={[
                "Checking message...",
                "Assigning reference...",
                "Delivering to Signal & Ko...",
              ]}
            />
          </div>
        </form>
      )}
    </div>
  );
}
