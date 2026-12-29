interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  italicAccent?: string;
  description?: string;
  children?: React.ReactNode;
}

export function PageHeader({
  eyebrow,
  title,
  italicAccent,
  description,
  children,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-[rgba(244,240,232,0.14)] bg-[#080808] pb-[clamp(48px,6vw,80px)] pt-[clamp(72px,9vw,132px)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[20%] right-[-10%] h-[520px] w-[680px] blur-[20px]"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 59, 82, 0.14) 0%, rgba(255, 120, 90, 0.04) 45%, transparent 72%)",
        }}
      />
      <div className="relative z-[1] mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
        {eyebrow && (
          <p className="mb-3.5 font-display text-[13.5px] font-medium text-[#EF4053]">
            {eyebrow}
          </p>
        )}
        <h1 className="sk-vt-hero-title max-w-[16ch] font-display text-[clamp(38px,5.8vw,84px)] font-bold leading-[1.04] tracking-[-0.028em] text-[#F4F0E8]">
          {title}
          {italicAccent && (
            <span className="sk-italic-accent block">{italicAccent}</span>
          )}
        </h1>
        {description && (
          <p className="mt-5 max-w-[58ch] text-[clamp(16px,1.25vw,20px)] leading-[1.6] text-[var(--text-secondary)]">
            {description}
          </p>
        )}
        {children && <div className="mt-8 flex flex-wrap items-center gap-3.5">{children}</div>}
      </div>
    </section>
  );
}
