import Link from "next/link";
import { CoralCtaBand } from "@/components/CoralCtaBand";
import { HomeHeroSpotlight } from "@/components/HomeHeroSpotlight";
import { INDUSTRIES_WE_WORK_ACROSS } from "@/lib/data";

export default function HomePage() {
  return (
    <div className="bg-[#080808] text-[#F4F0E8]">
      {/* 1. HERO SECTION */}
      <HomeHeroSpotlight>
        <div className="mx-auto grid max-w-[var(--container-max)] grid-cols-1 items-center gap-[clamp(32px,5vw,72px)] px-[var(--container-pad)] min-[960px]:grid-cols-12">
          {/* Left 7 cols */}
          <div className="min-[960px]:col-span-7">
            <h1
              id="hero-headline"
              className="sk-vt-hero-title hero-rv mb-6 max-w-[15ch] font-display text-[clamp(38px,5.4vw,76px)] font-semibold leading-[1.03] tracking-[-0.025em] text-[#F4F0E8]"
              style={{ "--d": "0.08s" } as React.CSSProperties}
            >
              We help brands blend into the market{" "}
              <span className="sk-italic-accent">and stand out.</span>
            </h1>

            <p
              className="hero-rv mb-8 max-w-[54ch] text-[clamp(16px,1.25vw,19px)] leading-[1.65] text-[var(--text-secondary)]"
              style={{ "--d": "0.16s" } as React.CSSProperties}
            >
              Signal &amp; Ko. is a brand and marketing company. We bring
              strategy, creativity, communication, and marketing together to
              build distinctive identities that earn real attention.
            </p>

            <div
              className="hero-rv flex flex-wrap gap-3"
              style={{ "--d": "0.24s" } as React.CSSProperties}
            >
              <Link href="/about" className="sk-btn sk-btn-red">
                About the company
              </Link>
              <Link href="/brands" className="sk-btn">
                Work with us
              </Link>
            </div>
          </div>

          {/* Right 5 cols: Concentric Signal Network Orbital Graphic */}
          <div className="flex justify-center min-[960px]:col-span-5 min-[960px]:justify-end">
            <div
              className="hero-rv-pr w-full max-w-[340px] min-[960px]:max-w-[440px]"
              style={{ "--d": "0.28s" } as React.CSSProperties}
            >
              <div data-hero-viz className="sk-hero-viz">
              <svg
                viewBox="0 0 420 420"
                role="img"
                aria-label="Brand, creator and audience connected by a signal"
                className="block h-auto w-full overflow-visible"
              >
                <defs>
                  <radialGradient id="signalGlow">
                    <stop offset="0" stopColor="#FF3B52" stopOpacity="0.34" />
                    <stop offset="0.55" stopColor="#FF785A" stopOpacity="0.08" />
                    <stop offset="1" stopColor="#FF3B52" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle cx="210" cy="210" r="204" fill="url(#signalGlow)" />
                <g fill="none" stroke="#F4F0E8" strokeOpacity="0.12">
                  <circle cx="210" cy="210" r="64" />
                  <circle cx="210" cy="210" r="118" />
                  <circle cx="210" cy="210" r="168" />
                </g>

                <g className="sk-hero-orbit">
                  <circle cx="210" cy="42" r="3.5" fill="#EF4053" />
                  <circle
                    cx="328"
                    cy="210"
                    r="2.5"
                    fill="#F4F0E8"
                    fillOpacity="0.6"
                  />
                </g>

                <circle
                  className="sk-hero-pulse"
                  cx="210"
                  cy="210"
                  r="186"
                  fill="none"
                  stroke="#EF4053"
                  strokeWidth="1.5"
                />
                <circle
                  className="sk-hero-pulse sk-hero-pulse-delay"
                  cx="210"
                  cy="210"
                  r="186"
                  fill="none"
                  stroke="#EF4053"
                  strokeWidth="1.2"
                />

                <g
                  stroke="#EF4053"
                  strokeOpacity="0.55"
                  strokeWidth="1.5"
                  strokeDasharray="4 6"
                >
                  <path d="M210 210V72M210 210L330 280M210 210L90 280" />
                </g>

                <circle cx="210" cy="210" r="11" fill="#EF4053" />
                <circle
                  cx="210"
                  cy="210"
                  r="26"
                  fill="none"
                  stroke="#EF4053"
                  strokeOpacity="0.45"
                />

                <g
                  fontFamily="var(--font-display), sans-serif"
                  fontSize="11"
                  fontWeight={600}
                  letterSpacing="0.08em"
                  textAnchor="middle"
                  fill="#F4F0E8"
                >
                  <g>
                    <rect
                      x="160"
                      y="50"
                      width="100"
                      height="34"
                      rx="17"
                      fill="#121216"
                      stroke="#F4F0E8"
                      strokeOpacity="0.24"
                    />
                    <text x="210" y="71">
                      BRAND
                    </text>
                  </g>
                  <g>
                    <rect
                      x="280"
                      y="262"
                      width="100"
                      height="34"
                      rx="17"
                      fill="#EF4053"
                    />
                    <text x="330" y="283" fill="#111117">
                      CREATOR
                    </text>
                  </g>
                  <g>
                    <rect
                      x="40"
                      y="262"
                      width="100"
                      height="34"
                      rx="17"
                      fill="#121216"
                      stroke="#F4F0E8"
                      strokeOpacity="0.24"
                    />
                    <text x="90" y="283">
                      AUDIENCE
                    </text>
                  </g>
                </g>
              </svg>
              </div>
            </div>
          </div>
        </div>
      </HomeHeroSpotlight>

      {/* 2. BENTO COMPANY OVERVIEW (Who we are · One connected model · Industries) */}
      <section className="py-[clamp(56px,8vw,108px)]">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
          <div className="grid grid-cols-1 gap-5 min-[901px]:grid-cols-12">
            {/* Who we are (7 cols) */}
            <article className="sk-spotlight-card flex flex-col justify-between rounded-2xl border border-[rgba(244,240,232,0.1)] p-7 sm:p-10 min-[901px]:col-span-7">
              <div>
                <h2 className="mb-3 font-display text-[clamp(28px,3.6vw,46px)] font-semibold leading-[1.06] tracking-[-0.02em] text-[#F4F0E8]">
                  Who we are
                </h2>
                <p className="mb-4 font-display text-[clamp(17px,1.4vw,21px)] font-medium leading-[1.4] text-[#F4F0E8]">
                  Ideas. Creativity. Culture. Growth.
                </p>
                <p className="m-0 max-w-[60ch] text-base leading-[1.7] text-[var(--text-secondary)]">
                  Signal &amp; Ko. partners with ambitious businesses, emerging
                  ventures, established enterprises, and next-generation brands
                  across industries. We connect strategy, creativity,
                  communication, and marketing so your brand speaks clearly and
                  reaches the right people.
                </p>
              </div>
              <div className="mt-6">
                <Link
                  href="/about"
                  className="inline-flex min-h-[44px] items-center font-display text-sm font-medium text-[#EF4053] no-underline transition-colors hover:text-[#ff6475]"
                >
                  Read our story
                </Link>
              </div>
            </article>

            {/* One connected model (5 cols) */}
            <article className="sk-spotlight-card flex flex-col justify-between rounded-2xl border border-[rgba(244,240,232,0.1)] p-7 sm:p-10 min-[901px]:col-span-5">
              <div>
                <h3 className="mb-3 font-display text-[clamp(20px,1.9vw,24px)] font-semibold leading-[1.2] text-[#F4F0E8]">
                  One connected model
                </h3>
                <p className="m-0 text-base leading-[1.7] text-[var(--text-secondary)]">
                  Instead of applying a fixed playbook, we assemble the right mix
                  of thinkers, creators, and specialists around your specific
                  goal and audience.
                </p>
              </div>
              <div className="mt-6">
                <Link
                  href="/why"
                  className="inline-flex min-h-[44px] items-center font-display text-sm font-medium text-[#EF4053] no-underline transition-colors hover:text-[#ff6475]"
                >
                  How we work
                </Link>
              </div>
            </article>

            {/* Industries we work across (12 cols) */}
            <article className="sk-spotlight-card rounded-2xl border border-[rgba(244,240,232,0.1)] p-7 sm:p-10 min-[901px]:col-span-12">
              <h3 className="mb-2 font-display text-[clamp(20px,1.9vw,24px)] font-semibold leading-[1.2] text-[#F4F0E8]">
                Industries we work across
              </h3>
              <p className="m-0 max-w-[64ch] text-base leading-[1.7] text-[var(--text-secondary)]">
                We partner with teams building products and services across
                technology, consumer, and service markets.
              </p>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {INDUSTRIES_WE_WORK_ACROSS.map((industry) => (
                  <Link
                    key={industry}
                    href={`/start-a-campaign?industry=${encodeURIComponent(industry)}`}
                    className="inline-flex min-h-10 items-center rounded-lg border border-[rgba(244,240,232,0.14)] bg-[#18181d] px-4 py-2 text-sm font-medium text-[#F4F0E8] no-underline transition-colors hover:border-[#EF4053] hover:text-[#EF4053]"
                  >
                    {industry}
                  </Link>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 3. DARK CLOSING CTA BAND */}
      <CoralCtaBand
        variant="dark"
        headline="Make your brand impossible to ignore."
        body="Tell us what you are building and where you want to grow next."
        ctaLabel="Start a campaign"
        ctaHref="/start-a-campaign"
        secondaryCtaLabel="Join as a creator"
        secondaryCtaHref="/join-as-creator"
      />
    </div>
  );
}
