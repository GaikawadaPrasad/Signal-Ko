"use client";

import { AlertCircle, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { SubmitActionButton } from "@/components/SubmitActionButton";
import type { CreatorPlatformEntry } from "@/lib/types";

const PLATFORM_OPTIONS = [
  "Instagram",
  "YouTube",
  "X",
  "LinkedIn",
  "Threads",
  "Podcast",
  "Newsletter / Blog",
  "Other",
];

const NICHE_OPTIONS = [
  "Tech, SaaS & AI",
  "Finance & FinTech",
  "Lifestyle & Culture",
  "Fashion & Beauty",
  "Food & Beverage",
  "Travel & Hospitality",
  "Health, Fitness & Wellness",
  "Gaming & Entertainment",
  "Education & Career",
  "Other",
];

interface CreatorSuccess {
  reference_id: string;
  status: string;
  privacy_default: string;
  consent_public_profile: boolean;
  notification_state: string;
}

export function CreatorRegistrationForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [cityCountry, setCityCountry] = useState("");
  const [primaryNiche, setPrimaryNiche] = useState("");
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [rateCardRange, setRateCardRange] = useState("");
  const [availability, setAvailability] = useState("Available for Briefs");
  const [bio, setBio] = useState("");
  const [platforms, setPlatforms] = useState<CreatorPlatformEntry[]>([
    { platform: "Instagram", handle: "", followers: "" },
  ]);

  // Separate mandatory storage consent vs optional public showcase permission (unchecked by default)
  const [consentStorage, setConsentStorage] = useState(false);
  const [consentPublicProfile, setConsentPublicProfile] = useState(false);

  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [invalidShake, setInvalidShake] = useState(false);
  const [success, setSuccess] = useState<CreatorSuccess | null>(null);

  const addPlatformRow = () => {
    setPlatforms((prev) => [
      ...prev,
      { platform: "YouTube", handle: "", followers: "" },
    ]);
  };

  const removePlatformRow = (index: number) => {
    if (platforms.length <= 1) return;
    setPlatforms((prev) => prev.filter((_, idx) => idx !== index));
  };

  const updatePlatformRow = (
    index: number,
    field: keyof CreatorPlatformEntry,
    value: string
  ) => {
    setPlatforms((prev) =>
      prev.map((row, idx) => (idx === index ? { ...row, [field]: value } : row))
    );
    if (errors.platforms) setErrors((p) => ({ ...p, platforms: "" }));
  };

  const validateField = (name: string, value: string | boolean): string => {
    switch (name) {
      case "fullName":
        return String(value).trim() ? "" : "Please enter your name or creator name.";
      case "email": {
        const v = String(value).trim();
        if (!v) return "Please enter your email address.";
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
          ? ""
          : "Please enter a valid email address.";
      }
      case "cityCountry":
        return String(value).trim() ? "" : "Please enter your city and country.";
      case "primaryNiche":
        return String(value).trim() ? "" : "Please choose your primary content niche.";
      case "bio":
        return String(value).trim().length >= 20
          ? ""
          : "Please write a short bio (at least 20 characters).";
      case "consentStorage":
        return value
          ? ""
          : "Storage & campaign contact consent is required to submit.";
      default:
        return "";
    }
  };

  const handleBlur = (name: string, value: string | boolean) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError("");

    const validPlatforms = platforms.filter((p) => p.platform && p.handle.trim());
    const nextErrors: Record<string, string> = {
      fullName: validateField("fullName", fullName),
      email: validateField("email", email),
      cityCountry: validateField("cityCountry", cityCountry),
      primaryNiche: validateField("primaryNiche", primaryNiche),
      bio: validateField("bio", bio),
      platforms:
        validPlatforms.length > 0
          ? ""
          : "Please add at least one platform handle.",
      consentStorage: validateField("consentStorage", consentStorage),
    };

    setTouched({
      fullName: true,
      email: true,
      cityCountry: true,
      primaryNiche: true,
      bio: true,
      platforms: true,
      consentStorage: true,
    });
    setErrors(nextErrors);

    const firstInvalid = Object.keys(nextErrors).find((k) => nextErrors[k]);
    if (firstInvalid) {
      setInvalidShake(true);
      window.setTimeout(() => setInvalidShake(false), 320);
      const idMap: Record<string, string> = {
        fullName: "creator-name",
        email: "creator-email",
        cityCountry: "creator-location",
        primaryNiche: "creator-niche",
        bio: "creator-bio",
        platforms: "creator-handle-0",
        consentStorage: "creator-consent-storage",
      };
      document.getElementById(idMap[firstInvalid])?.focus();
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/creator-applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: fullName,
          email,
          phone,
          city_country: cityCountry,
          primary_niche: primaryNiche,
          platforms: validPlatforms,
          portfolio_url: portfolioUrl,
          rate_card_range: rateCardRange,
          availability,
          bio,
          consent_storage: consentStorage,
          consent_public_profile: consentPublicProfile,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSubmitError(data.error || "Unable to submit. Your details were kept.");
        return;
      }
      setSuccess({
        reference_id: data.reference_id,
        status: data.status,
        privacy_default: data.privacy_default,
        consent_public_profile: data.consent_public_profile,
        notification_state: data.notification_state,
      });
    } catch {
      setSubmitError("Network error while submitting. Your details were kept—please retry.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="sk-card-shell p-6 sm:p-9">
      {success ? (
        <div role="status" aria-live="polite" className="sk-grow-reveal">
          <div className="inline-flex items-center gap-3 rounded-[2px] border border-[rgba(92,201,139,0.38)] bg-[rgba(92,201,139,0.08)] px-3.5 py-2 text-[var(--status-success)] sk-confirm-pulse">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="sk-check-draw h-5 w-5 shrink-0"
            >
              <path d="M5 13l4 4L19 7" />
            </svg>
            <span className="font-display text-xs font-semibold uppercase tracking-[0.14em]">
              Creator Profile Received — {success.privacy_default}
            </span>
          </div>

          <h2 className="mt-4 font-display text-2xl font-semibold text-[var(--text-ivory)] sm:text-3xl">
            Welcome, {fullName}. Your profile is under review.
          </h2>

          <dl className="mt-6 grid gap-4 rounded-[2px] border border-[var(--border-hairline)] bg-[#080808] p-5 sm:grid-cols-3">
            <div>
              <dt className="text-xs uppercase tracking-[0.1em] text-[var(--text-subtle)]">
                Reference ID
              </dt>
              <dd className="mt-1 font-display text-lg font-semibold text-[var(--accent-red)] tabular-nums">
                {success.reference_id}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.1em] text-[var(--text-subtle)]">
                Review Status
              </dt>
              <dd className="mt-1 font-display text-sm font-medium text-[var(--text-ivory)]">
                {success.status}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.1em] text-[var(--text-subtle)]">
                Public Showcase
              </dt>
              <dd className="mt-1 text-sm text-[var(--text-muted)]">
                {success.consent_public_profile
                  ? "Opted In (After Approval)"
                  : "Strictly Private"}
              </dd>
            </div>
          </dl>

          <p className="mt-5 text-sm leading-relaxed text-[var(--text-muted)]">
            Your email, phone number, and rate details remain strictly private to
            Signal &amp; Ko. admins for internal campaign matching.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/creators" className="sk-btn">
              Creator Network Overview
            </Link>
            <Link href="/" className="sk-btn sk-btn-red">
              Return Home
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-8">
      {submitError && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-[2px] border border-[var(--accent-red)] bg-[var(--accent-red-soft)] p-4 text-sm text-[var(--text-ivory)]"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-red)]" />
          <span>{submitError}</span>
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="creator-name"
            className="block font-display text-sm font-medium text-[var(--text-ivory)]"
          >
            Full Name / Creator Name <span className="text-[var(--accent-red)]">*</span>
          </label>
          <input
            id="creator-name"
            name="full_name"
            type="text"
            autoComplete="name"
            required
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              if (errors.fullName) setErrors((p) => ({ ...p, fullName: "" }));
            }}
            onBlur={() => handleBlur("fullName", fullName)}
            aria-invalid={Boolean(touched.fullName && errors.fullName)}
            aria-describedby="creator-name-err"
            className="mt-2 min-h-[48px] w-full rounded-[2px] border border-[var(--border-strong)] bg-[#080808] px-4 py-3 text-[var(--text-ivory)]"
            placeholder="Your name"
          />
          <p
            id="creator-name-err"
            className="mt-1.5 min-h-[1.25rem] text-xs text-[var(--status-error)]"
          >
            {touched.fullName ? errors.fullName : ""}
          </p>
        </div>

        <div>
          <label
            htmlFor="creator-email"
            className="block font-display text-sm font-medium text-[var(--text-ivory)]"
          >
            Email (Private) <span className="text-[var(--accent-red)]">*</span>
          </label>
          <input
            id="creator-email"
            name="email"
            type="email"
            autoComplete="email"
            spellCheck={false}
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((p) => ({ ...p, email: "" }));
            }}
            onBlur={() => handleBlur("email", email)}
            aria-invalid={Boolean(touched.email && errors.email)}
            aria-describedby="creator-email-err"
            className="mt-2 min-h-[48px] w-full rounded-[2px] border border-[var(--border-strong)] bg-[#080808] px-4 py-3 text-[var(--text-ivory)]"
            placeholder="creator@domain.com"
          />
          <p
            id="creator-email-err"
            className="mt-1.5 min-h-[1.25rem] text-xs text-[var(--status-error)]"
          >
            {touched.email ? errors.email : ""}
          </p>
        </div>

        <div>
          <label
            htmlFor="creator-phone"
            className="block font-display text-sm font-medium text-[var(--text-ivory)]"
          >
            Phone / WhatsApp (Private) <span className="text-xs text-[var(--text-subtle)]">(Optional)</span>
          </label>
          <input
            id="creator-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-2 min-h-[48px] w-full rounded-[2px] border border-[var(--border-strong)] bg-[#080808] px-4 py-3 text-[var(--text-ivory)]"
            placeholder="+91 ..."
          />
          <p className="mt-1.5 min-h-[1.25rem] text-xs text-[var(--text-subtle)]" />
        </div>

        <div>
          <label
            htmlFor="creator-location"
            className="block font-display text-sm font-medium text-[var(--text-ivory)]"
          >
            City &amp; Country <span className="text-[var(--accent-red)]">*</span>
          </label>
          <input
            id="creator-location"
            name="city_country"
            type="text"
            autoComplete="address-level2"
            required
            value={cityCountry}
            onChange={(e) => {
              setCityCountry(e.target.value);
              if (errors.cityCountry) setErrors((p) => ({ ...p, cityCountry: "" }));
            }}
            onBlur={() => handleBlur("cityCountry", cityCountry)}
            aria-invalid={Boolean(touched.cityCountry && errors.cityCountry)}
            aria-describedby="creator-location-err"
            className="mt-2 min-h-[48px] w-full rounded-[2px] border border-[var(--border-strong)] bg-[#080808] px-4 py-3 text-[var(--text-ivory)]"
            placeholder="e.g. Hyderabad, India"
          />
          <p
            id="creator-location-err"
            className="mt-1.5 min-h-[1.25rem] text-xs text-[var(--status-error)]"
          >
            {touched.cityCountry ? errors.cityCountry : ""}
          </p>
        </div>

        <div>
          <label
            htmlFor="creator-niche"
            className="block font-display text-sm font-medium text-[var(--text-ivory)]"
          >
            Primary Content Niche <span className="text-[var(--accent-red)]">*</span>
          </label>
          <select
            id="creator-niche"
            name="primary_niche"
            required
            value={primaryNiche}
            onChange={(e) => {
              setPrimaryNiche(e.target.value);
              if (errors.primaryNiche) setErrors((p) => ({ ...p, primaryNiche: "" }));
            }}
            onBlur={() => handleBlur("primaryNiche", primaryNiche)}
            aria-invalid={Boolean(touched.primaryNiche && errors.primaryNiche)}
            aria-describedby="creator-niche-err"
            className="mt-2 min-h-[48px] w-full rounded-[2px] border border-[var(--border-strong)] bg-[#080808] px-4 py-3 text-[var(--text-ivory)]"
          >
            <option value="">Select primary niche</option>
            {NICHE_OPTIONS.map((niche) => (
              <option key={niche} value={niche}>
                {niche}
              </option>
            ))}
          </select>
          <p
            id="creator-niche-err"
            className="mt-1.5 min-h-[1.25rem] text-xs text-[var(--status-error)]"
          >
            {touched.primaryNiche ? errors.primaryNiche : ""}
          </p>
        </div>

        <div>
          <label
            htmlFor="creator-rate"
            className="block font-display text-sm font-medium text-[var(--text-ivory)]"
          >
            Typical Rate Range (Private) <span className="text-xs text-[var(--text-subtle)]">(Optional)</span>
          </label>
          <input
            id="creator-rate"
            name="rate_card_range"
            type="text"
            value={rateCardRange}
            onChange={(e) => setRateCardRange(e.target.value)}
            className="mt-2 min-h-[48px] w-full rounded-[2px] border border-[var(--border-strong)] bg-[#080808] px-4 py-3 text-[var(--text-ivory)]"
            placeholder="e.g. ₹25k – ₹60k per reel / integration"
          />
          <p className="mt-1.5 min-h-[1.25rem] text-xs text-[var(--text-subtle)]" />
        </div>
      </div>

      {/* Multi-Platform Creator Handle Picker */}
      <fieldset className="rounded-[2px] border border-[var(--border-hairline)] bg-[#080808] p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <legend className="font-display text-sm font-medium text-[var(--text-ivory)]">
            Social Channels &amp; Handles <span className="text-[var(--accent-red)]">*</span>
          </legend>
          <button
            type="button"
            onClick={addPlatformRow}
            className="sk-chip inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[rgba(245,241,232,0.02)] px-4 py-1.5 font-sans text-xs font-medium text-[var(--text-ivory)] hover:border-[var(--accent-red)]"
          >
            <Plus className="h-3.5 w-3.5 text-[var(--accent-red)]" />
            <span>Add Platform</span>
          </button>
        </div>

        <div className="mt-4 space-y-3">
          {platforms.map((entry, idx) => (
            <div
              key={idx}
              className="grid items-end gap-3 sm:grid-cols-12"
            >
              <div className="sm:col-span-4">
                <label
                  htmlFor={`creator-platform-${idx}`}
                  className="block text-xs text-[var(--text-subtle)]"
                >
                  Platform
                </label>
                <select
                  id={`creator-platform-${idx}`}
                  value={entry.platform}
                  onChange={(e) =>
                    updatePlatformRow(idx, "platform", e.target.value)
                  }
                  className="mt-1 min-h-[44px] w-full rounded-[2px] border border-[var(--border-strong)] bg-[#111116] px-3 py-2 text-sm text-[var(--text-ivory)]"
                >
                  {PLATFORM_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-4">
                <label
                  htmlFor={`creator-handle-${idx}`}
                  className="block text-xs text-[var(--text-subtle)]"
                >
                  Handle / Profile URL
                </label>
                <input
                  id={`creator-handle-${idx}`}
                  type="text"
                  value={entry.handle}
                  onChange={(e) =>
                    updatePlatformRow(idx, "handle", e.target.value)
                  }
                  className="mt-1 min-h-[44px] w-full rounded-[2px] border border-[var(--border-strong)] bg-[#111116] px-3 py-2 text-sm text-[var(--text-ivory)]"
                  placeholder="@handle"
                />
              </div>

              <div className="sm:col-span-3">
                <label
                  htmlFor={`creator-followers-${idx}`}
                  className="block text-xs text-[var(--text-subtle)]"
                >
                  Followers / Reach
                </label>
                <input
                  id={`creator-followers-${idx}`}
                  type="text"
                  value={entry.followers}
                  onChange={(e) =>
                    updatePlatformRow(idx, "followers", e.target.value)
                  }
                  className="mt-1 min-h-[44px] w-full rounded-[2px] border border-[var(--border-strong)] bg-[#111116] px-3 py-2 text-sm text-[var(--text-ivory)]"
                  placeholder="e.g. 45K"
                />
              </div>

              <div className="sm:col-span-1">
                {platforms.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removePlatformRow(idx)}
                    aria-label={`Remove platform ${idx + 1}`}
                    className="sk-chip inline-flex h-11 w-full items-center justify-center rounded-full border border-[var(--border-hairline)] text-[var(--text-subtle)] hover:border-[var(--accent-red)] hover:text-[var(--accent-red)]"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-2 min-h-[1.25rem] text-xs text-[var(--status-error)]">
          {touched.platforms ? errors.platforms : ""}
        </p>
      </fieldset>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="creator-portfolio"
            className="block font-display text-sm font-medium text-[var(--text-ivory)]"
          >
            Media Kit / Portfolio Link{" "}
            <span className="text-xs text-[var(--text-subtle)]">(Optional)</span>
          </label>
          <input
            id="creator-portfolio"
            name="portfolio_url"
            type="url"
            spellCheck={false}
            value={portfolioUrl}
            onChange={(e) => setPortfolioUrl(e.target.value)}
            className="mt-2 min-h-[48px] w-full rounded-[2px] border border-[var(--border-strong)] bg-[#080808] px-4 py-3 text-[var(--text-ivory)]"
            placeholder="https://..."
          />
        </div>

        <div>
          <label
            htmlFor="creator-availability"
            className="block font-display text-sm font-medium text-[var(--text-ivory)]"
          >
            Current Availability
          </label>
          <select
            id="creator-availability"
            name="availability"
            value={availability}
            onChange={(e) => setAvailability(e.target.value)}
            className="mt-2 min-h-[48px] w-full rounded-[2px] border border-[var(--border-strong)] bg-[#080808] px-4 py-3 text-[var(--text-ivory)]"
          >
            <option value="Available for Briefs">Available for Briefs</option>
            <option value="Selective / Monthly Slots">Selective / Monthly Slots</option>
            <option value="Upcoming Quarter">Upcoming Quarter</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="creator-bio"
          className="block font-display text-sm font-medium text-[var(--text-ivory)]"
        >
          Short Creative Bio &amp; Audience Summary{" "}
          <span className="text-[var(--accent-red)]">*</span>
        </label>
        <textarea
          id="creator-bio"
          name="bio"
          rows={4}
          required
          value={bio}
          onChange={(e) => {
            setBio(e.target.value);
            if (errors.bio) setErrors((p) => ({ ...p, bio: "" }));
          }}
          onBlur={() => handleBlur("bio", bio)}
          aria-invalid={Boolean(touched.bio && errors.bio)}
          aria-describedby="creator-bio-err"
          className="mt-2 w-full rounded-[2px] border border-[var(--border-strong)] bg-[#080808] px-4 py-3 text-[var(--text-ivory)]"
          placeholder="What kind of stories do you create, and who is your core audience?"
        />
        <p
          id="creator-bio-err"
          className="mt-1.5 min-h-[1.25rem] text-xs text-[var(--status-error)]"
        >
          {touched.bio ? errors.bio : ""}
        </p>
      </div>

      {/* Separate Privacy Consents (Required Private Storage vs Optional Public Showcase) */}
      <div className="space-y-4 rounded-[2px] border border-[var(--border-hairline)] bg-[#080808] p-5">
        <div>
          <label
            htmlFor="creator-consent-storage"
            className="flex min-h-[44px] cursor-pointer items-start gap-3 text-sm leading-relaxed text-[var(--text-muted)]"
          >
            <input
              id="creator-consent-storage"
              name="consent_storage"
              type="checkbox"
              checked={consentStorage}
              onChange={(e) => {
                setConsentStorage(e.target.checked);
                if (errors.consentStorage)
                  setErrors((p) => ({ ...p, consentStorage: "" }));
              }}
              onBlur={() => handleBlur("consentStorage", consentStorage)}
              aria-invalid={Boolean(touched.consentStorage && errors.consentStorage)}
              aria-describedby="creator-consent-err"
              className="mt-1 h-5 w-5 shrink-0 accent-[var(--accent-red)]"
            />
            <span>
              <strong className="text-[var(--text-ivory)]">
                Required — Private Storage &amp; Campaign Contact Consent:
              </strong>{" "}
              I consent to Signal &amp; Ko. privately storing my profile and
              contacting me about relevant brand briefs. My phone, email, and
              rates will never be published publicly.
            </span>
          </label>
          <p
            id="creator-consent-err"
            className="mt-1.5 min-h-[1.25rem] text-xs text-[var(--status-error)]"
          >
            {touched.consentStorage ? errors.consentStorage : ""}
          </p>
        </div>

        <label
          htmlFor="creator-consent-public"
          className="flex min-h-[44px] cursor-pointer items-start gap-3 border-t border-[var(--border-hairline)] pt-4 text-sm leading-relaxed text-[var(--text-muted)]"
        >
          <input
            id="creator-consent-public"
            name="consent_public_profile"
            type="checkbox"
            checked={consentPublicProfile}
            onChange={(e) => setConsentPublicProfile(e.target.checked)}
            className="mt-1 h-5 w-5 shrink-0 accent-[var(--accent-red)]"
          />
          <span>
            <strong className="text-[var(--text-ivory)]">
              Optional — Public Showcase Permission (Off by Default):
            </strong>{" "}
            Once approved, Signal &amp; Ko. may showcase my creator name, niche,
            city, bio, and public handles on the Creators page (email, phone, and
            rates always remain hidden).
          </span>
        </label>
      </div>

      <div className={invalidShake ? "sk-shake" : ""}>
        <SubmitActionButton
          isSubmitting={isSubmitting}
          idleLabel="Join Our Creator Network"
          stages={[
            "Checking handles...",
            "Encrypting private profile...",
            "Registering creator ID...",
          ]}
        />
      </div>
        </form>
      )}
    </div>
  );
}
