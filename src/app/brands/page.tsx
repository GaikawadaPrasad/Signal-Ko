import type { Metadata } from "next";
import Link from "next/link";
import { CoralCtaBand } from "@/components/CoralCtaBand";
import { PageHeader } from "@/components/PageHeader";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { ServicesExplorer } from "@/components/ServicesExplorer";
import {
  BRAND_CAPABILITY_SLUGS,
  BRAND_PROCESS_STEPS,
  BRAND_SEGMENTS,
  CANONICAL_SERVICES,
} from "@/lib/data";

export const metadata: Metadata = {
  title: "For Brands",
  description:
    "Your brand deserves to be impossible to ignore. Brand strategy, creative direction, and curated creator campaigns.",
};

const BRAND_ITEMS = CANONICAL_SERVICES.filter((svc) =>
  (BRAND_CAPABILITY_SLUGS as readonly string[]).includes(svc.slug)
);

export default function BrandsPage() {
  return (
    <div className="bg-[#080808] text-[#F4F0E8]">
      <PageHeader
        eyebrow="For Brands"
        title="Your brand deserves to be impossible to ignore."
        description="Whether you are launching a new product, building presence, or scaling creator-led campaigns, Signal & Ko. unites strategy, creativity, and casting."
      >
        <Link href="/start-a-campaign" className="sk-btn sk-btn-red">
          Start a Campaign
        </Link>
        <Link href="/services" className="sk-btn">
          Explore Our Services
        </Link>
      </PageHeader>

      {/* Built for ambitious brands */}
      <section className="border-t border-[rgba(244,240,232,0.12)] bg-[#0c0c0e] py-[clamp(56px,8vw,108px)]">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
          <p className="mb-3 font-display text-xs font-medium text-[#EF4053]">
            Who we work with
          </p>
          <h2 className="mb-10 font-display text-[clamp(30px,4.2vw,52px)] font-semibold leading-[1.04]">
            Built for ambitious brands.
          </h2>

          <div className="grid gap-5 md:grid-cols-2">
            {BRAND_SEGMENTS.map((seg, idx) => (
              <div
                key={seg.title}
                className="h-full rounded-[2px] border border-[rgba(244,240,232,0.14)] bg-[#121216] p-6 transition-colors hover:border-[rgba(239,64,83,0.48)]"
              >
                <span className="mb-3 block font-display text-xs font-medium text-[#EF4053] tabular-nums">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-xl font-medium text-[#F4F0E8]">
                  {seg.title}
                </h3>
                <p className="mt-2 mb-0 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {seg.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Build Capabilities Explorer */}
      <section className="border-t border-[rgba(244,240,232,0.12)] bg-[#080808] py-[clamp(56px,8vw,108px)]">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
          <p className="mb-3 font-display text-xs font-medium text-[#EF4053]">
            What we can build together
          </p>
          <h2 className="mb-10 font-display text-[clamp(30px,4.2vw,52px)] font-semibold leading-[1.04]">
            More than a campaign. A brand partnership.
          </h2>
          <ServicesExplorer items={BRAND_ITEMS} ctaPrefix="/start-a-campaign" />
        </div>
      </section>

      {/* 5-step process timeline */}
      <section className="border-t border-[rgba(244,240,232,0.12)] bg-[#0c0c0e] py-[clamp(56px,8vw,108px)]">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
          <ProcessTimeline
            eyebrow="Collaboration Process"
            heading="From first conversation to final execution."
            steps={BRAND_PROCESS_STEPS}
          />
        </div>
      </section>

      <CoralCtaBand
        eyebrow="Brand Enquiry"
        headline="Ready to make your brand impossible to ignore?"
        body="Submitting a brief initiates a campaign inquiry—not a confirmed booking or guarantee of creator availability."
        ctaLabel="Start a Campaign"
        ctaHref="/start-a-campaign"
      />
    </div>
  );
}
