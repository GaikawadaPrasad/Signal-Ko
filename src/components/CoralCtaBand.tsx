import Link from "next/link";

interface CoralCtaBandProps {
  eyebrow?: string;
  headline: string;
  body?: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  variant?: "coral" | "dark";
}

export function CoralCtaBand({
  eyebrow,
  headline,
  body,
  ctaLabel,
  ctaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
  variant = "coral",
}: CoralCtaBandProps) {
  const isCoral = variant === "coral";

  return (
    <section
      className={
        isCoral
          ? "bg-[#EF4053] py-[clamp(56px,8vw,108px)] text-[#111117]"
          : "border-t border-[rgba(244,240,232,0.12)] bg-[#0b0b0d] py-[clamp(56px,8vw,108px)] text-[#F4F0E8]"
      }
    >
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
        {eyebrow && (
          <p
            className={
              isCoral
                ? "mb-3 font-display text-xs font-medium text-[#111117]/80"
                : "mb-3 font-display text-xs font-medium text-[#EF4053]"
            }
          >
            {eyebrow}
          </p>
        )}
        <h2
          className={`max-w-[17ch] font-display text-[clamp(32px,4.8vw,64px)] font-semibold leading-[1.03] tracking-[-0.025em] ${
            isCoral ? "text-[#111117]" : "text-[#F4F0E8]"
          }`}
        >
          {headline}
        </h2>
        {body && (
          <p
            className={`mt-4 max-w-[52ch] text-base leading-relaxed ${
              isCoral ? "text-[#111117]/85" : "text-[var(--text-secondary)]"
            }`}
          >
            {body}
          </p>
        )}
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href={ctaHref}
            className={
              isCoral
                ? "sk-btn !border-[#060607] !bg-[#060607] !text-[#F4F0E8] hover:!border-[#060607] hover:!bg-[#18181D] hover:!shadow-[0_12px_28px_rgba(6,6,7,0.3)]"
                : "sk-btn sk-btn-red"
            }
          >
            <span>{ctaLabel}</span>
          </Link>
          {secondaryCtaLabel && secondaryCtaHref && (
            <Link
              href={secondaryCtaHref}
              className={
                isCoral
                  ? "sk-btn !border-[#060607] !bg-transparent !text-[#060607] hover:!bg-[#060607]/10 hover:!shadow-none"
                  : "sk-btn"
              }
            >
              <span>{secondaryCtaLabel}</span>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
