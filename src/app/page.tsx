import Link from "next/link";
import { FounderJourneySection } from "@/components/FounderJourneySection";
import { AboutAndIndustriesSection } from "@/components/IndustriesSection";
import { MaskReveal } from "@/components/MaskReveal";

const DISCIPLINE_ITEMS = [
  "Influencer campaigns",
  "Brand positioning",
  "Creative direction",
  "Private creator network",
  "Audience-fit casting",
];

const CAPABILITIES = [
  {
    index: "01",
    title: "Influencer marketing",
    detail: "Campaign planning, creator identification and execution support.",
  },
  {
    index: "02",
    title: "Creator partnerships",
    detail: "Brands matched with creators who fit the goal and the audience.",
  },
  {
    index: "03",
    title: "Campaign strategy & execution",
    detail: "Objectives, briefs, timelines and honest reporting.",
  },
  {
    index: "04",
    title: "Content strategy",
    detail: "Messaging and platform-aware storytelling built for retention.",
  },
  {
    index: "05",
    title: "Brand collaborations",
    detail:
      "Creator-led collaborations that feel meaningful to the people watching.",
  },
];

const WORKFLOW_STEPS = [
  {
    num: "01",
    title: "Discover",
    desc: "Learn the brand, its audience and its goal.",
  },
  {
    num: "02",
    title: "Strategise",
    desc: "Shape the idea, platforms and brief.",
  },
  {
    num: "03",
    title: "Connect",
    desc: "Match and approach the right creators.",
  },
  {
    num: "04",
    title: "Execute",
    desc: "Coordinate content, timelines and delivery.",
  },
  {
    num: "05",
    title: "Measure",
    desc: "Review results and carry the learning forward.",
  },
];

export default function HomePage() {
  return (
    <div className="bg-[#080808] text-[#F4F0E8]">
      {/* 1. HERO SECTION — Editorial Masthead */}
      <section
        aria-labelledby="hero-headline"
        className="overflow-x-clip border-b border-[rgba(244,240,232,0.12)] bg-[#080808] pb-[clamp(56px,8vw,104px)] pt-[clamp(44px,6vw,84px)]"
      >
        <div className="mx-auto grid max-w-[var(--container-max)] grid-cols-1 items-center gap-[clamp(32px,5vw,64px)] px-[var(--container-pad)] min-[960px]:grid-cols-12">
          {/* Left 7 cols: Headline, Narrative, Dual CTAs */}
          <div className="min-[960px]:col-span-7">
            <p
              className="hero-rv mb-4 font-display text-xs font-medium text-[var(--text-muted)]"
              style={{ "--d": "0.04s" } as React.CSSProperties}
            >
              Creative marketing agency
            </p>

            <h1
              id="hero-headline"
              className="sk-vt-hero-title hero-rv mb-5 max-w-[16ch] font-display text-[clamp(40px,5.5vw,76px)] font-semibold leading-[1.02] tracking-[-0.025em] text-[#F4F0E8]"
              style={{ "--d": "0.1s" } as React.CSSProperties}
            >
              We know how to blend into the market.{" "}
              <span className="sk-italic-accent">And stand out.</span>
            </h1>

            <p
              className="hero-rv mb-6 max-w-[54ch] text-[clamp(16px,1.25vw,19px)] leading-[1.65] text-[var(--text-secondary)]"
              style={{ "--d": "0.16s" } as React.CSSProperties}
            >
              From bold ideas to breakthrough campaigns, we turn creative
              thinking into meaningful brand experiences that move people and
              markets.
            </p>

            <p
              className="hero-rv mb-7 font-display text-sm font-medium text-[#EF4053]"
              style={{ "--d": "0.22s" } as React.CSSProperties}
            >
              Make your brand impossible to ignore.
            </p>

            <div
              className="hero-rv flex flex-wrap gap-3"
              style={{ "--d": "0.28s" } as React.CSSProperties}
            >
              <Link
                href="/start-a-campaign"
                className="sk-btn sk-btn-red !min-h-[48px] !px-6"
              >
                Start a Campaign
              </Link>
              <Link
                href="/join-as-creator"
                className="sk-btn !min-h-[48px] !px-6"
              >
                Join Our Creator Network
              </Link>
            </div>
          </div>

          {/* Right 5 cols: Concentric Signal Network Orbital Graphic */}
          <div className="flex justify-center min-[960px]:col-span-5 min-[960px]:justify-end">
            <div
              className="hero-rv-pr w-full max-w-[320px] min-[960px]:max-w-[440px]"
              style={{ "--d": "0.32s" } as React.CSSProperties}
            >
              <svg
                viewBox="0 0 420 420"
                role="img"
                aria-label="Brand, creator and audience connected by a signal"
                className="block h-auto w-full overflow-visible"
              >
                <defs>
                  <radialGradient id="sk-hero-signal-glow">
                    <stop offset="0" stopColor="#EF4053" stopOpacity="0.35" />
                    <stop offset="1" stopColor="#EF4053" stopOpacity="0" />
                  </radialGradient>
                </defs>

                <circle cx="210" cy="210" r="205" fill="url(#sk-hero-signal-glow)" />

                <g fill="none" stroke="#F4F0E8" strokeOpacity="0.13">
                  <circle cx="210" cy="210" r="62" />
                  <circle cx="210" cy="210" r="112" />
                  <circle cx="210" cy="210" r="160" />
                </g>

                <circle
                  className="sk-hero-pulse"
                  cx="210"
                  cy="210"
                  r="190"
                  fill="none"
                  stroke="#EF4053"
                  strokeWidth="1.5"
                />
                <circle
                  className="sk-hero-pulse sk-hero-pulse-delay"
                  cx="210"
                  cy="210"
                  r="190"
                  fill="none"
                  stroke="#EF4053"
                  strokeWidth="1.5"
                />

                <g
                  stroke="#EF4053"
                  strokeOpacity="0.55"
                  strokeWidth="1.5"
                  strokeDasharray="4 6"
                >
                  <path d="M210 210V70M210 210L332 280M210 210L88 280" />
                </g>

                <circle cx="210" cy="210" r="11" fill="#EF4053" />
                <circle
                  cx="210"
                  cy="210"
                  r="24"
                  fill="none"
                  stroke="#EF4053"
                  strokeOpacity="0.5"
                />

                <g
                  fontFamily="var(--font-display), sans-serif"
                  fontSize="11"
                  fontWeight={600}
                  letterSpacing="0.1em"
                  textAnchor="middle"
                  fill="#F4F0E8"
                >
                  <g>
                    <rect
                      x="160"
                      y="48"
                      width="100"
                      height="36"
                      rx="18"
                      fill="#141414"
                      stroke="#F4F0E8"
                      strokeOpacity="0.25"
                    />
                    <text x="210" y="70">
                      BRAND
                    </text>
                  </g>
                  <g>
                    <rect
                      x="282"
                      y="262"
                      width="100"
                      height="36"
                      rx="18"
                      fill="#EF4053"
                    />
                    <text x="332" y="284">
                      CREATOR
                    </text>
                  </g>
                  <g>
                    <rect
                      x="38"
                      y="262"
                      width="100"
                      height="36"
                      rx="18"
                      fill="#141414"
                      stroke="#F4F0E8"
                      strokeOpacity="0.25"
                    />
                    <text x="88" y="284">
                      AUDIENCE
                    </text>
                  </g>
                </g>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* 2. KINETIC DISCIPLINE MARQUEE (Calm editorial pace, pauses on hover) */}
      <div className="sk-marquee border-b border-[rgba(244,240,232,0.12)] bg-[#080808] py-4">
        <div
          className="sk-marquee-track font-display text-[13px] font-medium text-[var(--text-secondary)]"
          style={{ "--marquee-dur": "30s" } as React.CSSProperties}
        >
          <div className="flex shrink-0 items-center">
            {[0, 1].map((rep) => (
              <div key={rep} className="flex shrink-0 items-center gap-10 pr-10">
                {DISCIPLINE_ITEMS.map((item) => (
                  <span key={`${rep}-${item}`} className="inline-flex items-center gap-10">
                    <span>{item}</span>
                    <span aria-hidden="true" className="text-[#EF4053]">/</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
          <div aria-hidden="true" className="sk-marquee-dup flex shrink-0 items-center">
            {[0, 1].map((rep) => (
              <div key={rep} className="flex shrink-0 items-center gap-10 pr-10">
                {DISCIPLINE_ITEMS.map((item) => (
                  <span key={`dup-${rep}-${item}`} className="inline-flex items-center gap-10">
                    <span>{item}</span>
                    <span className="text-[#EF4053]">/</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. 01 — ABOUT THE COMPANY + INDUSTRIES WE WORK ACROSS */}
      <AboutAndIndustriesSection />

      {/* 4. MY JOURNEY AS FOUNDER (Verbatim PDF Story) */}
      <FounderJourneySection />

      {/* 5 & 6. WARM IVORY (#F7F2E9) STATEMENT + EDITORIAL CAPABILITY LEDGER */}
      <section className="border-y border-[rgba(17,17,23,0.14)] bg-[#F7F2E9] py-[clamp(40px,5vw,64px)] text-[#111117]">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
          <div className="border-b border-[rgba(17,17,23,0.12)] pb-8">
            <MaskReveal>
              <h2 className="m-0 max-w-[18ch] font-display text-[clamp(34px,6vw,76px)] font-semibold leading-[1.03] tracking-[-0.025em] text-[#111117]">
                The right voice. The right audience.{" "}
                <span className="text-[#C41E2E]">The right impact.</span>
              </h2>
            </MaskReveal>
          </div>

          <div className="grid grid-cols-1 gap-[clamp(24px,4vw,56px)] pt-8 min-[861px]:grid-cols-12">
            <div className="min-[861px]:col-span-4">
              <p className="mb-3 font-display text-xs font-medium text-[#C41E2E]">
                Capabilities
              </p>
              <h2 className="mb-4 font-display text-[clamp(30px,4.2vw,52px)] font-semibold leading-[1.04] tracking-[-0.02em] text-[#111117]">
                What we do
              </h2>
              <p className="max-w-[34ch] text-sm leading-relaxed text-[#44444F]">
                Every engagement pairs strategic positioning with curated creator
                casting and hands-on execution.
              </p>
            </div>

            <div className="min-[861px]:col-span-8">
              <ul className="m-0 list-none divide-y divide-[rgba(17,17,23,0.14)] border-y border-[rgba(17,17,23,0.14)] p-0">
                {CAPABILITIES.map((cap) => (
                  <li
                    key={cap.index}
                    className="sk-ledger-row-light py-6 pl-4 pr-2"
                  >
                    <div className="grid gap-2 sm:grid-cols-12 sm:items-baseline sm:gap-6">
                      <span className="sk-ledger-index font-display text-xs font-medium text-[#C41E2E] tabular-nums sm:col-span-2">
                        {cap.index}
                      </span>
                      <h3 className="m-0 font-display text-[clamp(20px,2vw,24px)] font-medium text-[#111117] sm:col-span-5">
                        {cap.title}
                      </h3>
                      <p className="m-0 text-sm leading-relaxed text-[#44444F] sm:col-span-5">
                        {cap.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* COUNTER-SCROLLING KINETIC MARQUEE */}
      <div className="space-y-3 border-t border-[rgba(244,240,232,0.12)] bg-[#080808] py-5">
        <div className="sk-marquee">
          <div
            className="sk-marquee-track font-display text-[clamp(18px,2.2vw,26px)] font-medium tracking-[-0.015em]"
            style={{ "--marquee-dur": "34s" } as React.CSSProperties}
          >
            <div className="flex shrink-0 items-center">
              {[0, 1].map((rep) => (
                <div key={rep} className="flex shrink-0 items-center gap-8 pr-8">
                  <span className="text-[#F4F0E8]">Attention is easy</span>
                  <span aria-hidden="true" className="text-[#EF4053]">/</span>
                  <span className="text-[var(--text-secondary)]">Influence is earned</span>
                  <span aria-hidden="true" className="text-[#EF4053]">/</span>
                  <span className="text-[#F4F0E8]">Make your brand impossible to ignore</span>
                  <span aria-hidden="true" className="text-[#EF4053]">/</span>
                </div>
              ))}
            </div>
            <div
              aria-hidden="true"
              className="sk-marquee-dup flex shrink-0 items-center"
            >
              {[0, 1].map((rep) => (
                <div key={rep} className="flex shrink-0 items-center gap-8 pr-8">
                  <span className="text-[#F4F0E8]">Attention is easy</span>
                  <span className="text-[#EF4053]">/</span>
                  <span className="text-[var(--text-secondary)]">Influence is earned</span>
                  <span className="text-[#EF4053]">/</span>
                  <span className="text-[#F4F0E8]">Make your brand impossible to ignore</span>
                  <span className="text-[#EF4053]">/</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* <div className="sk-marquee">
          <div
            className="sk-marquee-track sk-marquee-track-reverse font-display text-xs font-medium text-[var(--text-muted)]"
            style={{ "--marquee-dur": "32s" } as React.CSSProperties}
          >
            <div className="flex shrink-0 items-center">
              {[0, 1, 2].map((rep) => (
                <div key={rep} className="flex shrink-0 items-center gap-8 pr-8">
                  <span>Strategy</span>
                  <span aria-hidden="true" className="text-[#EF4053]">/</span>
                  <span className="text-[#F4F0E8]">Creativity</span>
                  <span aria-hidden="true" className="text-[#EF4053]">/</span>
                  <span>Culture</span>
                  <span aria-hidden="true" className="text-[#EF4053]">/</span>
                  <span className="text-[#F4F0E8]">Growth</span>
                  <span aria-hidden="true" className="text-[#EF4053]">/</span>
                  <span>Creator partnerships</span>
                  <span aria-hidden="true" className="text-[#EF4053]">/</span>
                </div>
              ))}
            </div>
            <div
              aria-hidden="true"
              className="sk-marquee-dup flex shrink-0 items-center"
            >
              {[0, 1, 2].map((rep) => (
                <div key={rep} className="flex shrink-0 items-center gap-8 pr-8">
                  <span>Strategy</span>
                  <span className="text-[#EF4053]">/</span>
                  <span className="text-[#F4F0E8]">Creativity</span>
                  <span className="text-[#EF4053]">/</span>
                  <span>Culture</span>
                  <span className="text-[#EF4053]">/</span>
                  <span className="text-[#F4F0E8]">Growth</span>
                  <span className="text-[#EF4053]">/</span>
                  <span>Creator partnerships</span>
                  <span className="text-[#EF4053]">/</span>
                </div>
              ))}
            </div>
          </div>
        </div> */}
      </div>

      {/* 7. TWO-SIDED PATHWAY SPLIT */}
      <div className="sk-pathway-split grid grid-cols-1 overflow-x-clip border-y border-[rgba(244,240,232,0.12)] min-[801px]:grid-cols-2">
        <Link
          href="/brands"
          className="group block h-full border-b border-[rgba(244,240,232,0.12)] bg-[#101013] p-[clamp(32px,5vw,68px)] text-[#F4F0E8] no-underline transition-colors duration-150 hover:bg-[#151519] min-[801px]:border-b-0 min-[801px]:border-r"
        >
          <p className="mb-3 font-display text-xs font-medium text-[#EF4053]">
            For brands
          </p>
          <h3 className="mb-3 font-display text-[clamp(30px,4.2vw,54px)] font-semibold leading-[1.04] tracking-[-0.02em]">
            I&rsquo;m a brand
          </h3>
          <p className="mb-7 max-w-[40ch] text-[var(--text-secondary)]">
            Plan a campaign with creators your audience already trusts.
          </p>
          <span className="sk-btn">
            Start a campaign
          </span>
        </Link>

        <Link
          href="/creators"
          className="group block h-full bg-[#D92B3F] p-[clamp(32px,5vw,68px)] text-[#FFFFFF] no-underline transition-colors duration-150 hover:bg-[#e5374c]"
        >
          <p className="mb-3 font-display text-xs font-medium text-[rgba(255,255,255,0.85)]">
            For creators
          </p>
          <h3 className="mb-3 font-display text-[clamp(30px,4.2vw,54px)] font-semibold leading-[1.04] tracking-[-0.02em]">
            I&rsquo;m a creator
          </h3>
          <p className="mb-7 max-w-[40ch] text-[rgba(255,255,255,0.92)]">
            Join the network and be considered for relevant work.
          </p>
          <span className="sk-btn !border-white !text-white">
            Join the network
          </span>
        </Link>
      </div>

      {/* 8. CREATOR NETWORK + SELECTED WORK */}
      <section className="overflow-x-clip py-[clamp(64px,9vw,112px)]">
        <div className="mx-auto grid max-w-[var(--container-max)] grid-cols-1 gap-[clamp(28px,5vw,72px)] px-[var(--container-pad)] min-[801px]:grid-cols-2">
          <div className="border-t border-[rgba(244,240,232,0.18)] pt-8">
            <p className="mb-2 font-display text-xs font-medium text-[#EF4053]">
              Creator network
            </p>
            <h2 className="mb-4 font-display text-[clamp(26px,3.2vw,40px)] font-semibold leading-[1.08]">
              Private by default
            </h2>
            <p className="mb-6 max-w-[46ch] text-[var(--text-secondary)]">
              Profiles appear publicly only after admin approval and separate
              opt-in permission. Contact details and rates always stay private.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/join-as-creator" className="sk-btn sk-btn-red">
                Join the network
              </Link>
              <Link href="/creators" className="sk-btn">
                Explore the network
              </Link>
            </div>
          </div>

          <div className="border-t border-[rgba(244,240,232,0.18)] pt-8">
            <p className="mb-2 font-display text-xs font-medium text-[#EF4053]">
              Selected work
            </p>
            <h2 className="mb-4 font-display text-[clamp(26px,3.2vw,40px)] font-semibold leading-[1.08]">
              Real work, shown when ready
            </h2>
            <p className="mb-6 max-w-[46ch] text-[var(--text-secondary)]">
              We are a new agency and only publish genuine, approved campaigns.
              Until those go live, we share our exact execution standard and
              case-study format openly.
            </p>
            <Link href="/work" className="sk-btn">
              See how we work
            </Link>
          </div>
        </div>
      </section>

      {/* 9. HOW WE WORK — 5-COLUMN EDITORIAL TIMELINE */}
      <section className="border-t border-[rgba(244,240,232,0.12)] bg-[#0c0c0e] py-[clamp(64px,9vw,112px)]">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
          <p className="mb-3 font-display text-xs font-medium text-[#EF4053]">
            Process
          </p>
          <h2 className="mb-8 font-display text-[clamp(30px,4.4vw,56px)] font-semibold leading-[1.04] text-[#F4F0E8]">
            How we work
          </h2>
          {/* Scroll-filling progress spine across workflow steps */}
          <div className="sk-timeline-track mb-5 hidden min-[801px]:block" aria-hidden="true">
            <div className="sk-timeline-fill" />
          </div>
          <div className="sk-steps-grid sk-snap-track grid grid-cols-1 gap-8 pt-2 min-[801px]:grid-cols-5">
            {WORKFLOW_STEPS.map((step) => (
              <div key={step.num} className="sk-step-col sk-snap-card">
                <span className="sk-step-num mb-3 inline-block font-display text-xs font-medium text-[#EF4053] tabular-nums">
                  {step.num}
                </span>
                <h3 className="mb-2 font-display text-[clamp(20px,2vw,24px)] font-medium text-[#F4F0E8]">
                  {step.title}
                </h3>
                <p className="m-0 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. WHY SIGNAL & KO. */}
      <section className="border-t border-[rgba(244,240,232,0.12)] bg-[#080808] py-[clamp(64px,9vw,112px)] text-[#F4F0E8]">
        <div className="mx-auto grid max-w-[var(--container-max)] grid-cols-1 gap-[clamp(24px,5vw,80px)] px-[var(--container-pad)] min-[801px]:grid-cols-[1fr_1.3fr]">
          <h2 className="m-0 font-display text-[clamp(30px,4.4vw,56px)] font-semibold leading-[1.04]">
            Why Signal &amp; Ko.
          </h2>
          <ul className="m-0 list-none border-b border-[rgba(244,240,232,0.12)] p-0">
            {[
              {
                title: "Relevant creators",
                desc: "Audience fit comes before follower count.",
              },
              {
                title: "Thoughtful matching",
                desc: "People review every shortlist.",
              },
              {
                title: "Clear communication",
                desc: "You know what is happening and when.",
              },
              {
                title: "Campaign coordination",
                desc: "One team between brand and creator.",
              },
              {
                title: "Learning from results",
                desc: "Each campaign informs the next.",
              },
            ].map((item) => (
              <li
                key={item.title}
                className="sk-ledger-row border-t border-[rgba(244,240,232,0.12)] py-5 pl-4 pr-2"
              >
                <b className="sk-ledger-title block font-display text-[1.12em] font-medium text-[#F4F0E8]">
                  {item.title}
                </b>
                <span className="text-[var(--text-secondary)]">
                  {item.desc}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 11. CLOSING STATEMENT CTA BAND */}
      <section className="border-t border-[rgba(244,240,232,0.12)] bg-[#0d0d0f] py-[clamp(48px,6vw,76px)] text-[#F4F0E8]">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
          <MaskReveal>
            <h2 className="mb-7 max-w-[16ch] font-display text-[clamp(34px,6vw,76px)] font-semibold leading-[1.03] tracking-[-0.025em]">
              Let&rsquo;s make your brand impossible to ignore.
            </h2>
          </MaskReveal>
          <div className="flex flex-wrap gap-3">
            <Link href="/start-a-campaign" className="sk-btn sk-btn-red">
              Start a campaign
            </Link>
            <Link href="/join-as-creator" className="sk-btn">
              Join as a creator
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
