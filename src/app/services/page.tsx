import type { Metadata } from "next";
import Link from "next/link";
import { AboutAndIndustriesSection } from "@/components/IndustriesSection";
import { PageHeader } from "@/components/PageHeader";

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
        <div className="mx-auto max-w-[var(--container-max)] px-[clamp(18px,4vw,48px)]">
          <ul className="m-0 list-none divide-y divide-[rgba(244,240,232,0.12)] border-y border-[rgba(244,240,232,0.12)] p-0">
            {SERVICES.map((svc) => (
              <li
                key={svc.index}
                className="grid gap-3 py-8 sm:grid-cols-12 sm:items-baseline sm:gap-8"
              >
                <span className="font-display text-xs font-semibold text-[#EF4053] tabular-nums sm:col-span-2">
                  {svc.index}
                </span>
                <h2 className="m-0 font-display text-[clamp(22px,2.4vw,30px)] font-bold text-[#F4F0E8] sm:col-span-5">
                  {svc.title}
                </h2>
                <p className="m-0 text-base leading-relaxed text-[rgba(244,240,232,0.78)] sm:col-span-5">
                  {svc.detail}
                </p>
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
