import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "Cookie policy for Signal & Ko. outlining essential storage and consent-gated analytics.",
};

export default function CookiePolicyPage() {
  return (
    <div className="bg-[#080808] text-[#F4F0E8]">
      <PageHeader eyebrow="Legal Notice" title="Cookie Policy" />

      <section className="py-[clamp(40px,6vw,90px)]">
        <div className="mx-auto max-w-[740px] space-y-6 px-[var(--container-pad)] text-sm leading-relaxed text-[var(--text-secondary)]">
          <span className="inline-block rounded-full border border-[rgba(244,240,232,0.18)] bg-[#111116] px-3 py-1 font-display text-xs font-medium text-[#EF4053]">
            Draft pending legal review
          </span>
          <div>
            <h2 className="font-display text-xl font-semibold text-[#F4F0E8]">
              Essential Cookies &amp; Session Security
            </h2>
            <p className="mt-2">
              Signal &amp; Ko. uses strictly necessary cookies required for
              protected admin authentication sessions and secure form state.
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-semibold text-[#F4F0E8]">
              Analytics Preference
            </h2>
            <p className="mt-2">
              Optional analytics remain disabled unless explicit user consent is
              provided.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
