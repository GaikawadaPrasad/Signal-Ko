import type { Metadata } from "next";
import { CoralCtaBand } from "@/components/CoralCtaBand";
import { PageHeader } from "@/components/PageHeader";
import { TestimonialsClient } from "@/components/TestimonialsClient";

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "Verified client and creator experiences shared with Signal & Ko. — published only with explicit consent.",
};

export default function TestimonialsPage() {
  return (
    <div className="bg-[#080808] text-[#F4F0E8]">
      <PageHeader
        eyebrow="Testimonials"
        title="Don’t just take our word for it."
        description="Real experiences, honest feedback, and collaborations published strictly after verification and consent."
      />

      <section className="border-t border-[rgba(244,240,232,0.12)] bg-[#0c0c0e] py-[clamp(48px,7vw,96px)]">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
          <TestimonialsClient />
        </div>
      </section>

      <CoralCtaBand
        eyebrow="Collaborate With Us"
        headline="Let’s create something worth talking about."
        ctaLabel="Work With Us"
        ctaHref="/start-a-campaign"
        variant="dark"
      />
    </div>
  );
}
