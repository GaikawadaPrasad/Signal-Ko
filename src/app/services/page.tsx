import type { Metadata } from "next";
import { CoralCtaBand } from "@/components/CoralCtaBand";
import { OurApproachScroll } from "@/components/OurApproachScroll";
import { PageHeader } from "@/components/PageHeader";
import { ServicesExplorer } from "@/components/ServicesExplorer";
import { CANONICAL_SERVICES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Ten integrated capabilities spanning brand strategy, creative direction, influencer marketing, digital growth, and founder positioning.",
};

export default function ServicesPage() {
  return (
    <div className="bg-[#080808] text-[#F4F0E8]">
      <PageHeader
        eyebrow="Our Services"
        title="Ideas need more than attention."
        description="We bring strategy, creativity, and influence together to help brands find their voice, reach the right people, and create meaningful impact."
      >
        <span className="sk-italic-accent block w-full text-[clamp(42px,4.4vw,56px)] leading-[1.08]">
          They need direction.
        </span>
        <a href="#services-explorer" className="sk-btn sk-btn-red mt-2">
          Explore Our Services
        </a>
      </PageHeader>

      <section
        id="services-explorer"
        className="border-t border-[rgba(244,240,232,0.12)] bg-[#0c0c0e] py-[clamp(56px,8vw,108px)]"
      >
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
          <ServicesExplorer items={CANONICAL_SERVICES} ctaPrefix="/start-a-campaign" />
        </div>
      </section>

      <OurApproachScroll />

      <CoralCtaBand
        eyebrow="Let’s build something meaningful"
        headline="Have something in mind? Let’s make it happen."
        body="Tell us what you are building and explore what we can create together."
        ctaLabel="Start a Campaign"
        ctaHref="/start-a-campaign"
      />
    </div>
  );
}
