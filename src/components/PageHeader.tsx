interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: PageHeaderProps) {
  return (
    <section className="border-b border-[rgba(244,240,232,0.14)] bg-[#080808] pb-[clamp(28px,4vw,56px)] pt-[clamp(56px,8vw,110px)]">
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
        {eyebrow && (
          <p className="mb-[18px] font-display text-[12px] font-medium text-[#EF4053]">
            {eyebrow}
          </p>
        )}
        <h1 className="sk-vt-hero-title max-w-[18ch] font-display text-[clamp(38px,6.4vw,84px)] font-bold leading-[1.02] tracking-[-0.03em] text-[#F4F0E8]">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-[62ch] text-[clamp(16px,1.4vw,19px)] leading-[1.6] text-[var(--text-secondary)]">
            {description}
          </p>
        )}
        {children && <div className="mt-7">{children}</div>}
      </div>
    </section>
  );
}
