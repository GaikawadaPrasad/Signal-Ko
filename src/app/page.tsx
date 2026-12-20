import Link from "next/link";
import { FounderJourneySection } from "@/components/FounderJourneySection";
import { AboutAndIndustriesSection } from "@/components/IndustriesSection";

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
      {/* 1. HERO SECTION — Pure Editorial Masthead (no glowing orbs or AI radar clipart) */}
      <section
        aria-labelledby="hero-headline"
        className="border-b border-[rgba(244,240,232,0.12)] bg-[#080808] pb-[clamp(56px,8vw,104px)] pt-[clamp(48px,7vw,96px)]"
      >
        <div className="mx-auto grid max-w-[var(--container-max)] grid-cols-1 items-end gap-[clamp(32px,5vw,64px)] px-[clamp(18px,4vw,48px)] min-[960px]:grid-cols-12">
          {/* Left 7 cols: Headline, Narrative, Dual CTAs */}
          <div className="min-[960px]:col-span-7">
            <p
              className="hero-rv mb-[20px] font-display text-[12px] font-semibold uppercase tracking-[0.14em] text-[rgba(244,240,232,0.62)]"
              style={{ "--d": "0.04s" } as React.CSSProperties}
            >
              Signal &amp; Ko. / Creative marketing agency
            </p>

            <h1
              id="hero-headline"
              className="hero-rv mb-[0.42em] max-w-[14ch] font-display text-[clamp(38px,5.5vw,76px)] font-bold leading-[1.01] tracking-[-0.03em] text-[#F4F0E8]"
              style={{ "--d": "0.1s" } as React.CSSProperties}
            >
              We know how to blend into the market.{" "}
              <span className="text-[#EF4053]">And stand out.</span>
            </h1>

            <p
              className="hero-rv mb-[22px] max-w-[52ch] text-[clamp(16px,1.25vw,19px)] leading-[1.65] text-[rgba(244,240,232,0.78)]"
              style={{ "--d": "0.16s" } as React.CSSProperties}
            >
              From bold ideas to breakthrough campaigns, we turn creative
              thinking into meaningful brand experiences that move people and
              markets.
            </p>

            <p
              className="hero-rv mb-[28px] font-display text-[clamp(12px,1.1vw,14px)] font-bold uppercase tracking-[0.1em] text-[#EF4053]"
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
                <span className="sk-ix" aria-hidden="true">
                  ↗
                </span>
              </Link>
            </div>
          </div>

          {/* Right 5 cols: Editorial Practice Plate (typographic & architectural, not a glowing template diagram) */}
          <div
            className="hero-rv-pr min-[960px]:col-span-5"
            style={{ "--d": "0.32s" } as React.CSSProperties}
          >
            <div className="border-t-2 border-[#EF4053] bg-[#0e0e10] p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-[rgba(244,240,232,0.12)] pb-4">
                <span className="font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-[#EF4053]">
                  The Art of Influence
                </span>
                <span className="font-display text-[11px] uppercase tracking-[0.12em] text-[rgba(244,240,232,0.55)] tabular-nums">
                  Edition 01
                </span>
              </div>

              {/* Signature Angular Slash Mark derived from Signal & Ko. wordmark */}
              <div className="flex items-start justify-between gap-4 py-7">
                <p className="m-0 max-w-[18ch] font-display text-[clamp(22px,2.2vw,28px)] font-semibold leading-[1.2] tracking-[-0.02em] text-[#F4F0E8]">
                  Strategy, culture, and creator partnerships built on real fit.
                </p>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 64 64"
                  className="h-12 w-12 shrink-0"
                >
                  <path d="M16 56 L42 8 L50 8 L24 56 Z" fill="#EF4053" />
                  <path
                    d="M32 56 L50 24 L56 24 L38 56 Z"
                    fill="rgba(244, 240, 232, 0.22)"
                  />
                </svg>
              </div>

              <dl className="m-0 divide-y divide-[rgba(244,240,232,0.1)] border-t border-[rgba(244,240,232,0.12)] text-sm">
                <div className="flex items-center justify-between py-3">
                  <dt className="text-[rgba(244,240,232,0.58)]">For Brands</dt>
                  <dd className="m-0 font-display font-medium text-[#F4F0E8]">
                    <Link
                      href="/brands"
                      className="no-underline hover:text-[#EF4053]"
                    >
                      Campaign Strategy &amp; Casting →
                    </Link>
                  </dd>
                </div>
                <div className="flex items-center justify-between py-3">
                  <dt className="text-[rgba(244,240,232,0.58)]">For Creators</dt>
                  <dd className="m-0 font-display font-medium text-[#F4F0E8]">
                    <Link
                      href="/creators"
                      className="no-underline hover:text-[#EF4053]"
                    >
                      Private-by-Default Roster →
                    </Link>
                  </dd>
                </div>
                <div className="flex items-center justify-between py-3">
                  <dt className="text-[rgba(244,240,232,0.58)]">
                    Proof Standard
                  </dt>
                  <dd className="m-0 font-display font-medium text-[#F4F0E8]">
                    Verified Work Only
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATIC DISCIPLINE INDEX BAR (Replaces cheesy scrolling marquee) */}
      <div className="border-b border-[rgba(244,240,232,0.12)] bg-[#080808]">
        <div className="mx-auto flex max-w-[var(--container-max)] flex-wrap items-center justify-between gap-x-8 gap-y-2 px-[clamp(18px,4vw,48px)] py-4 font-display text-[12px] font-medium uppercase tracking-[0.12em] text-[rgba(244,240,232,0.62)]">
          <span>01 / Influencer Campaigns</span>
          <span>02 / Brand Positioning</span>
          <span>03 / Creative Direction</span>
          <span>04 / Private Creator Network</span>
        </div>
      </div>

      {/* 3. 01 — ABOUT THE COMPANY + INDUSTRIES WE WORK ACROSS */}
      <AboutAndIndustriesSection />

      {/* 4. MY JOURNEY AS FOUNDER (Verbatim PDF Story) */}
      <FounderJourneySection />

      {/* 5. STATEMENT BANNER */}
      <section className="border-y border-[rgba(244,240,232,0.12)] bg-[#0d0d0f] py-[clamp(56px,8vw,108px)] text-[#F4F0E8]">
        <div className="mx-auto max-w-[var(--container-max)] px-[clamp(18px,4vw,48px)]">
          <h2 className="m-0 max-w-[18ch] font-display text-[clamp(34px,6.4vw,84px)] font-bold leading-[1.02] tracking-[-0.03em]">
            The right voice. The right audience. The right impact.
          </h2>
        </div>
      </section>

      {/* 6. WHAT WE DO — EDITORIAL CAPABILITY LEDGER (No mismatched bento boxes) */}
      <section className="py-[clamp(64px,9vw,120px)]">
        <div className="mx-auto grid max-w-[var(--container-max)] grid-cols-1 gap-[clamp(28px,5vw,72px)] px-[clamp(18px,4vw,48px)] min-[861px]:grid-cols-12">
          <div className="min-[861px]:col-span-4">
            <p className="mb-3 font-display text-[12px] font-semibold uppercase tracking-[0.14em] text-[#EF4053]">
              02 — Capabilities
            </p>
            <h2 className="mb-4 font-display text-[clamp(30px,4.2vw,52px)] font-bold leading-[1.04] tracking-[-0.025em] text-[#F4F0E8]">
              What we do
            </h2>
            <p className="max-w-[34ch] text-sm leading-relaxed text-[rgba(244,240,232,0.72)]">
              Every engagement pairs strategic positioning with curated creator
              casting and hands-on execution.
            </p>
          </div>

          <div className="min-[861px]:col-span-8">
            <ul className="m-0 list-none divide-y divide-[rgba(244,240,232,0.12)] border-y border-[rgba(244,240,232,0.12)] p-0">
              {CAPABILITIES.map((cap) => (
                <li
                  key={cap.index}
                  className="grid gap-2 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <span className="font-display text-xs font-semibold text-[#EF4053] tabular-nums sm:col-span-2">
                    {cap.index}
                  </span>
                  <h3 className="m-0 font-display text-[clamp(20px,2vw,24px)] font-semibold text-[#F4F0E8] sm:col-span-5">
                    {cap.title}
                  </h3>
                  <p className="m-0 text-sm leading-relaxed text-[rgba(244,240,232,0.76)] sm:col-span-5">
                    {cap.detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 7. TWO-SIDED PATHWAY SPLIT */}
      <div className="grid grid-cols-1 border-y border-[rgba(244,240,232,0.12)] min-[801px]:grid-cols-2">
        <Link
          href="/brands"
          className="group block border-b border-[rgba(244,240,232,0.12)] bg-[#101013] p-[clamp(32px,6vw,76px)] text-[#F4F0E8] no-underline transition-colors duration-150 hover:bg-[#151519] min-[801px]:border-b-0 min-[801px]:border-r"
        >
          <p className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#EF4053]">
            Pathway 01 — Brands
          </p>
          <h3 className="mb-3 font-display text-[clamp(30px,4.2vw,54px)] font-bold leading-[1.03] tracking-[-0.025em]">
            I’m a brand
          </h3>
          <p className="mb-7 max-w-[40ch] text-[rgba(244,240,232,0.78)]">
            Plan a campaign with creators your audience already trusts.
          </p>
          <span className="sk-btn">
            Start a campaign
            <span className="sk-ix" aria-hidden="true">
              ↗
            </span>
          </span>
        </Link>

        <Link
          href="/creators"
          className="group block bg-[#D92B3F] p-[clamp(32px,6vw,76px)] text-[#FFFFFF] no-underline transition-colors duration-150 hover:bg-[#e5374c]"
        >
          <p className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.12em] text-[rgba(255,255,255,0.85)]">
            Pathway 02 — Creators
          </p>
          <h3 className="mb-3 font-display text-[clamp(30px,4.2vw,54px)] font-bold leading-[1.03] tracking-[-0.025em]">
            I’m a creator
          </h3>
          <p className="mb-7 max-w-[40ch] text-[rgba(255,255,255,0.92)]">
            Join the network and be considered for relevant work.
          </p>
          <span className="sk-btn !border-white !text-white">
            Join the network
            <span className="sk-ix" aria-hidden="true">
              ↗
            </span>
          </span>
        </Link>
      </div>

      {/* 8. CREATOR NETWORK + SELECTED WORK (Clean solid architectural panels — zero dashed wireframe boxes) */}
      <section className="py-[clamp(64px,9vw,112px)]">
        <div className="mx-auto grid max-w-[var(--container-max)] grid-cols-1 gap-[clamp(28px,5vw,72px)] px-[clamp(18px,4vw,48px)] min-[801px]:grid-cols-2">
          <div className="border-t border-[rgba(244,240,232,0.18)] pt-8">
            <p className="mb-2 font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#EF4053]">
              Creator Network
            </p>
            <h2 className="mb-4 font-display text-[clamp(26px,3.2vw,40px)] font-bold leading-[1.08]">
              Private by default.
            </h2>
            <p className="mb-6 max-w-[46ch] text-[rgba(244,240,232,0.78)]">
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
            <p className="mb-2 font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#EF4053]">
              Selected Work
            </p>
            <h2 className="mb-4 font-display text-[clamp(26px,3.2vw,40px)] font-bold leading-[1.08]">
              Real work, shown when ready.
            </h2>
            <p className="mb-6 max-w-[46ch] text-[rgba(244,240,232,0.78)]">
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

      {/* 9. HOW WE WORK — 5-COLUMN EDITORIAL TIMELINE (Crisp tabular numerals, no generic red dot circles) */}
      <section className="border-t border-[rgba(244,240,232,0.12)] bg-[#0c0c0e] py-[clamp(64px,9vw,112px)]">
        <div className="mx-auto max-w-[var(--container-max)] px-[clamp(18px,4vw,48px)]">
          <p className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#EF4053]">
            03 — Process
          </p>
          <h2 className="mb-[clamp(28px,4vw,48px)] font-display text-[clamp(30px,4.4vw,56px)] font-bold leading-[1.03] text-[#F4F0E8]">
            How we work
          </h2>
          <div className="grid grid-cols-1 gap-8 border-t border-[rgba(244,240,232,0.14)] pt-8 min-[801px]:grid-cols-5">
            {WORKFLOW_STEPS.map((step) => (
              <div key={step.num}>
                <span className="mb-3 block font-display text-xs font-bold text-[#EF4053] tabular-nums">
                  {step.num}
                </span>
                <h3 className="mb-2 font-display text-[clamp(20px,2vw,24px)] font-bold text-[#F4F0E8]">
                  {step.title}
                </h3>
                <p className="m-0 text-sm leading-relaxed text-[rgba(244,240,232,0.74)]">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. WHY SIGNAL & KO. */}
      <section className="border-t border-[rgba(244,240,232,0.12)] bg-[#080808] py-[clamp(64px,9vw,112px)] text-[#F4F0E8]">
        <div className="mx-auto grid max-w-[var(--container-max)] grid-cols-1 gap-[clamp(24px,5vw,80px)] px-[clamp(18px,4vw,48px)] min-[801px]:grid-cols-[1fr_1.3fr]">
          <h2 className="m-0 font-display text-[clamp(30px,4.4vw,56px)] font-bold leading-[1.03]">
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
                className="border-t border-[rgba(244,240,232,0.12)] py-[18px]"
              >
                <b className="block font-display text-[1.12em] font-bold text-[#F4F0E8]">
                  {item.title}
                </b>
                <span className="text-[rgba(244,240,232,0.76)]">
                  {item.desc}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 11. CLOSING STATEMENT CTA BAND */}
      <section className="border-t border-[rgba(244,240,232,0.12)] bg-[#0d0d0f] py-[clamp(64px,9vw,116px)] text-[#F4F0E8]">
        <div className="mx-auto max-w-[var(--container-max)] px-[clamp(18px,4vw,48px)]">
          <h2 className="mb-8 max-w-[16ch] font-display text-[clamp(34px,6.4vw,84px)] font-bold leading-[1.02] tracking-[-0.03em]">
            Let’s make your brand impossible to ignore.
          </h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/start-a-campaign" className="sk-btn sk-btn-red">
              Start a campaign
              <span className="sk-ix" aria-hidden="true">
                ↗
              </span>
            </Link>
            <Link href="/join-as-creator" className="sk-btn">
              Join as a creator
              <span className="sk-ix" aria-hidden="true">
                ↗
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
