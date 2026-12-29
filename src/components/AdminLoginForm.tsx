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
    <div className="mx-auto max-w-[460px] rounded-xl border border-white/[0.08] bg-[#19191b] p-8">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 text-xs font-medium text-[#ef4053]">
          <Lock className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          <span>Agency workspace</span>
        </span>
        <span className="text-xs text-[#85858b]">
          {authMode === "supabase" ? "Supabase Auth" : "Local Dev Auth"}
        </span>
      </div>

      <h2 className="mt-4 font-display text-[clamp(24px,3vw,32px)] font-semibold leading-[1.12] tracking-[-0.02em] text-[#ededed]">
        Admin Sign In
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-[#a1a1a6]">
        Sign in with an authorized Signal &amp; Ko. administrator account to review
        brand inquiries, private creator profiles, and campaign shortlists.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        {error && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-lg border border-[#ef4053] bg-[#ef4053]/10 px-4 py-3 text-sm text-[#ededed]"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#ef4053]" strokeWidth={1.5} aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        <div>
          <label
            htmlFor="admin-email"
            className="block font-display text-sm font-medium text-[#ededed]"
          >
            Work email{" "}
            {authMode === "supabase" && <span className="text-[#ef4053]">*</span>}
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
            className="mt-2 h-11 w-full rounded-lg border border-white/[0.14] bg-[#141415] px-4 text-[#ededed]"
            placeholder="admin@signalandko.com"
          />
        </div>

        <div>
          <label
            htmlFor="admin-password"
            className="block font-display text-sm font-medium text-[#ededed]"
          >
            Password <span className="text-[#ef4053]">*</span>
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
              className="h-11 w-full rounded-lg border border-white/[0.14] bg-[#141415] pl-4 pr-12 text-[#ededed]"
              placeholder="Password"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              className="absolute right-1 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-[#85858b] transition-colors hover:text-[#ededed]"
            >
              <span className="sk-icon-morph" aria-hidden="true">
                <Eye className={`sk-icon-layer h-4 w-4 ${!showPassword ? "is-active" : ""}`} strokeWidth={1.5} />
                <EyeOff className={`sk-icon-layer h-4 w-4 ${showPassword ? "is-active" : ""}`} strokeWidth={1.5} />
              </span>
            </button>
          </div>
        </div>

        <div className={shake ? "sk-shake" : ""}>
          <SubmitActionButton
            isSubmitting={isSubmitting}
            idleLabel="Sign in"
            stages={[
              "Verifying credentials...",
              "Checking admin permission...",
              "Opening workspace...",
            ]}
            className="!w-full justify-center"
          />
        </div>
      </form>

      <div className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-4 text-xs text-[#85858b]">
        <Link href="/" className="text-[#a1a1a6] no-underline hover:text-[#ededed]">
          Back to Signal &amp; Ko.
        </Link>
        <span>Role-gated access</span>
      </div>
    </div>
  );
}
