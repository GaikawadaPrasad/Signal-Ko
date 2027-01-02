import type { Metadata } from "next";
import { CoralCtaBand } from "@/components/CoralCtaBand";
import { PageHeader } from "@/components/PageHeader";
import { WorkPortfolioClient } from "@/components/WorkPortfolioClient";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Work that speaks. Example campaign formats and verified client case studies.",
};

export default function WorkPage() {
  return (
    <div className="bg-[#080808] text-[#F4F0E8]">
      <PageHeader
        eyebrow="Selected Work"
        title="Work that speaks."
        description="Campaigns are published only once approved with verified metrics. Example cards below show how Signal & Ko. structures each case study."
      >
        <span className="sk-italic-accent text-[clamp(42px,4.4vw,56px)] leading-[1.08]">
          Ideas. Partnerships. Impact.
        </span>
      </PageHeader>

      <section className="border-t border-[rgba(244,240,232,0.12)] bg-[#0c0c0e] py-[clamp(48px,7vw,96px)]">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
          <WorkPortfolioClient />
          <p className="mt-8 text-xs text-[var(--text-muted)]">
            Campaign metrics are published only after approval with verified
            results.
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
