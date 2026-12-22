"use client";

import { AlertCircle, Eye, EyeOff, Lock } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { SubmitActionButton } from "@/components/SubmitActionButton";

export function AdminLoginForm({ authMode }: { authMode: "supabase" | "local-dev" }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [shake, setShake] = useState(false);

  const triggerShake = () => {
    setShake(true);
    window.setTimeout(() => setShake(false), 320);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    const trimmedEmail = email.trim();
    if (authMode === "supabase" && !trimmedEmail) {
      setError("Please enter your admin email address.");
      triggerShake();
      return;
    }
    if (!password) {
      setError("Please enter your password.");
      triggerShake();
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmedEmail, password }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Sign in failed. Check your credentials.");
        triggerShake();
        return;
      }

      router.replace("/admin");
      router.refresh();
    } catch {
      setError("Network error while signing in. Please try again.");
      triggerShake();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-[460px] rounded-[2px] border border-[rgba(244,240,232,0.14)] border-t-2 border-t-[#EF4053] bg-[#0e0e10] p-7 sm:p-10">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#EF4053]">
          <Lock className="h-4 w-4" aria-hidden="true" />
          <span>Protected Agency Workspace</span>
        </span>
        <span className="font-display text-[11px] uppercase tracking-[0.1em] text-[var(--text-muted)]">
          {authMode === "supabase" ? "Supabase Auth" : "Dev Auth"}
        </span>
      </div>

      <h2 className="mt-4 font-display text-[clamp(24px,3vw,32px)] font-semibold leading-[1.1] tracking-[-0.02em] text-[#F4F0E8]">
        Agency Admin Sign In
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
        Sign in with an authorized Signal &amp; Ko. administrator account to review
        brand inquiries, private creator profiles, and campaign shortlists.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
        {error && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-[2px] border border-[#EF4053] bg-[rgba(239,64,83,0.12)] px-4 py-3 text-sm text-[#F4F0E8]"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#EF4053]" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        <div>
          <label
            htmlFor="admin-email"
            className="block font-display text-sm font-medium text-[#F4F0E8]"
          >
            Work Email{" "}
            {authMode === "supabase" && <span className="text-[#EF4053]">*</span>}
          </label>
          <input
            id="admin-email"
            name="email"
            type="email"
            autoComplete="email"
            spellCheck={false}
            required={authMode === "supabase"}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError("");
            }}
            className="mt-2 min-h-[48px] w-full rounded-[2px] border border-[rgba(244,240,232,0.22)] bg-[#080808] px-4 py-3 text-[#F4F0E8]"
            placeholder="admin@signalandko.com"
          />
        </div>

        <div>
          <label
            htmlFor="admin-password"
            className="block font-display text-sm font-medium text-[#F4F0E8]"
          >
            Password <span className="text-[#EF4053]">*</span>
          </label>
          <div className="relative mt-2">
            <input
              id="admin-password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (error) setError("");
              }}
              className="min-h-[48px] w-full rounded-[2px] border border-[rgba(244,240,232,0.22)] bg-[#080808] py-3 pl-4 pr-12 text-[#F4F0E8]"
              placeholder="Enter password"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              className="absolute right-1 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-[2px] text-[var(--text-muted)] transition-colors hover:text-[#F4F0E8]"
            >
              <span className="sk-icon-morph" aria-hidden="true">
                <Eye className={`sk-icon-layer h-4 w-4 ${!showPassword ? "is-active" : ""}`} />
                <EyeOff className={`sk-icon-layer h-4 w-4 ${showPassword ? "is-active" : ""}`} />
              </span>
            </button>
          </div>
        </div>

        <div className={shake ? "sk-shake" : ""}>
          <SubmitActionButton
            isSubmitting={isSubmitting}
            idleLabel="Sign In to Agency CRM"
            stages={[
              "Verifying credentials...",
              "Checking admin permission...",
              "Opening workspace...",
            ]}
            className="!w-full justify-center"
          />
        </div>
      </form>

      <div className="mt-7 flex items-center justify-between border-t border-[rgba(244,240,232,0.12)] pt-5 text-xs text-[var(--text-muted)]">
        <Link href="/" className="text-[var(--text-secondary)] no-underline hover:text-[#EF4053]">
          ← Back to Signal &amp; Ko.
        </Link>
        <span>Role-gated access</span>
      </div>
    </div>
  );
}
