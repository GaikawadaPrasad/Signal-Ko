import type { Metadata } from "next";
import { BrandInquiryForm } from "@/components/BrandInquiryForm";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Start a Campaign",
  description:
    "Submit a brand campaign inquiry to Signal & Ko. Receive a tracked Reference ID immediately.",
};

export default function StartCampaignPage() {
  return (
    <div className="bg-[#080808] text-[var(--text-ivory)]">
      <PageHeader
        eyebrow="For Brands — Campaign Brief Intake"
        title="Start a Campaign."
        description="Tell us about your brand, audience, and timeline. Submitting this brief initiates a campaign inquiry—it is not a confirmed booking or guarantee of creator availability."
      />

      <section className="py-[clamp(40px,6vw,90px)]">
        <div className="mx-auto grid max-w-[var(--container-max)] gap-10 px-[clamp(18px,4vw,48px)] lg:grid-cols-12">
          <div className="lg:col-span-8">
            <BrandInquiryForm />
          </div>
          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-[14px] border border-[rgba(244,240,232,0.14)] bg-[#121212] p-6">
              <p className="font-display text-xs font-semibold uppercase tracking-[0.08em] text-[var(--accent-red)]">
                What happens next
              </p>
              <ol className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                <li>
                  <strong className="text-[var(--text-ivory)]">1. Instant Reference ID:</strong>{" "}
                  Your inquiry is logged immediately with a tracked{" "}
                  <code className="text-[var(--text-ivory)]">SK-BR-</code> code.
                </li>
                <li>
                  <strong className="text-[var(--text-ivory)]">2. Strategic Review:</strong>{" "}
                  We review category fit, timeline, and creator requirements.
                </li>
                <li>
                  <strong className="text-[var(--text-ivory)]">3. Inquiry Notice:</strong>{" "}
                  Submitting a brief starts a conversation—it is not a binding
                  booking or guarantee of specific creator availability.
                </li>
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
