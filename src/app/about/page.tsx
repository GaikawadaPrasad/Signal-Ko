import type { Metadata } from "next";
import Link from "next/link";
import { FounderJourneySection } from "@/components/FounderJourneySection";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "About",
  description:
    "Signal & Ko. is an influencer marketing and creator-partnership agency. Attention is easy. Influence is earned.",
};

const MISSION_ITEMS = [
  {
    title: "Mission",
    desc: "Bring brands and creators together for campaigns people remember.",
  },
  {
    title: "Vision",
    desc: "A network where creators are respected and brands get honest results.",
  },
  {
    title: "Values",
    desc: "Relevance, clarity and respect for creators’ data and time.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#080808] text-[#F4F0E8]">
      <PageHeader title="Attention is easy. Influence is earned." />

      <section className="py-[clamp(56px,9vw,100px)]">
        <div className="mx-auto grid max-w-[var(--container-max)] grid-cols-1 gap-[clamp(24px,5vw,80px)] px-[var(--container-pad)] min-[801px]:grid-cols-[1fr_1.3fr]">
          <h2 className="font-display text-[clamp(30px,4.6vw,60px)] font-semibold leading-[1.04]">
            Why we exist
          </h2>

          <div>
            <p className="max-w-[62ch] text-[var(--text-secondary)]">
              Signal &amp; Ko. is an influencer marketing and creator-partnership
              agency. We believe the best campaigns begin with a real fit between
              a brand, a creator and an audience.
            </p>
            <p className="mt-4 max-w-[62ch] text-[var(--text-secondary)]">
              We bring together strategy, creativity, communication and
              marketing to help brands build distinctive identities, connect
              with audiences and create meaningful market impact.
            </p>
            <p className="mt-6">
              <Link href="/#founder" className="sk-btn text-[#F4F0E8]">
                Read the founder’s story
              </Link>
            </p>

            <ul className="m-0 mt-10 list-none border-b border-[rgba(244,240,232,0.14)] p-0">
              {MISSION_ITEMS.map((item) => (
                <li
                  key={item.title}
                  className="sk-ledger-row border-t border-[rgba(244,240,232,0.14)] py-5 pl-4 pr-2"
                >
                  <b className="sk-ledger-title block font-display text-[1.15em] font-medium">
                    {item.title}
                  </b>
                  <span className="text-[var(--text-secondary)]">
                    {item.desc}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <FounderJourneySection />

      <section className="border-t border-[rgba(244,240,232,0.12)] bg-[#0c0c0e] py-[clamp(48px,7vw,92px)]">
        <div className="mx-auto grid max-w-[var(--container-max)] grid-cols-1 items-center gap-8 px-[var(--container-pad)] min-[861px]:grid-cols-2">
          <div>
            <p className="mb-2 font-display text-xs font-medium text-[#EF4053]">
              Where we work
            </p>
            <h2 className="font-display text-[clamp(26px,3.6vw,42px)] font-semibold leading-[1.08] text-[#F4F0E8]">
              Based in India. Open to the world.{" "}
              <span className="sk-italic-accent">Connected beyond borders.</span>
            </h2>
          </div>
          <div>
            <p className="text-base leading-relaxed text-[var(--text-secondary)]">
              We collaborate remotely with founders, product teams, and creators
              worldwide—keeping communication direct, timelines realistic, and
              campaigns grounded in measurable outcomes.
            </p>
            <Link href="/why" className="sk-btn mt-4">
              Explore Why Signal &amp; Ko.
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
