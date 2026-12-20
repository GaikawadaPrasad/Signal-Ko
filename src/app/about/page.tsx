import type { Metadata } from "next";
import Link from "next/link";
import { FounderJourneySection } from "@/components/FounderJourneySection";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "About",
  description:
    "Signal & Ko. is an influencer marketing and creator-partnership agency. Attention is easy. Influence is earned.",
};

export default function AboutPage() {
  return (
    <div className="bg-[#080808] text-[#F4F0E8]">
      <PageHeader title="Attention is easy. Influence is earned." />

      <section className="py-[clamp(56px,9vw,100px)]">
        <div className="mx-auto grid max-w-[var(--container-max)] grid-cols-1 gap-[clamp(24px,5vw,80px)] px-[clamp(18px,4vw,48px)] min-[801px]:grid-cols-[1fr_1.3fr]">
          <div>
            <h2 className="font-display text-[clamp(30px,4.6vw,60px)] font-bold leading-[1.02]">
              Why we exist
            </h2>
          </div>

          <div>
            <p className="max-w-[62ch] text-[rgba(244,240,232,0.82)]">
              Signal &amp; Ko. is an influencer marketing and creator-partnership
              agency. We believe the best campaigns begin with a real fit between
              a brand, a creator and an audience.
            </p>
            <p className="mt-4 max-w-[62ch] text-[rgba(244,240,232,0.82)]">
              We bring together strategy, creativity, communication and
              marketing to help brands build distinctive identities, connect
              with audiences and create meaningful market impact.
            </p>
            <p className="mt-6">
              <Link href="/#founder" className="sk-btn text-[#F4F0E8]">
                Read the founder’s story
                <span className="sk-ix" aria-hidden="true">
                  ↗
                </span>
              </Link>
            </p>

            <ul className="m-0 mt-10 list-none p-0">
              <li className="border-t border-[rgba(244,240,232,0.14)] py-[18px]">
                <b className="block font-display text-[1.15em] font-bold">
                  Mission
                </b>
                <span className="text-[rgba(244,240,232,0.78)]">
                  Bring brands and creators together for campaigns people
                  remember.
                </span>
              </li>
              <li className="border-t border-[rgba(244,240,232,0.14)] py-[18px]">
                <b className="block font-display text-[1.15em] font-bold">
                  Vision
                </b>
                <span className="text-[rgba(244,240,232,0.78)]">
                  A network where creators are respected and brands get honest
                  results.
                </span>
              </li>
              <li className="border-t border-[rgba(244,240,232,0.14)] py-[18px]">
                <b className="block font-display text-[1.15em] font-bold">
                  Values
                </b>
                <span className="text-[rgba(244,240,232,0.78)]">
                  Relevance, clarity and respect for creators’ data and time.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <FounderJourneySection />
    </div>
  );
}
