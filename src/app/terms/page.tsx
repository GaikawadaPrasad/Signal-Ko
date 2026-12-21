import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Terms",
  description:
    "Terms governing brand campaign inquiries and creator network applications on Signal & Ko.",
};

export default function TermsPage() {
  return (
    <div className="bg-[#080808] text-[#F4F0E8]">
      <PageHeader title="Terms">
        <span className="inline-block rounded-[2px] bg-[#D92B3F] px-[10px] py-[3px] font-display text-[11px] font-semibold text-white">
          Draft: needs legal review
        </span>
      </PageHeader>

      <section className="py-[clamp(40px,6vw,90px)]">
        <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
          <ul className="m-0 max-w-[78ch] list-none p-0">
            <li className="border-t border-[rgba(244,240,232,0.14)] py-[18px]">
              <b className="block font-display text-[1.15em] font-medium">
                Using the site
              </b>
              <span className="text-[var(--text-secondary)]">
                Use it lawfully and give accurate information.
              </span>
            </li>
            <li className="border-t border-[rgba(244,240,232,0.14)] py-[18px]">
              <b className="block font-display text-[1.15em] font-medium">
                Submissions
              </b>
              <span className="text-[var(--text-secondary)]">
                A brand form is an inquiry, not a confirmed booking or guarantee
                of creator availability.
              </span>
            </li>
            <li className="border-y border-[rgba(244,240,232,0.14)] py-[18px]">
              <b className="block font-display text-[1.15em] font-medium">
                Creators
              </b>
              <span className="text-[var(--text-secondary)]">
                Joining the network does not guarantee work. Profiles remain
                private by default unless separately opted in after approval.
              </span>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
