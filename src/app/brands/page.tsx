import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { ScrollReveal } from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "For Brands",
  description:
    "Be the brand they talk about. Tell us your goal and we will recommend creators, platforms and a plan.",
};

const STEPS = [
  {
    num: "01",
    title: "Send a brief",
    desc: "Share goals, audience and budget range.",
  },
  {
    num: "02",
    title: "We review",
    desc: "We reply with questions or ideas.",
  },
  {
    num: "03",
    title: "Match",
    desc: "We shortlist relevant creators.",
  },
  {
    num: "04",
    title: "Confirm",
    desc: "Scope, rates and timeline are agreed separately.",
  },
  {
    num: "05",
    title: "Launch",
    desc: "We coordinate and report.",
  },
];

export default function BrandsPage() {
  return (
    <div className="bg-[#080808] text-[#F4F0E8]">
      <PageHeader
        eyebrow="For Brands"
        title="Be the brand they talk about."
        description="Tell us your goal. We will recommend creators, platforms and a plan."
      >
        <Link href="/start-a-campaign" className="sk-btn sk-btn-red">
          Start a campaign
          <span className="sk-ix" aria-hidden="true">
            ↗
          </span>
        </Link>
      </PageHeader>

      <section className="py-[clamp(56px,9vw,112px)]">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
          <h2 className="mb-[clamp(24px,3vw,36px)] font-display text-[clamp(30px,4.4vw,56px)] font-semibold leading-[1.03]">
            How it works
          </h2>
          <div className="sk-timeline-track mb-5 hidden min-[801px]:block" aria-hidden="true">
            <div className="sk-timeline-fill" />
          </div>
          <div className="sk-steps-grid grid grid-cols-1 gap-8 pt-2 min-[801px]:grid-cols-5">
            {STEPS.map((s, idx) => (
              <ScrollReveal key={s.num} variant="left" delayMs={idx * 55} className="sk-step-col">
                <span className="sk-step-num mb-3 inline-flex items-center gap-2 font-display text-xs font-medium text-[#EF4053] tabular-nums">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#EF4053]" aria-hidden="true" />
                  <span>{s.num}</span>
                </span>
                <h3 className="mb-2 font-display text-[clamp(20px,2vw,24px)] font-medium">
                  {s.title}
                </h3>
                <p className="m-0 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {s.desc}
                </p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
