import type { Metadata } from "next";
import Link from "next/link";
import { AboutAndIndustriesSection } from "@/components/IndustriesSection";
import { PageHeader } from "@/components/PageHeader";
import { ScrollReveal } from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Influencer marketing, creator partnerships, campaign strategy and execution, content strategy, and brand collaborations.",
};

const SERVICES = [
  {
    index: "01",
    title: "Influencer marketing",
    detail:
      "Campaign planning, creator identification, outreach coordination and execution support.",
  },
  {
    index: "02",
    title: "Creator partnerships",
    detail:
      "Connect brands with relevant creators based on campaign goals and audience fit.",
  },
  {
    index: "03",
    title: "Campaign strategy & execution",
    detail:
      "Objectives, brief development, creator coordination, timelines and reporting.",
  },
  {
    index: "04",
    title: "Content strategy",
    detail:
      "Campaign messaging, content directions and platform-aware storytelling.",
  },
  {
    index: "05",
    title: "Brand collaborations",
    detail: "Develop meaningful creator-led collaborations.",
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-[#080808] text-[#F4F0E8]">
      <PageHeader
        eyebrow="Capabilities"
        title="Five ways we make noise."
      />

      <section className="py-[clamp(40px,6vw,88px)]">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
          <ul className="m-0 list-none divide-y divide-[rgba(244,240,232,0.12)] border-y border-[rgba(244,240,232,0.12)] p-0">
            {SERVICES.map((svc, idx) => (
              <li
                key={svc.index}
                className="sk-ledger-row py-8 pl-4 pr-2"
              >
                <ScrollReveal
                  variant="left"
                  delayMs={idx * 55}
                  className="grid gap-3 sm:grid-cols-12 sm:items-baseline sm:gap-8"
                >
                  <span className="sk-ledger-index font-display text-xs font-medium text-[#EF4053] tabular-nums sm:col-span-2">
                    {svc.index}
                  </span>
                  <h2 className="sk-ledger-title m-0 font-display text-[clamp(22px,2.4vw,30px)] font-medium text-[#F4F0E8] sm:col-span-5">
                    {svc.title}
                  </h2>
                  <p className="m-0 text-base leading-relaxed text-[var(--text-secondary)] sm:col-span-5">
                    {svc.detail}
                  </p>
                </ScrollReveal>
              </li>
            ))}
          </ul>

          <p className="mt-10">
            <Link href="/start-a-campaign" className="sk-btn sk-btn-red">
              Start a campaign
              <span className="sk-ix" aria-hidden="true">
                ↗
              </span>
            </Link>
          </p>
        </div>
      </section>

      <AboutAndIndustriesSection />
    </div>
  );
}
