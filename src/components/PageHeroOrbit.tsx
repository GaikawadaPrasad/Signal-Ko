import type { ReactNode } from "react";

interface PageHeroOrbitProps {
  eyebrow: string;
  headline: ReactNode;
  description: string;
  actions: ReactNode;
  orbitShape?: "circle" | "squircle";
}

/**
 * Split hero with editorial copy left and 3D tilted perspective ring/squircle orbit right (/brands & /creators).
 */
export function PageHeroOrbit({
  eyebrow,
  headline,
  description,
  actions,
  orbitShape = "circle",
}: PageHeroOrbitProps) {
  return (
    <section className="relative overflow-hidden border-b border-[rgba(245,241,232,0.10)] bg-[#060607] pb-[clamp(64px,9vw,120px)] pt-[clamp(56px,8vw,112px)]">
      <div className="relative z-[1] mx-auto grid max-w-[var(--container-max)] grid-cols-1 items-center gap-[clamp(32px,5vw,76px)] px-[var(--container-pad)] min-[921px]:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
        <div>
          <p className="mb-3.5 font-display text-[13.5px] font-medium text-[#EF4053]">
            {eyebrow}
          </p>
          <h1 className="sk-vt-hero-title max-w-[15ch] font-display text-[clamp(38px,5.6vw,78px)] font-bold leading-[1.03] tracking-[-0.028em] text-[#F5F1E8]">
            {headline}
          </h1>
          <p className="mt-5 max-w-[54ch] text-[clamp(16px,1.25vw,20px)] leading-[1.6] text-[#ACA8A0]">
            {description}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3.5">{actions}</div>
        </div>

        <div aria-hidden="true" className="hero-rv-pr flex justify-center py-4 min-[921px]:py-0">
          <div className={`sk-orb ${orbitShape === "squircle" ? "sk-orb-sq" : ""}`}>
            {[0, 1, 2, 3, 4].map((k) => (
              <i key={k} style={{ "--k": k } as React.CSSProperties} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
