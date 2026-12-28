import Link from "next/link";

interface CoralCtaBandProps {
  eyebrow: string;
  headline: string;
  body?: string;
  ctaLabel: string;
  ctaHref: string;
  variant?: "coral" | "dark";
}

export function CoralCtaBand({
  eyebrow,
  headline,
  body,
  ctaLabel,
  ctaHref,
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
        <p
          className={
            isCoral
              ? "mb-3 font-display text-xs font-medium text-[#111117]/80"
              : "mb-3 font-display text-xs font-medium text-[#EF4053]"
          }
        >
          {eyebrow}
        </p>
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
        <div className="mt-8">
          <Link
            href={ctaHref}
            className={
              isCoral
                ? "sk-btn !border-[#111117] !bg-[#111117] !text-[#F4F0E8] hover:!bg-[#1c1c24]"
                : "sk-btn sk-btn-red"
            }
          >
            <span>{ctaLabel}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
