import type { Metadata } from "next";
import { CoralCtaBand } from "@/components/CoralCtaBand";
import { IndustryMarquee } from "@/components/IndustryMarquee";
import { PageHeader } from "@/components/PageHeader";
import { ValuesAccordion } from "@/components/ValuesAccordion";
import { WhySequenceTimeline } from "@/components/WhySequenceTimeline";
import { WHY_DIFFERENTIATORS, WHY_SEQUENCE_STEPS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Why Signal & Ko.",
  description:
    "Not just marketing—a different signal. Strategy first, curated talent, and measurable brand outcomes.",
};

export default function WhyPage() {
  return (
    <div className="bg-[#080808] text-[#F4F0E8]">
      <PageHeader
        eyebrow="Why Signal & Ko."
        title="Not just marketing."
        italicAccent="A different signal."
        description="Signal & Ko. is a complete brand and marketing company. We bring strategy, creativity, technology, and the right people together to build brands that stand out."
      />

      {/* Six reasons brands choose us */}
      <section className="py-[clamp(72px,9vw,132px)]">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
          <div className="mb-[clamp(36px,4.5vw,58px)] max-w-[68ch]">
            <h2 className="font-display text-[clamp(30px,4vw,56px)] font-bold leading-[1.04] tracking-[-0.028em] text-[#F4F0E8]">
              Six reasons brands choose us
            </h2>
          </div>

          <div className="grid gap-[18px] md:grid-cols-2 lg:grid-cols-3">
            {WHY_DIFFERENTIATORS.map((item) => (
              <div
                key={item.title}
                className="sk-spotlight-card h-full rounded-[14px] border border-[rgba(245,241,232,0.10)] p-[30px]"
              >
                <h3 className="mb-2 font-display text-[clamp(19px,1.8vw,24px)] font-semibold tracking-[-0.018em] text-[#F4F0E8]">
                  {item.title}
                </h3>
                <p className="m-0 text-[15px] leading-[1.62] text-[#ACA8A0]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Different by design sequence — scroll-highlighted timeline */}
      <section className="border-t border-[rgba(245,241,232,0.10)] py-[clamp(72px,9vw,132px)]">
        <div className="mx-auto grid max-w-[var(--container-max)] grid-cols-1 items-start gap-[clamp(32px,6vw,88px)] px-[var(--container-pad)] min-[861px]:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          <div className="min-[861px]:sticky min-[861px]:top-28 min-[861px]:self-start">
            <h2 className="font-display text-[clamp(30px,4vw,56px)] font-bold leading-[1.04] tracking-[-0.028em] text-[#F4F0E8]">
              Different by design
            </h2>
            <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-[#ACA8A0]">
              Every project follows a clear sequence so creative work stays
              connected to business goals.
            </p>
          </div>

          <WhySequenceTimeline steps={WHY_SEQUENCE_STEPS} />
        </div>
      </section>

      {/* Industry Marquee with WCAG Pause Control */}
      <IndustryMarquee />

      {/* One vision. Multiple talents. S&K Hub */}
      <section className="py-[clamp(72px,9vw,132px)] text-center">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
          <h2 className="font-display text-[clamp(30px,4vw,56px)] font-bold leading-[1.04] tracking-[-0.028em] text-[#F4F0E8]">
            One vision. Multiple talents.
          </h2>
          <p className="mx-auto mt-3 max-w-[50ch] text-base text-[#ACA8A0]">
            Our connected network brings the right specialists around your
            brand.
          </p>

          <div
            aria-label="Signal & Ko. network connecting Strategy, Design, Technology, Creators, Content, and Marketing"
            className="relative mx-auto my-14 aspect-square w-[min(370px,86vw)] rounded-full border border-dashed border-[rgba(255,59,82,0.45)]"
          >
            <div className="absolute inset-[16%] rounded-full border border-[rgba(245,241,232,0.10)]" />
            <b className="absolute inset-[34%] grid place-items-center rounded-full bg-gradient-to-br from-[#ff3b52] to-[#ff785a] font-display text-2xl font-bold text-[#060607] shadow-[0_0_42px_rgba(255,59,82,0.35)]">
              S&amp;K
            </b>
            {[
              { label: "Strategy", deg: 0 },
              { label: "Design", deg: 60 },
              { label: "Technology", deg: 120 },
              { label: "Creators", deg: 180 },
              { label: "Content", deg: 240 },
              { label: "Marketing", deg: 300 },
            ].map((node) => (
              <span
                key={node.label}
                style={{
                  transform: `translate(-50%, -50%) rotate(${node.deg}deg) translateY(calc(min(182px, 42vw) * -1)) rotate(${-node.deg}deg)`,
                }}
                className="absolute left-1/2 top-1/2 whitespace-nowrap rounded-full border border-[rgba(245,241,232,0.22)] bg-[#121216] px-[15px] py-[9px] text-[13px] font-medium text-[#F5F1E8] transition-colors hover:border-[#EF4053] hover:bg-[rgba(255,59,82,0.14)]"
              >
                {node.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values Accordion */}
      <section className="border-t border-[rgba(245,241,232,0.10)] py-[clamp(72px,9vw,132px)]">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
          <h2 className="mb-8 font-display text-[clamp(30px,4vw,56px)] font-bold leading-[1.04] tracking-[-0.028em] text-[#F4F0E8]">
            Our values
          </h2>
          <ValuesAccordion />
        </div>
      </section>

      <CoralCtaBand
        headline="No generic playbooks. No one-size-fits-all."
        body="Your brand has its own story, audience, and ambitions. Our approach reflects that."
        ctaLabel="Start a project"
        ctaHref="/start-a-campaign"
      />
    </div>
  );
}
