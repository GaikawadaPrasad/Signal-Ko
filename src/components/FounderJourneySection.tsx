import { MaskReveal } from "@/components/MaskReveal";

export function FounderJourneySection() {
  return (
    <section
      id="founder"
      aria-labelledby="founder-heading"
      className="border-t border-[rgba(244,240,232,0.12)] bg-[#080808] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-pad)]">
        {/* Editorial Masthead */}
        <div className="mb-6 flex justify-between gap-4 border-b border-[rgba(244,240,232,0.12)] pb-3">
          <p className="m-0 font-display text-xs font-medium text-[#EF4053]">
            Signal &amp; Ko. / The Founder
          </p>
          <p className="m-0 font-display text-xs font-medium text-[var(--text-muted)] tabular-nums">
            Our story
          </p>
        </div>

        <h2
          id="founder-heading"
          className="mb-2 font-display text-[clamp(32px,5vw,64px)] font-semibold leading-[1.04] tracking-[-0.025em] text-[#F4F0E8]"
        >
          My journey as founder.
        </h2>

        <p className="mb-8 max-w-[34ch] font-display text-[clamp(17px,2vw,24px)] font-medium leading-[1.25] text-[#F4F0E8]">
          A big dream. <span className="text-[#EF4053]">A bold vision.</span> A
          journey still unfolding.
        </p>

        {/* Top Split: Narrative Left + Static Portrait & Signature Right (no sticky scroll tracking) */}
        <div className="grid grid-cols-1 items-start gap-8 min-[861px]:grid-cols-[1.2fr_0.8fr] min-[861px]:gap-10">
          <div>
            <h3 className="mb-3 font-display text-[clamp(22px,2.3vw,28px)] font-semibold leading-tight text-[#F4F0E8]">
              Hey, I’m Olpu Krishnaveni.
            </h3>
            <p className="max-w-[64ch] text-[clamp(15px,1.15vw,17px)] leading-[1.7] text-[var(--text-secondary)]">
              21 years old. A B.Tech graduate. A girl from a middle-class
              background with dreams that have always been{" "}
              <span className="font-medium text-[#EF4053]">
                bigger than her circumstances.
              </span>
            </p>
            <p className="mt-3 max-w-[64ch] text-[clamp(15px,1.15vw,17px)] leading-[1.7] text-[var(--text-secondary)]">
              I didn’t start with a big team, a fancy office, or years of
              industry experience. I started with curiosity, ideas, a laptop, a
              lot of questions, and{" "}
              <span className="font-medium text-[#EF4053]">
                an unshakable belief
              </span>{" "}
              that I could build something of my own.
            </p>
            <p className="mt-5 mb-0 font-display text-xs font-medium text-[#EF4053]">
              The beginning
            </p>

            <blockquote className="my-6 rounded-xl border border-[rgba(244,240,232,0.12)] border-l-2 border-l-[#EF4053] bg-[#111114] p-6">
              <span className="mb-2 block font-display text-xs font-medium text-[#EF4053]">
                A personal belief
              </span>
              <p className="m-0 max-w-none font-display text-[clamp(20px,2.2vw,28px)] font-medium leading-[1.3] text-[#F4F0E8]">
                “Great brands aren’t just seen. They’re remembered.”
              </p>
            </blockquote>

            <p className="max-w-[64ch] text-[clamp(15px,1.15vw,17px)] leading-[1.7] text-[var(--text-secondary)]">
              I’ve always been fascinated by how brands become more than just
              businesses. How an idea becomes a story. How a story creates
              influence. And how the right strategy can turn a brand into
              something people recognise, remember, and connect with.
            </p>
            <p className="mt-3 max-w-[64ch] text-[clamp(15px,1.15vw,17px)] leading-[1.7] text-[var(--text-secondary)]">
              That curiosity slowly became{" "}
              <span className="font-medium text-[#EF4053]">
                a bigger ambition.
              </span>
            </p>
            <p className="mt-3 max-w-[64ch] text-[clamp(15px,1.15vw,17px)] leading-[1.7] text-[var(--text-secondary)]">
              I began exploring the world of marketing, understanding audiences,
              studying brands, observing campaigns, connecting ideas, and
              thinking beyond what already existed. Every day became an
              opportunity to learn something, experiment with an idea, and get
              one step closer to the vision in my mind.
            </p>
            <p className="mt-5 mb-0 font-display text-xs font-medium text-[#EF4053]">
              The idea
            </p>
          </div>

          {/* Static Portrait Placeholder Card + Handwritten Signature */}
          <div className="w-full max-w-[420px] min-[861px]:justify-self-end">
            <figure
              aria-label="Founder portrait, photo to be added"
              className="m-0 grid aspect-[4/5] w-full place-items-center overflow-hidden rounded-xl border border-[rgba(244,240,232,0.12)] bg-[#141416] p-6 text-center"
            >
              <div className="flex flex-col items-center gap-2 text-[var(--text-muted)]">
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                  className="mb-1 opacity-75"
                >
                  <rect x="3" y="3" width="18" height="18" rx="3" />
                  <circle cx="9" cy="10" r="2" />
                  <path d="M21 16l-5-5-8 8" />
                </svg>
                <span className="font-display text-xs font-medium text-[var(--text-secondary)]">
                  Founder portrait
                </span>
                <small className="text-xs text-[var(--text-muted)]">
                  Photo coming soon
                </small>
              </div>
            </figure>

            <div className="mt-5">
              <div className="founder-sig my-1">Olpu Krishnaveni</div>
              <p className="m-0 mt-1 font-display text-sm font-medium text-[#F4F0E8]">
                Olpu Krishnaveni
              </p>
              <p className="m-0 mt-0.5 text-xs text-[var(--text-muted)]">
                Founder, Signal &amp; Ko.
              </p>
            </div>
          </div>
        </div>

        {/* What I believe in (full width below portrait row — zero empty column void) */}
        <div className="mt-10 border-t border-[rgba(244,240,232,0.12)] pt-8">
          <h3 className="mb-5 font-display text-[clamp(20px,2.2vw,26px)] font-semibold text-[#F4F0E8]">
            What I believe in.
          </h3>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              "Think Beyond the Ordinary.",
              "Create With Purpose.",
              "Build With Impact.",
            ].map((title) => (
              <div
                key={title}
                className="border-t border-[rgba(244,240,232,0.12)] pt-4"
              >
                <span className="font-display text-base font-medium leading-[1.35] text-[#F4F0E8]">
                  {title}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* The vision behind Signal & Ko. */}
        <div className="mt-10 grid grid-cols-1 items-start gap-8 border-t border-[rgba(244,240,232,0.12)] pt-8 min-[861px]:grid-cols-[1fr_1.45fr]">
          <div>
            <h3 className="m-0 font-display text-[clamp(20px,2.2vw,26px)] font-semibold text-[#F4F0E8]">
              The vision behind Signal &amp; Ko.
            </h3>
            <p className="mt-5 mb-0 max-w-[34ch] font-display text-[clamp(18px,1.8vw,22px)] font-medium leading-[1.4] text-[#F4F0E8]">
              I’m not here just to build an agency. I’m here to build a point of
              view, a creative force, and a company that makes brands{" "}
              <span className="text-[#EF4053]">impossible to ignore.</span>
            </p>
          </div>

          <div className="space-y-3 text-[clamp(15px,1.15vw,17px)] leading-[1.7] text-[var(--text-secondary)]">
            <p className="m-0 max-w-[66ch]">
              That’s how{" "}
              <span className="font-medium text-[#F4F0E8]">Signal &amp; Ko.</span>{" "}
              began to take shape.
            </p>
            <p className="m-0 max-w-[66ch]">
              Not just as an agency, but as an opportunity to bring together
              creativity, strategy, culture, communication, and influence — and
              turn them into meaningful growth for businesses.
            </p>
            <p className="m-0 max-w-[66ch]">
              I believe every brand has a story worth telling. But not every
              story gets the attention it deserves. Sometimes, what a brand needs
              isn’t simply more marketing. It needs a sharper perspective, a
              stronger idea, and a strategy that understands people.
            </p>
            <p className="m-0 max-w-[66ch]">
              That’s the kind of thinking I want to bring to the table.
            </p>
            <p className="m-0 max-w-[66ch]">
              I’m still learning. Still experimenting. Still building. And I
              don’t pretend to have all the answers. But I bring something I
              deeply believe in: the willingness to think differently, work
              relentlessly, and turn ideas into action.
            </p>
          </div>
        </div>

        {/* Closing Statement */}
        <div className="mt-10 border-t border-[rgba(244,240,232,0.12)] pt-8">
          <MaskReveal>
            <h2 className="m-0 font-display text-[clamp(32px,5.2vw,68px)] font-semibold leading-[1.04] tracking-[-0.025em] text-[#F4F0E8]">
              This is only the{" "}
              <span className="text-[#EF4053]">beginning.</span>
            </h2>
          </MaskReveal>
        </div>
      </div>
    </section>
  );
}
