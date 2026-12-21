import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Signal & Ko. private-by-default creator data protection and brand inquiry privacy standards.",
};

export default function PrivacyPage() {
  return (
    <div className="bg-[#080808] text-[#F4F0E8]">
      <PageHeader title="Privacy policy">
        <span className="inline-block rounded-[2px] bg-[#D92B3F] px-[10px] py-[3px] font-display text-[11px] font-semibold text-white">
          Draft: needs legal review
        </span>
      </PageHeader>

      <section className="py-[clamp(40px,6vw,90px)]">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
          <ul className="m-0 max-w-[78ch] list-none p-0">
            <li className="border-t border-[rgba(244,240,232,0.14)] py-[18px]">
              <b className="block font-display text-[1.15em] font-medium">
                What we collect
              </b>
              <span className="text-[var(--text-secondary)]">
                Details you submit in forms: contact, social profiles, campaign
                briefs.
              </span>
            </li>
            <li className="border-t border-[rgba(244,240,232,0.14)] py-[18px]">
              <b className="block font-display text-[1.15em] font-medium">Why</b>
              <span className="text-[var(--text-secondary)]">
                To reply to you and match creators with campaigns.
              </span>
            </li>
            <li className="border-t border-[rgba(244,240,232,0.14)] py-[18px]">
              <b className="block font-display text-[1.15em] font-medium">
                Visibility
              </b>
              <span className="text-[var(--text-secondary)]">
                Creator profiles are private by default unless you give separate
                explicit permission. Phone numbers, email addresses, and rate
                expectations are never shown publicly.
              </span>
            </li>
            <li className="border-y border-[rgba(244,240,232,0.14)] py-[18px]">
              <b className="block font-display text-[1.15em] font-medium">
                Retention and your rights
              </b>
              <span className="text-[var(--text-secondary)]">
                Ask to access, correct, withdraw consent or delete your data.{" "}
              </span>
              <span className="ml-1 inline-block rounded-[2px] bg-[#D92B3F] px-[10px] py-[3px] font-display text-[11px] font-semibold text-white">
                Retention period and contact to be supplied
              </span>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
