import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "For Brands",
  description:
    "Be the brand they talk about. Tell us your goal and we will recommend creators, platforms and a plan.",
};

const STEPS = [
  {
    num: "01",
    title: "Send a brief",
    desc: "Share goals, audience and budget range.",
  },
  {
    num: "02",
    title: "We review",
    desc: "We reply with questions or ideas.",
  },
  {
    num: "03",
    title: "Match",
    desc: "We shortlist relevant creators.",
  },
  {
    num: "04",
    title: "Confirm",
    desc: "Scope, rates and timeline are agreed separately.",
  },
  {
    num: "05",
    title: "Launch",
    desc: "We coordinate and report.",
  },
];

export default function BrandsPage() {
  return (
    <div className="bg-[#080808] text-[#F4F0E8]">
      <PageHeader
        eyebrow="For Brands"
        title="Be the brand they talk about."
        description="Tell us your goal. We will recommend creators, platforms and a plan."
      >
        <Link href="/start-a-campaign" className="sk-btn sk-btn-red">
          Start a campaign
          <span className="sk-ix" aria-hidden="true">
            ↗
          </span>
        </Link>
      </PageHeader>

      <section className="py-[clamp(56px,9vw,112px)]">
        <div className="mx-auto max-w-[var(--container-max)] px-[clamp(18px,4vw,48px)]">
          <h2 className="mb-[clamp(24px,4vw,40px)] font-display text-[clamp(30px,4.4vw,56px)] font-bold leading-[1.03]">
            How it works
          </h2>
          <div className="grid grid-cols-1 gap-8 border-t border-[rgba(244,240,232,0.14)] pt-8 min-[801px]:grid-cols-5">
            {STEPS.map((s) => (
              <div key={s.num}>
                <span className="mb-3 block font-display text-xs font-bold text-[#EF4053] tabular-nums">
                  {s.num}
                </span>
                <h3 className="mb-2 font-display text-[clamp(20px,2vw,24px)] font-bold">
                  {s.title}
                </h3>
                <p className="m-0 text-sm leading-relaxed text-[rgba(244,240,232,0.76)]">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
