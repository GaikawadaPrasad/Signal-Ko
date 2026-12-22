import Link from "next/link";
import { FounderJourneySection } from "@/components/FounderJourneySection";
import { HorizontalScrollBand } from "@/components/HorizontalScrollBand";
import { AboutAndIndustriesSection } from "@/components/IndustriesSection";
import { MaskReveal } from "@/components/MaskReveal";
import { ScrollReveal } from "@/components/ScrollReveal";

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
        className="border-b border-[rgba(244,240,232,0.12)] bg-[#080808] pb-[clamp(56px,8vw,104px)] pt-[clamp(44px,6vw,84px)]"
      >
        <div className="mx-auto grid max-w-[var(--container-max)] grid-cols-1 items-center gap-[clamp(32px,5vw,64px)] px-[var(--container-pad)] min-[960px]:grid-cols-12">
          {/* Left 7 cols: Headline, Narrative, Dual CTAs */}
          <div className="min-[960px]:col-span-7">
            <p
              className="hero-rv mb-[18px] font-display text-[13px] font-medium text-[var(--text-muted)]"
              style={{ "--d": "0.04s" } as React.CSSProperties}
            >
              Creative marketing agency
            </p>

            <h1
              id="hero-headline"
              className="sk-vt-hero-title hero-rv mb-[0.42em] max-w-[16ch] font-display text-[clamp(40px,5.5vw,78px)] font-bold leading-[1.01] tracking-[-0.03em] text-[#F4F0E8]"
              style={{ "--d": "0.1s" } as React.CSSProperties}
            >
              We know how to blend into the market.{" "}
              <span className="sk-gradient-text">And stand out.</span>
            </h1>

            <p
              className="hero-rv mb-[22px] max-w-[54ch] text-[clamp(16px,1.25vw,19px)] leading-[1.65] text-[var(--text-secondary)]"
              style={{ "--d": "0.16s" } as React.CSSProperties}
            >
              From bold ideas to breakthrough campaigns, we turn creative
              thinking into meaningful brand experiences that move people and
              markets.
            </p>

            <p
              className="hero-rv mb-[28px] font-display text-[clamp(12px,1.05vw,14px)] font-semibold uppercase tracking-[0.08em] text-[#EF4053]"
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
                className="sk-btn sk-btn-red !min-h-[50px] !px-[26px]"
              >
                Start a Campaign
                <span className="sk-ix" aria-hidden="true">
                  ↗
                </span>
              </Link>
              <Link
                href="/join-as-creator"
                className="sk-btn !min-h-[50px] !px-[26px]"
              >
                Join Our Creator Network
              </Link>
            </div>
          </div>

          {/* Right 5 cols: Editorial Practice Column with subtle scroll parallax */}
          <div className="sk-hero-parallax min-[960px]:col-span-5">
            <div
              className="hero-rv-pr border-t-2 border-[#EF4053] bg-[#0e0e10] p-7 sm:p-9"
              style={{ "--d": "0.32s" } as React.CSSProperties}
            >
              <div className="flex items-center justify-between pb-6">
                <span className="inline-flex items-center gap-2.5 font-display text-[12px] font-medium text-[#EF4053]">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="sk-signal-ping absolute inline-flex h-full w-full rounded-full bg-[#EF4053]" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#EF4053]" />
                  </span>
                  <span>The Art of Influence</span>
                </span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 64 64"
                  className="h-9 w-9 shrink-0"
                >
                  <path d="M16 56 L42 8 L50 8 L24 56 Z" fill="#EF4053" />
                  <path
                    d="M32 56 L50 24 L56 24 L38 56 Z"
                    fill="#F4F0E8"
                    className="sk-slash-breathe"
                  />
                </svg>
              </div>

              <p className="m-0 max-w-[20ch] font-display text-[clamp(24px,2.4vw,32px)] font-medium leading-[1.18] tracking-[-0.02em] text-[#F4F0E8]">
                Strategy, culture, and creator partnerships built on real fit.
              </p>

              <ul className="m-0 mt-7 list-none space-y-1.5 p-0 pt-4 text-sm">
                <li>
                  <Link href="/brands" className="sk-practice-link">
                    <span className="text-[var(--text-muted)]">For Brands</span>
                    <span className="font-display font-medium text-[#F4F0E8]">
                      Campaign Strategy &amp; Casting
                      <span aria-hidden="true" className="sk-practice-arrow">
                        →
                      </span>
                    </span>
                  </Link>
                </li>
                <li>
                  <Link href="/creators" className="sk-practice-link">
                    <span className="text-[var(--text-muted)]">For Creators</span>
                    <span className="font-display font-medium text-[#F4F0E8]">
                      Private-by-Default Roster
                      <span aria-hidden="true" className="sk-practice-arrow">
                        →
                      </span>
                    </span>
                  </Link>
                </li>
                <li className="mx-[-10px] flex min-h-[44px] items-center justify-between gap-4 px-[10px]">
                  <span className="text-[var(--text-muted)]">Proof Standard</span>
                  <span className="font-display font-medium text-[#F4F0E8]">
                    Verified Work Only
                  </span>
                </li>
              </ul>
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
                    <span aria-hidden="true" className="text-[#EF4053]">·</span>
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
                    <span className="text-[#EF4053]">·</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. 01 — ABOUT THE COMPANY + INDUSTRIES WE WORK ACROSS */}
      <AboutAndIndustriesSection />

      {/* HORIZONTAL SCROLL SCRUBBED EDITORIAL STRIP */}
      <HorizontalScrollBand
        topItems={[
          "The Art of Influence",
          "Real Fit Over Hype",
          "Private By Default",
        ]}
        bottomItems={[
          "Ideas",
          "Creativity",
          "Culture",
          "Growth",
          "Creator Partnerships",
        ]}
      />

      {/* 4. MY JOURNEY AS FOUNDER (Verbatim PDF Story) */}
      <FounderJourneySection />

      {/* 5 & 6. WARM IVORY (#F7F2E9) STATEMENT + EDITORIAL CAPABILITY LEDGER */}
      <section className="border-y border-[rgba(17,17,23,0.14)] bg-[#F7F2E9] py-[clamp(40px,5vw,64px)] text-[#111117]">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
          <div className="border-b border-[rgba(17,17,23,0.12)] pb-[clamp(24px,3vw,38px)]">
            <MaskReveal>
              <h2 className="m-0 max-w-[18ch] font-display text-[clamp(34px,6.2vw,80px)] font-bold leading-[1.02] tracking-[-0.03em] text-[#111117]">
                The right voice. The right audience.{" "}
                <span className="text-[#C41E2E]">The right impact.</span>
              </h2>
            </MaskReveal>
          </div>

          <div className="grid grid-cols-1 gap-[clamp(24px,4vw,56px)] pt-[clamp(24px,3vw,38px)] min-[861px]:grid-cols-12">
            <div className="min-[861px]:col-span-4">
              <ScrollReveal>
                <p className="mb-3 font-display text-[13px] font-semibold text-[#C41E2E]">
                  Capabilities
                </p>
                <h2 className="mb-4 font-display text-[clamp(30px,4.2vw,52px)] font-semibold leading-[1.04] tracking-[-0.025em] text-[#111117]">
                  What we do
                </h2>
                <p className="max-w-[34ch] text-sm leading-relaxed text-[#44444F]">
                  Every engagement pairs strategic positioning with curated creator
                  casting and hands-on execution.
                </p>
              </ScrollReveal>
            </div>

            <div className="min-[861px]:col-span-8">
              <ul className="m-0 list-none divide-y divide-[rgba(17,17,23,0.14)] border-y border-[rgba(17,17,23,0.14)] p-0">
                {CAPABILITIES.map((cap, idx) => (
                  <li
                    key={cap.index}
                    className="sk-ledger-row-light py-6 pl-4 pr-2"
                  >
                    <ScrollReveal
                      variant="left"
                      delayMs={idx * 55}
                      className="grid gap-2 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                    >
                      <span className="sk-ledger-index font-display text-xs font-semibold text-[#C41E2E] tabular-nums sm:col-span-2">
                        {cap.index}
                      </span>
                      <h3 className="m-0 font-display text-[clamp(20px,2vw,24px)] font-medium text-[#111117] sm:col-span-5">
                        {cap.title}
                      </h3>
                      <p className="m-0 text-sm leading-relaxed text-[#44444F] sm:col-span-5">
                        {cap.detail}
                      </p>
                    </ScrollReveal>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* COUNTER-SCROLLING KINETIC MARQUEE (Dark Return Before Pathway Split) */}
      <div className="space-y-3 border-t border-[rgba(244,240,232,0.12)] bg-[#080808] py-5">
        <div className="sk-marquee">
          <div
            className="sk-marquee-track font-display text-[clamp(18px,2.2vw,26px)] font-semibold uppercase tracking-[-0.02em]"
            style={{ "--marquee-dur": "34s" } as React.CSSProperties}
          >
            <div className="flex shrink-0 items-center">
              {[0, 1].map((rep) => (
                <div key={rep} className="flex shrink-0 items-center gap-8 pr-8">
                  <span className="text-[#F4F0E8]">Attention is easy</span>
                  <span aria-hidden="true" className="text-[#EF4053]">/</span>
                  <span className="sk-text-outline">Influence is earned</span>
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
                  <span className="sk-text-outline">Influence is earned</span>
                  <span className="text-[#EF4053]">/</span>
                  <span className="text-[#F4F0E8]">Make your brand impossible to ignore</span>
                  <span className="text-[#EF4053]">/</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="sk-marquee">
          <div
            className="sk-marquee-track sk-marquee-track-reverse font-display text-[12px] font-medium uppercase tracking-[0.16em] text-[var(--text-muted)]"
            style={{ "--marquee-dur": "32s" } as React.CSSProperties}
          >
            <div className="flex shrink-0 items-center">
              {[0, 1, 2].map((rep) => (
                <div key={rep} className="flex shrink-0 items-center gap-8 pr-8">
                  <span>Strategy</span>
                  <span aria-hidden="true" className="text-[#EF4053]">·</span>
                  <span className="text-[#F4F0E8]">Creativity</span>
                  <span aria-hidden="true" className="text-[#EF4053]">·</span>
                  <span>Culture</span>
                  <span aria-hidden="true" className="text-[#EF4053]">·</span>
                  <span className="text-[#F4F0E8]">Growth</span>
                  <span aria-hidden="true" className="text-[#EF4053]">·</span>
                  <span>Creator partnerships</span>
                  <span aria-hidden="true" className="text-[#EF4053]">·</span>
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
                  <span className="text-[#EF4053]">·</span>
                  <span className="text-[#F4F0E8]">Creativity</span>
                  <span className="text-[#EF4053]">·</span>
                  <span>Culture</span>
                  <span className="text-[#EF4053]">·</span>
                  <span className="text-[#F4F0E8]">Growth</span>
                  <span className="text-[#EF4053]">·</span>
                  <span>Creator partnerships</span>
                  <span className="text-[#EF4053]">·</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 7. TWO-SIDED PATHWAY SPLIT */}
      <div className="sk-pathway-split grid grid-cols-1 overflow-x-clip border-y border-[rgba(244,240,232,0.12)] min-[801px]:grid-cols-2">
        <ScrollReveal variant="left">
          <Link
            href="/brands"
            className="group block h-full border-b border-[rgba(244,240,232,0.12)] bg-[#101013] p-[clamp(32px,5vw,68px)] text-[#F4F0E8] no-underline transition-colors duration-150 hover:bg-[#151519] min-[801px]:border-b-0 min-[801px]:border-r"
          >
            <p className="mb-3 font-display text-xs font-medium text-[#EF4053]">
              For brands
            </p>
            <h3 className="mb-3 font-display text-[clamp(30px,4.2vw,54px)] font-semibold leading-[1.03] tracking-[-0.025em]">
              I&rsquo;m a brand
            </h3>
            <p className="mb-7 max-w-[40ch] text-[var(--text-secondary)]">
              Plan a campaign with creators your audience already trusts.
            </p>
            <span className="sk-btn">
              Start a campaign
              <span className="sk-ix" aria-hidden="true">
                ↗
              </span>
            </span>
          </Link>
        </ScrollReveal>

        <ScrollReveal variant="right" delayMs={80}>
          <Link
            href="/creators"
            className="group block h-full bg-[#D92B3F] p-[clamp(32px,5vw,68px)] text-[#FFFFFF] no-underline transition-colors duration-150 hover:bg-[#e5374c]"
          >
            <p className="mb-3 font-display text-xs font-medium text-[rgba(255,255,255,0.85)]">
              For creators
            </p>
            <h3 className="mb-3 font-display text-[clamp(30px,4.2vw,54px)] font-semibold leading-[1.03] tracking-[-0.025em]">
              I&rsquo;m a creator
            </h3>
            <p className="mb-7 max-w-[40ch] text-[rgba(255,255,255,0.92)]">
              Join the network and be considered for relevant work.
            </p>
            <span className="sk-btn !border-white !text-white">
              Join the network
            </span>
          </Link>
        </ScrollReveal>
      </div>

      {/* 8. CREATOR NETWORK + SELECTED WORK */}
      <section className="overflow-x-clip py-[clamp(64px,9vw,112px)]">
        <div className="mx-auto grid max-w-[var(--container-max)] grid-cols-1 gap-[clamp(28px,5vw,72px)] px-[var(--container-pad)] min-[801px]:grid-cols-2">
          <ScrollReveal variant="left" className="border-t border-[rgba(244,240,232,0.18)] pt-8">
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
          </ScrollReveal>

          <ScrollReveal variant="right" delayMs={90} className="border-t border-[rgba(244,240,232,0.18)] pt-8">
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
          </ScrollReveal>
        </div>
      </section>

      {/* 9. HOW WE WORK — 5-COLUMN EDITORIAL TIMELINE */}
      <section className="border-t border-[rgba(244,240,232,0.12)] bg-[#0c0c0e] py-[clamp(64px,9vw,112px)]">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
          <ScrollReveal>
            <p className="mb-3 font-display text-xs font-medium text-[#EF4053]">
              Process
            </p>
            <h2 className="mb-[clamp(24px,3vw,36px)] font-display text-[clamp(30px,4.4vw,56px)] font-semibold leading-[1.03] text-[#F4F0E8]">
              How we work
            </h2>
          </ScrollReveal>
          {/* Scroll-filling progress spine across workflow steps */}
          <div className="sk-timeline-track mb-5 hidden min-[801px]:block" aria-hidden="true">
            <div className="sk-timeline-fill" />
          </div>
          <div className="sk-steps-grid sk-snap-track grid grid-cols-1 gap-8 pt-2 min-[801px]:grid-cols-5">
            {WORKFLOW_STEPS.map((step, idx) => (
              <ScrollReveal key={step.num} variant="left" delayMs={idx * 55} className="sk-step-col sk-snap-card">
                <span className="sk-step-num mb-3 inline-flex items-center gap-2 font-display text-xs font-medium text-[#EF4053] tabular-nums">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#EF4053]" aria-hidden="true" />
                  <span>{step.num}</span>
                </span>
                <h3 className="mb-2 font-display text-[clamp(20px,2vw,24px)] font-medium text-[#F4F0E8]">
                  {step.title}
                </h3>
                <p className="m-0 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {step.desc}
                </p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 10. WHY SIGNAL & KO. */}
      <section className="border-t border-[rgba(244,240,232,0.12)] bg-[#080808] py-[clamp(64px,9vw,112px)] text-[#F4F0E8]">
        <div className="mx-auto grid max-w-[var(--container-max)] grid-cols-1 gap-[clamp(24px,5vw,80px)] px-[var(--container-pad)] min-[801px]:grid-cols-[1fr_1.3fr]">
          <ScrollReveal>
            <h2 className="m-0 font-display text-[clamp(30px,4.4vw,56px)] font-semibold leading-[1.03]">
              Why Signal &amp; Ko.
            </h2>
          </ScrollReveal>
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
            ].map((item, idx) => (
              <li
                key={item.title}
                className="sk-ledger-row border-t border-[rgba(244,240,232,0.12)] py-[18px] pl-4 pr-2"
              >
                <ScrollReveal variant="left" delayMs={idx * 55}>
                  <b className="sk-ledger-title block font-display text-[1.12em] font-medium text-[#F4F0E8]">
                    {item.title}
                  </b>
                  <span className="text-[var(--text-secondary)]">
                    {item.desc}
                  </span>
                </ScrollReveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 11. CLOSING STATEMENT CTA BAND */}
      <section className="border-t border-[rgba(244,240,232,0.12)] bg-[#0d0d0f] py-[clamp(48px,6vw,76px)] text-[#F4F0E8]">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
          <MaskReveal>
            <h2 className="mb-7 max-w-[16ch] font-display text-[clamp(34px,6.4vw,84px)] font-bold leading-[1.02] tracking-[-0.03em]">
              Let&rsquo;s make your brand impossible to ignore.
            </h2>
          </MaskReveal>
          <div className="flex flex-wrap gap-3">
            <Link href="/start-a-campaign" className="sk-btn sk-btn-red">
              Start a campaign
              <span className="sk-ix" aria-hidden="true">
                ↗
              </span>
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
