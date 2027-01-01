import {
  Briefcase,
  Compass,
  Monitor,
  Rocket,
  ShoppingBag,
  User,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CoralCtaBand } from "@/components/CoralCtaBand";
import { PageHeroOrbit } from "@/components/PageHeroOrbit";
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

const SEGMENT_ICONS = [
  Rocket,
  Briefcase,
  Monitor,
  User,
  ShoppingBag,
  Compass,
] as const;

export default function BrandsPage() {
  return (
    <div className="bg-[#060607] text-[#F5F1E8]">
      <PageHeroOrbit
        eyebrow="For Brands"
        headline={
          <>
            Your brand deserves to be{" "}
            <span className="sk-italic-accent">impossible to ignore.</span>
          </>
        }
        description="Whether you are launching a new product, building presence, or scaling creator-led campaigns, Signal & Ko. unites strategy, creativity, and casting."
        orbitShape="circle"
        waveId="brandsWaveGrad"
        actions={
          <>
            <Link href="/start-a-campaign" className="sk-btn sk-btn-red">
              Start a campaign
            </Link>
            <Link href="/services" className="sk-btn">
              Explore our services
            </Link>
          </>
        }
      />

      {/* Built for ambitious brands */}
      <section className="py-[clamp(72px,9vw,132px)]">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
          <div className="mb-[clamp(36px,4.5vw,58px)] max-w-[68ch]">
            <p className="mb-3 font-display text-[13.5px] font-medium text-[#EF4053]">
              Who we work with
            </p>
            <h2 className="font-display text-[clamp(30px,4vw,54px)] font-bold leading-[1.04] tracking-[-0.028em] text-[#F5F1E8]">
              Built for ambitious brands.
            </h2>
            <p className="mt-3 mb-0 text-base text-[#ACA8A0]">
              We partner with businesses, founders, and teams across industries
              to build stronger brands and meaningful market impact.
            </p>
          </div>

          <div className="grid gap-[18px] md:grid-cols-2 lg:grid-cols-3">
            {BRAND_SEGMENTS.map((seg, idx) => {
              const Icon = SEGMENT_ICONS[idx % SEGMENT_ICONS.length];
              return (
                <div
                  key={seg.title}
                  className="sk-spotlight-card h-full rounded-[14px] border border-[rgba(245,241,232,0.10)] p-[30px]"
                >
                  <Icon
                    className="mb-4 h-7 w-7 text-[#EF4053]"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-[clamp(19px,1.8vw,23px)] font-semibold text-[#F5F1E8]">
                    {seg.title}
                  </h3>
                  <p className="mt-2 mb-0 text-[15px] leading-[1.62] text-[#ACA8A0]">
                    {seg.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Brand Build Capabilities Explorer */}
      <section className="border-t border-[rgba(245,241,232,0.10)] py-[clamp(72px,9vw,132px)]">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
          <div className="mb-[clamp(36px,4.5vw,58px)] max-w-[68ch]">
            <p className="mb-3 font-display text-[13.5px] font-medium text-[#EF4053]">
              What we can build together
            </p>
            <h2 className="font-display text-[clamp(30px,4vw,54px)] font-bold leading-[1.04] tracking-[-0.028em] text-[#F5F1E8]">
              More than a campaign. A brand partnership.
            </h2>
            <p className="mt-3 mb-0 text-base text-[#ACA8A0]">
              Select a service to see what is included, or jump straight to the
              campaign inquiry form with that service preselected.
            </p>
          </div>
          <ServicesExplorer items={BRAND_ITEMS} ctaPrefix="/start-a-campaign" />
        </div>
      </section>

      {/* 5-step process timeline */}
      <section className="border-t border-[rgba(245,241,232,0.10)] py-[clamp(72px,9vw,132px)]">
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
        ctaLabel="Start a campaign"
        ctaHref="/start-a-campaign"
      />
    </div>
  );
}
