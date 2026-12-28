import type { Metadata } from "next";
import { CoralCtaBand } from "@/components/CoralCtaBand";
import { PageHeader } from "@/components/PageHeader";
import { WorkPortfolioClient } from "@/components/WorkPortfolioClient";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Work that speaks. Approved case studies and collaboration placeholders awaiting owner verification.",
};

export default function WorkPage() {
  return (
    <div className="bg-[#080808] text-[#F4F0E8]">
      <PageHeader
        eyebrow="Selected Work"
        title="Work that speaks."
        description="Campaigns are published only once approved with verified metrics. Slots below follow our case study structure while awaiting partner clearance."
      >
        <span className="sk-italic-accent text-2xl sm:text-3xl">
          Ideas. Partnerships. Impact.
        </span>
      </PageHeader>

      <section className="border-t border-[rgba(244,240,232,0.12)] bg-[#0c0c0e] py-[clamp(48px,7vw,96px)]">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
          <WorkPortfolioClient />
          <p className="mt-8 text-xs text-[var(--text-muted)]">
            Proof Policy (AGENTS.md): Zero fabricated impressions, engagement
            rates, or client claims appear before authentic campaign metrics
            are supplied by the owner.
          </p>
        </div>
      </section>

      <CoralCtaBand
        eyebrow="Selected Collaborations"
        headline="Your brand could be next."
        ctaLabel="Start a Project"
        ctaHref="/start-a-campaign"
      />
    </div>
  );
}
