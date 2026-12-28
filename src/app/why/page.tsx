import type { Metadata } from "next";
import { CoralCtaBand } from "@/components/CoralCtaBand";
import { IndustryMarquee } from "@/components/IndustryMarquee";
import { PageHeader } from "@/components/PageHeader";
import { ValuesAccordion } from "@/components/ValuesAccordion";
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
        eyebrow="Our Difference"
        title="Not just marketing."
        description="Signal & Ko. is a complete brand and marketing company uniting strategy, creativity, technology, and curated creators around one coherent direction."
      >
        <span className="sk-italic-accent text-2xl sm:text-3xl">
          A different signal.
        </span>
      </PageHeader>

      {/* Six reasons brands choose us */}
      <section className="border-t border-[rgba(244,240,232,0.12)] bg-[#0c0c0e] py-[clamp(56px,8vw,108px)]">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
          <p className="mb-3 font-display text-xs font-medium text-[#EF4053]">
            Why brands choose us
          </p>
          <h2 className="mb-10 font-display text-[clamp(30px,4.2vw,52px)] font-semibold leading-[1.04]">
            Six reasons we partner differently.
          </h2>

          <div className="grid gap-5 md:grid-cols-2">
            {WHY_DIFFERENTIATORS.map((item, idx) => (
              <div
                key={item.title}
                className="h-full rounded-[2px] border border-[rgba(244,240,232,0.14)] bg-[#121216] p-6 transition-colors hover:border-[rgba(239,64,83,0.48)]"
              >
                <span className="mb-3 block font-display text-xs font-medium text-[#EF4053] tabular-nums">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-xl font-medium text-[#F4F0E8]">
                  {item.title}
                </h3>
                <p className="mt-2.5 mb-0 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Different by design sequence */}
      <section className="border-t border-[rgba(244,240,232,0.12)] bg-[#080808] py-[clamp(56px,8vw,108px)]">
        <div className="mx-auto grid max-w-[var(--container-max)] grid-cols-1 gap-10 px-[var(--container-pad)] min-[861px]:grid-cols-12 min-[861px]:gap-16">
          <div className="min-[861px]:col-span-5">
            <p className="mb-3 font-display text-xs font-medium text-[#EF4053]">
              Our sequence
            </p>
            <h2 className="font-display text-[clamp(30px,4.2vw,52px)] font-semibold leading-[1.04]">
              Different by design.
            </h2>
            <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-[var(--text-secondary)]">
              Every collaboration follows an explicit order so creative work
              never drifts away from business goals.
            </p>
          </div>

          <ol className="m-0 list-none border-l border-[#EF4053] pl-7 min-[861px]:col-span-7">
            {WHY_SEQUENCE_STEPS.map((step) => (
              <li key={step.index} className="relative pb-7 last:pb-0">
                <span
                  aria-hidden="true"
                  className="absolute -left-[33px] top-2 h-2.5 w-2.5 rounded-full bg-[#EF4053]"
                />
                <span className="font-display text-xs font-medium text-[#EF4053] tabular-nums">
                  {step.index}
                </span>
                <h3 className="mt-1 font-display text-xl font-medium text-[#F4F0E8]">
                  {step.title}
                </h3>
                <p className="mt-1 mb-0 text-sm text-[var(--text-secondary)]">
                  {step.desc}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Industry Marquee with WCAG Pause Control */}
      <IndustryMarquee />

      {/* One vision. Multiple talents. S&K Hub */}
      <section className="bg-[#0c0c0e] py-[clamp(56px,8vw,108px)] text-center">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
          <p className="mb-3 font-display text-xs font-medium text-[#EF4053]">
            Our ecosystem
          </p>
          <h2 className="font-display text-[clamp(30px,4.2vw,52px)] font-semibold leading-[1.04]">
            One vision. Multiple talents.
          </h2>
          <p className="mx-auto mt-3 max-w-[50ch] text-sm text-[var(--text-secondary)]">
            Connecting specialists, designers, and creators around your brief.
          </p>

          <div
            aria-label="Signal & Ko. network connecting Strategy, Design, Technology, Creators, Content, and Marketing"
            className="relative mx-auto my-14 aspect-square w-[min(350px,84vw)] rounded-full border border-[rgba(239,64,83,0.4)]"
          >
            <div className="absolute inset-[18%] rounded-full border border-[rgba(244,240,232,0.12)]" />
            <b className="absolute inset-[35%] grid place-items-center rounded-full bg-[#EF4053] font-display text-xl font-semibold text-[#111117]">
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
                  transform: `translate(-50%, -50%) rotate(${node.deg}deg) translateY(calc(min(170px, 41vw) * -1)) rotate(${-node.deg}deg)`,
                }}
                className="absolute left-1/2 top-1/2 whitespace-nowrap rounded-[2px] border border-[rgba(244,240,232,0.22)] bg-[#141418] px-3 py-1.5 font-display text-xs font-medium text-[#F4F0E8]"
              >
                {node.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values Accordion */}
      <section className="border-t border-[rgba(244,240,232,0.12)] bg-[#080808] py-[clamp(56px,8vw,108px)]">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
          <p className="mb-3 font-display text-xs font-medium text-[#EF4053]">
            Our values
          </p>
          <h2 className="mb-8 font-display text-[clamp(30px,4.2vw,52px)] font-semibold leading-[1.04]">
            What we stand for.
          </h2>
          <ValuesAccordion />
        </div>
      </section>

      <CoralCtaBand
        eyebrow="Our Commitment"
        headline="No generic playbooks. No one-size-fits-all."
        body="Your brand has its own story, audience, and ambitions. Our approach reflects that."
        ctaLabel="Start a Project"
        ctaHref="/start-a-campaign"
      />
    </div>
  );
}
