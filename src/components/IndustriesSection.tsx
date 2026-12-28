import Link from "next/link";
import { INDUSTRIES_WE_WORK_ACROSS } from "@/lib/data";

const CORE_PILLARS = [
  {
    label: "Strategy",
    desc: "Audience fit and market positioning before outreach.",
  },
  {
    label: "Creativity",
    desc: "Ideas shaped for retention and real culture.",
  },
  {
    label: "Communication",
    desc: "Clear alignment between brands and creators.",
  },
  {
    label: "Impact",
    desc: "Measurable outcomes that guide the next move.",
  },
];

export function AboutAndIndustriesSection() {
  return (
    <section
      id="about-company"
      aria-labelledby="about-heading"
      className="border-b border-[rgba(244,240,232,0.12)] bg-[#0b0b0d] py-[clamp(56px,8vw,108px)]"
    >
      <div className="mx-auto grid max-w-[var(--container-max)] grid-cols-1 items-start gap-[clamp(32px,5vw,84px)] px-[var(--container-pad)] min-[861px]:grid-cols-[1.05fr_1fr]">
        {/* Left: Sticky Editorial Overview */}
        <div className="min-[861px]:sticky min-[861px]:top-24">
          <p className="mb-3 font-display text-xs font-medium text-[#EF4053]">
            About the company
          </p>
          <h2
            id="about-heading"
            className="mb-4 font-display text-[clamp(32px,4.4vw,56px)] font-semibold leading-[1.04] tracking-[-0.02em] text-[#F4F0E8]"
          >
            About Signal &amp; Ko.
          </h2>
          <h3 className="mb-4 font-display text-[clamp(17px,1.8vw,22px)] font-medium leading-[1.25] text-[#F4F0E8]">
            Ideas. Creativity. Culture. Growth.
          </h3>
          <p className="max-w-[56ch] text-[var(--text-secondary)]">
            Signal &amp; Ko. partners with ambitious businesses, emerging
            ventures, established enterprises and next-generation brands across
            industries. We bring together strategy, creativity, communication
            and marketing to help brands build distinctive identities, connect
            with audiences and create meaningful market impact.
          </p>

          {/* 2x2 Discipline Matrix */}
          <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-5 border-t border-[rgba(244,240,232,0.12)] pt-6 sm:grid-cols-2">
            {CORE_PILLARS.map((pillar) => (
              <div key={pillar.label}>
                <p className="m-0 font-display text-sm font-medium text-[#F4F0E8]">
                  {pillar.label}
                </p>
                <p className="mt-1 mb-0 text-xs leading-relaxed text-[var(--text-muted)]">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(244,240,232,0.12)] pt-6">
            <p className="m-0 font-display text-sm font-medium text-[#EF4053]">
              Make your brand impossible to ignore.
            </p>
            <Link href="/services" className="sk-btn !min-h-[40px] !px-4 !text-[13px]">
              Explore services
            </Link>
          </div>
        </div>

        {/* Right: Industries we work across */}
        <div
          id="industries"
          className="overflow-x-clip border-t border-[rgba(244,240,232,0.16)] bg-[#101013] p-6 sm:p-8"
        >
          <div className="mb-4 flex items-center justify-between gap-4">
            <p className="m-0 font-display text-xs font-medium text-[#EF4053]">
              Industries we work across
            </p>
            <span className="font-display text-xs text-[var(--text-muted)] tabular-nums">
              15 sectors
            </span>
          </div>
          <ul className="m-0 list-none border-t border-[rgba(244,240,232,0.14)] p-0">
            {INDUSTRIES_WE_WORK_ACROSS.map((industry, index) => {
              const num = String(index + 1).padStart(2, "0");
              return (
                <li
                  key={industry}
                  className="ind-item flex items-center justify-between gap-4 border-b border-[rgba(244,240,232,0.1)] py-3 font-display text-[clamp(16px,1.5vw,18px)] font-medium text-[#F4F0E8]"
                >
                  <span className="ind-tx block">
                    <span className="ind-tx-inner font-medium">{industry}</span>
                  </span>
                  <span className="font-display text-xs text-[var(--text-muted)] tabular-nums">
                    {num}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
