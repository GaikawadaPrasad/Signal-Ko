"use client";

import { AlertCircle } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { SubmitActionButton } from "@/components/SubmitActionButton";

const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "brand", label: "Brand Partners" },
  { id: "creator", label: "Creators & Collaborators" },
  { id: "client", label: "Clients" },
  { id: "partner", label: "Strategic Partners" },
];

export function TestimonialsClient() {
  const [filter, setFilter] = useState("all");
  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [feedback, setFeedback] = useState("");
  const [consentDisplay, setConsentDisplay] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [refId, setRefId] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError("");
    const nextErr: Record<string, string> = {};
    if (!fullName.trim()) nextErr.fullName = "Please enter your name.";
    if (!company.trim()) nextErr.company = "Please enter your company or brand.";
    if (!role.trim()) nextErr.role = "Please enter your role.";
    if (linkedinUrl.trim() && !/^https?:\/\/\S+\.\S+/.test(linkedinUrl.trim())) {
      nextErr.linkedinUrl = "Include https:// in your profile link.";
    }
    if (feedback.trim().length < 15) {
      nextErr.feedback = "Please share at least 15 characters about your experience.";
    }
    if (!consentDisplay) {
      nextErr.consentDisplay = "Permission is required before we can store or display feedback.";
    }
    setErrors(nextErr);
    if (Object.keys(nextErr).length > 0) return;

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: fullName,
          company_brand: company,
          role,
          linkedin_url: linkedinUrl,
          feedback,
          consent_display: consentDisplay,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSubmitError(data.error || "Unable to submit feedback right now.");
        return;
      }
      setRefId(data.reference_id);
    } catch {
      setSubmitError("Network error while saving feedback.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-16">
      {/* Category Filter + Verified-Only Policy Panel (Zero Fabricated Quotes) */}
      <div>
        <div
          role="tablist"
          aria-label="Filter testimonials by contributor role"
          className="mb-8 flex flex-wrap gap-2"
        >
          {CATEGORIES.map((cat) => {
            const active = filter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(cat.id)}
                className={`sk-chip min-h-[42px] cursor-pointer rounded-full border px-5 font-sans text-xs transition-colors ${
                  active
                    ? "border-transparent bg-gradient-to-br from-[#ff3b52] to-[#ff785a] font-semibold text-[#060607]"
                    : "border-[rgba(244,240,232,0.22)] bg-[rgba(245,241,232,0.02)] font-medium text-[var(--text-secondary)] hover:border-[#EF4053] hover:text-[#F4F0E8]"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="rounded-[2px] border border-[rgba(244,240,232,0.18)] border-l-2 border-l-[#EF4053] bg-[#101013] p-6 sm:p-10">
          <p className="font-display text-xs font-medium text-[#EF4053]">
            Verification Standard
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-[#F4F0E8]">
            Verified testimonials coming soon
          </h2>
          <p className="mt-3 max-w-[64ch] text-sm leading-relaxed text-[var(--text-secondary)]">
            We publish client and creator reviews only with explicit written
            permission. Zero fabricated quotes, unverified five-star badges, or
            invented company stories appear here.
          </p>
          <a
            href="#share-experience"
            className="sk-btn sk-btn-red mt-6"
          >
            Share Your Experience
          </a>
        </div>

        {/* Relationship Counters — Explicitly Pending Owner Verification */}
        <div className="mt-12">
          <h3 className="font-display text-xl font-semibold text-[#F4F0E8]">
            Built on relationships
          </h3>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Confirmed relationship counts are published only when verified by
            Signal &amp; Ko.
          </p>
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              "Brand partnerships",
              "Creator collaborations",
              "Completed projects",
              "Repeat collaborations",
            ].map((label) => (
              <div
                key={label}
                className="rounded-[2px] border border-[rgba(244,240,232,0.14)] bg-[#101013] p-6"
              >
                <span className="block font-display text-2xl font-semibold text-[#EF4053]">
                  Pending
                </span>
                <span className="mt-1 block text-xs text-[var(--text-muted)]">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Share Your Experience Form */}
      <div
        id="share-experience"
        className="grid grid-cols-1 items-start gap-10 border-t border-[rgba(244,240,232,0.14)] pt-14 lg:grid-cols-12"
      >
        <div className="lg:col-span-5">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#EF4053]">
            Share Your Experience
          </p>
          <h2 className="mt-2 font-display text-[clamp(28px,3.6vw,44px)] font-semibold leading-[1.05] text-[#F4F0E8]">
            Worked with us?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
            Share honest feedback from a campaign or collaboration. Submissions
            are stored privately for verification before appearing publicly.
          </p>
        </div>

        <div className="sk-card-shell p-6 sm:p-8 lg:col-span-7">
          {refId ? (
            <div role="status" aria-live="polite" className="sk-grow-reveal">
              <p className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#5cc98b]">
                Feedback Logged for Review
              </p>
              <h3 className="mt-3 font-display text-2xl font-semibold text-[#F4F0E8]">
                Thank you for sharing, {fullName}.
              </h3>
              <p className="mt-2 text-sm text-[var(--text-muted)]">
                Reference ID:{" "}
                <strong className="font-display text-[#EF4053] tabular-nums">
                  {refId}
                </strong>
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/" className="sk-btn sk-btn-red">
                  Back to Home
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {submitError && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-[2px] border border-[#EF4053] bg-[rgba(239,64,83,0.12)] p-4 text-sm text-[#F4F0E8]"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#EF4053]" />
                  <span>{submitError}</span>
                </div>
              )}

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="rev-name" className="block font-display text-sm font-medium text-[#F4F0E8]">
                    Full Name <span className="text-[#EF4053]">*</span>
                  </label>
                  <input
                    id="rev-name"
                    type="text"
                    autoComplete="name"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) setErrors((p) => ({ ...p, fullName: "" }));
                    }}
                    className="sk-input mt-2"
                  />
                  {errors.fullName && <p className="mt-1.5 text-xs text-[#ff8a94]">{errors.fullName}</p>}
                </div>

                <div>
                  <label htmlFor="rev-co" className="block font-display text-sm font-medium text-[#F4F0E8]">
                    Company / Brand <span className="text-[#EF4053]">*</span>
                  </label>
                  <input
                    id="rev-co"
                    type="text"
                    autoComplete="organization"
                    value={company}
                    onChange={(e) => {
                      setCompany(e.target.value);
                      if (errors.company) setErrors((p) => ({ ...p, company: "" }));
                    }}
                    className="sk-input mt-2"
                  />
                  {errors.company && <p className="mt-1.5 text-xs text-[#ff8a94]">{errors.company}</p>}
                </div>

                <div>
                  <label htmlFor="rev-role" className="block font-display text-sm font-medium text-[#F4F0E8]">
                    Your Role <span className="text-[#EF4053]">*</span>
                  </label>
                  <input
                    id="rev-role"
                    type="text"
                    value={role}
                    onChange={(e) => {
                      setRole(e.target.value);
                      if (errors.role) setErrors((p) => ({ ...p, role: "" }));
                    }}
                    className="sk-input mt-2"
                  />
                  {errors.role && <p className="mt-1.5 text-xs text-[#ff8a94]">{errors.role}</p>}
                </div>

                <div>
                  <label htmlFor="rev-li" className="block font-display text-sm font-medium text-[#F4F0E8]">
                    LinkedIn Profile (Optional)
                  </label>
                  <input
                    id="rev-li"
                    type="url"
                    placeholder="https://linkedin.com/in/..."
                    value={linkedinUrl}
                    onChange={(e) => {
                      setLinkedinUrl(e.target.value);
                      if (errors.linkedinUrl) setErrors((p) => ({ ...p, linkedinUrl: "" }));
                    }}
                    className="sk-input mt-2"
                  />
                  {errors.linkedinUrl && <p className="mt-1.5 text-xs text-[#ff8a94]">{errors.linkedinUrl}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="rev-msg" className="block font-display text-sm font-medium text-[#F4F0E8]">
                  Your Feedback <span className="text-[#EF4053]">*</span>
                </label>
                <textarea
                  id="rev-msg"
                  rows={4}
                  value={feedback}
                  onChange={(e) => {
                    setFeedback(e.target.value);
                    if (errors.feedback) setErrors((p) => ({ ...p, feedback: "" }));
                  }}
                  placeholder="Share what it was like collaborating with Signal & Ko."
                  className="sk-input mt-2 min-h-[120px] resize-y"
                />
                {errors.feedback && <p className="mt-1.5 text-xs text-[#ff8a94]">{errors.feedback}</p>}
              </div>

              <div>
                <label className="flex cursor-pointer items-start gap-3 text-sm text-[var(--text-secondary)]">
                  <input
                    type="checkbox"
                    checked={consentDisplay}
                    onChange={(e) => {
                      setConsentDisplay(e.target.checked);
                      if (errors.consentDisplay) setErrors((p) => ({ ...p, consentDisplay: "" }));
                    }}
                    className="mt-1 h-4 w-4 accent-[#EF4053]"
                  />
                  <span>
                    I give permission for Signal &amp; Ko. to review and publish my
                    feedback with my name and role. <span className="text-[#EF4053]">*</span>
                  </span>
                </label>
                {errors.consentDisplay && (
                  <p className="mt-1.5 text-xs text-[#ff8a94]">{errors.consentDisplay}</p>
                )}
              </div>

              <SubmitActionButton
                isSubmitting={isSubmitting}
                idleLabel="Submit Feedback"
                stages={["Validating consent...", "Recording review..."]}
              />
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
