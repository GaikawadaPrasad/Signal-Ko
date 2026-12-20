import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { listPublicShowcaseCreators } from "@/lib/store";

export const metadata: Metadata = {
  title: "Creator Network",
  description:
    "Your voice, in the right rooms. Join the network and stay private by default.",
};

export const dynamic = "force-dynamic";

export default async function CreatorsPage() {
  const publicCreators = await listPublicShowcaseCreators();

  return (
    <div className="bg-[#080808] text-[#F4F0E8]">
      <PageHeader
        eyebrow="Creator Network"
        title="Your voice, in the right rooms."
        description="Join the network and be considered when a brand needs someone like you."
      >
        <Link href="/join-as-creator" className="sk-btn sk-btn-red">
          Join our creator network
          <span className="sk-ix" aria-hidden="true">
            ↗
          </span>
        </Link>
      </PageHeader>

      <section className="py-[clamp(56px,9vw,100px)]">
        <div className="mx-auto grid max-w-[var(--container-max)] grid-cols-1 gap-[clamp(24px,5vw,80px)] px-[clamp(18px,4vw,48px)] min-[801px]:grid-cols-[1fr_1.3fr]">
          <h2 className="m-0 font-display text-[clamp(30px,4.4vw,56px)] font-bold leading-[1.03]">
            What joining means
          </h2>
          <ul className="m-0 list-none border-b border-[rgba(244,240,232,0.14)] p-0">
            <li className="border-t border-[rgba(244,240,232,0.14)] py-[18px]">
              <b className="block font-display text-[1.12em] font-bold">
                Considered for relevant work
              </b>
              <span className="text-[rgba(244,240,232,0.78)]">
                We shortlist by niche, platform, location and audience.
              </span>
            </li>
            <li className="border-t border-[rgba(244,240,232,0.14)] py-[18px]">
              <b className="block font-display text-[1.12em] font-bold">
                You stay private by default
              </b>
              <span className="text-[rgba(244,240,232,0.78)]">
                Contact details and rates are never shown publicly.
              </span>
            </li>
            <li className="border-t border-[rgba(244,240,232,0.14)] py-[18px]">
              <b className="block font-display text-[1.12em] font-bold">
                You stay in control
              </b>
              <span className="text-[rgba(244,240,232,0.78)]">
                Ask us to update or delete your profile any time.
              </span>
            </li>
            <li className="border-t border-[rgba(244,240,232,0.14)] py-[18px]">
              <b className="block font-display text-[1.12em] font-bold">
                Open to every niche
              </b>
              <span className="text-[rgba(244,240,232,0.78)]">
                Technology, education, lifestyle, finance, beauty, business and
                more.
              </span>
            </li>
          </ul>
        </div>
      </section>

      <section className="pb-[clamp(56px,9vw,100px)]">
        <div className="mx-auto max-w-[var(--container-max)] px-[clamp(18px,4vw,48px)]">
          {publicCreators.length === 0 ? (
            <div className="border-l-2 border-[#EF4053] bg-[#0e0e10] p-7 sm:p-9">
              <p className="font-display text-xs font-semibold uppercase tracking-[0.12em] text-[#EF4053]">
                Public Roster Status
              </p>
              <h3 className="mt-2 font-display text-[clamp(20px,2.2vw,28px)] font-bold">
                Creator profiles remain private by default.
              </h3>
              <p className="mt-2 max-w-[60ch] text-[rgba(244,240,232,0.78)]">
                Creators appear here only after admin approval and separate
                opt-in showcase permission.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {publicCreators.map((creator) => (
                <article
                  key={creator.id}
                  className="border border-[rgba(244,240,232,0.14)] bg-[#101013] p-6"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#F4F0E8]">
                        {creator.full_name}
                      </h3>
                      <p className="mt-0.5 text-xs text-[rgba(244,240,232,0.6)]">
                        {creator.city_country}
                      </p>
                    </div>
                    <span className="border border-[rgba(239,64,83,0.4)] bg-[rgba(239,64,83,0.12)] px-2.5 py-0.5 font-display text-xs font-semibold text-[#EF4053]">
                      {creator.primary_niche}
                    </span>
                  </div>
                  <p className="mt-4 text-sm text-[rgba(244,240,232,0.78)]">
                    {creator.bio}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
