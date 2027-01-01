import type { ReactNode } from "react";

interface PageHeroOrbitProps {
  eyebrow: string;
  headline: ReactNode;
  description: string;
  actions: ReactNode;
  orbitShape?: "circle" | "squircle";
  waveId: string;
}

/**
 * Split hero with editorial copy left, 3D tilted perspective ring/squircle orbit right,
 * and subtle flowing signal wave along the bottom border (/brands & /creators).
 */
export function PageHeroOrbit({
  eyebrow,
  headline,
  description,
  actions,
  orbitShape = "circle",
  waveId,
}: PageHeroOrbitProps) {
  return (
    <section className="relative overflow-hidden border-b border-[rgba(245,241,232,0.10)] bg-[#060607] pb-[clamp(64px,9vw,120px)] pt-[clamp(56px,8vw,112px)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[20%] right-[-10%] h-[520px] w-[680px] blur-[22px]"
        style={{
          background:
            "radial-gradient(circle, rgba(255, 59, 82, 0.14) 0%, rgba(255, 120, 90, 0.04) 45%, transparent 72%)",
        }}
      />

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

      <svg
        viewBox="0 0 1200 100"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[clamp(48px,6.5vw,88px)] w-full opacity-45"
      >
        <defs>
          <linearGradient id={waveId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#FF3B52" />
            <stop offset="1" stopColor="#FF785A" />
          </linearGradient>
        </defs>
        <path
          className="sk-wave-path"
          stroke={`url(#${waveId})`}
          d="M0 55 Q60 10 120 55 T240 55 T360 55 T480 55 T600 55 T720 55 T840 55 T960 55 T1080 55 T1200 55"
        />
      </svg>
    </section>
  );
}
