import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { WORK_PLACEHOLDERS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Real work, shown when it's ready. We only publish approved campaigns with verified results.",
};

export default function WorkPage() {
  return (
    <div className="bg-[#080808] text-[#F4F0E8]">
      <PageHeader
        eyebrow="Selected Work"
        title="Real work, shown when it’s ready."
        description="We only publish approved campaigns with verified results. Below is our structured case study format until real client campaigns are approved for release."
      />

      <section className="py-[clamp(40px,6vw,90px)]">
        <div className="mx-auto max-w-[var(--container-max)] px-[clamp(18px,4vw,48px)]">
          <div className="mb-12 border-l-2 border-[#EF4053] bg-[#0e0e10] p-6 sm:p-8">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#EF4053]">
              Case Study Standard — Zero Fabricated Proof
            </p>
            <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-[rgba(244,240,232,0.8)]">
              Every published campaign records verified client context,
              industry, objective, channels, creator deliverables, and real
              outcomes—never invented logos or synthetic numbers.
            </p>
          </div>

          <ul className="m-0 list-none border-b border-[rgba(244,240,232,0.14)] p-0">
            {WORK_PLACEHOLDERS.map((work) => (
              <li
                key={work.id}
                className="grid gap-4 border-t border-[rgba(244,240,232,0.14)] py-7 sm:grid-cols-12 sm:items-center"
              >
                <span className="font-display text-xs font-semibold text-[#EF4053] tabular-nums sm:col-span-1">
                  {work.index}
                </span>
                <div className="sm:col-span-5">
                  <b className="block font-display text-lg font-bold text-[#F4F0E8]">
                    {work.title}
                  </b>
                  <span className="text-sm text-[rgba(244,240,232,0.72)]">
                    {work.industry}
                  </span>
                </div>
                <p className="m-0 text-sm text-[rgba(244,240,232,0.78)] sm:col-span-4">
                  {work.objective}
                </p>
                <div className="sm:col-span-2 sm:text-right">
                  <span className="inline-block border border-[rgba(244,240,232,0.22)] px-2.5 py-1 font-display text-[11px] uppercase tracking-[0.08em] text-[rgba(244,240,232,0.7)]">
                    Pending Data
                  </span>
                </div>
              </li>
            ))}
          </ul>

          <p className="mt-10">
            <Link href="/start-a-campaign" className="sk-btn sk-btn-red">
              Start a campaign
              <span className="sk-ix" aria-hidden="true">
                ↗
              </span>
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
