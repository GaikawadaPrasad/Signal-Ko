export function FounderJourneySection() {
  return (
    <section
      id="founder"
      aria-labelledby="founder-heading"
      className="border-t border-[rgba(244,240,232,0.12)] bg-[#080808] py-[clamp(64px,9vw,120px)]"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-[clamp(18px,4vw,48px)]">
        {/* Editorial Masthead */}
        <div className="mb-[clamp(28px,4vw,48px)] flex justify-between gap-4 border-b border-[rgba(244,240,232,0.12)] pb-[16px]">
          <p className="m-0 font-display text-[12px] font-semibold uppercase tracking-[0.12em] text-[#EF4053]">
            Signal &amp; Ko. / The Founder
          </p>
          <p className="m-0 font-display text-[12px] font-semibold uppercase tracking-[0.12em] text-[rgba(244,240,232,0.58)] tabular-nums">
            04 — Our story
          </p>
        </div>

        <h2
          id="founder-heading"
          className="mb-[0.28em] font-display text-[clamp(34px,5.4vw,72px)] font-bold uppercase leading-[1.02] tracking-[-0.025em] text-[#F4F0E8]"
        >
          My journey as founder.
        </h2>

        <p className="mb-[clamp(32px,4vw,56px)] max-w-[30ch] font-display text-[clamp(18px,2.3vw,28px)] font-semibold uppercase leading-[1.2] text-[#F4F0E8]">
          A big dream. <em className="not-italic text-[#EF4053]">A bold vision.</em>{" "}
          A journey still unfolding.
        </p>

        {/* Desktop: 3fr / 2fr with sticky portrait on right; Mobile: intro -> portrait -> rest */}
        <div className="grid grid-cols-1 gap-x-[clamp(28px,5vw,80px)] min-[861px]:grid-cols-[3fr_2fr] min-[861px]:grid-rows-[auto_1fr]">
          {/* Intro (left top) */}
          <div className="min-[861px]:col-start-1 min-[861px]:row-start-1">
            <p className="mb-[0.65em] font-display text-[clamp(22px,2.4vw,30px)] font-bold text-[#F4F0E8]">
              Hey, I’m <b className="text-[#F4F0E8]">Olpu Krishnaveni.</b>
            </p>
            <p className="max-w-[60ch] text-[clamp(16px,1.25vw,18.5px)] leading-[1.75] text-[rgba(244,240,232,0.82)]">
              21 years old. A B.Tech graduate. A girl from a middle-class
              background with dreams that have always been{" "}
              <em className="italic text-[#EF4053]">
                bigger than her circumstances.
              </em>
            </p>
            <p className="max-w-[60ch] text-[clamp(16px,1.25vw,18.5px)] leading-[1.75] text-[rgba(244,240,232,0.82)]">
              I didn’t start with a big team, a fancy office, or years of
              industry experience. I started with curiosity, ideas, a laptop, a
              lot of questions, and{" "}
              <em className="italic text-[#EF4053]">an unshakable belief</em>{" "}
              that I could build something of my own.
            </p>
            <p className="mt-[1.6em] font-display text-[12px] font-semibold uppercase tracking-[0.12em] text-[#EF4053] tabular-nums">
              01 / The beginning
            </p>
          </div>

          {/* Sticky Portrait Container — flat architectural surface, zero stock photos */}
          <figure
            aria-label="Founder portrait, photo to be added"
            className="my-4 mb-10 flex aspect-[4/5] w-full max-w-[400px] flex-col justify-between overflow-hidden rounded-[4px] border border-[rgba(244,240,232,0.14)] bg-[#101012] min-[861px]:col-start-2 min-[861px]:row-span-2 min-[861px]:row-start-1 min-[861px]:sticky min-[861px]:top-[96px] min-[861px]:my-0 min-[861px]:max-w-none"
          >
            <div className="flex items-center justify-between border-b border-[rgba(244,240,232,0.1)] px-5 py-3.5 text-[11px] font-display uppercase tracking-[0.12em] text-[rgba(244,240,232,0.52)]">
              <span>Portrait Frame</span>
              <span>Pending Upload</span>
            </div>
            <div className="px-6 text-center">
              <svg
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                aria-hidden="true"
                className="mx-auto mb-3 block text-[rgba(244,240,232,0.45)]"
              >
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <circle cx="9" cy="10" r="2" />
                <path d="M21 16l-5-5-8 8" />
              </svg>
              <p className="m-0 font-display text-[12px] font-semibold uppercase tracking-[0.12em] text-[rgba(244,240,232,0.68)]">
                Your Portrait
              </p>
              <p className="mt-1 text-xs text-[rgba(244,240,232,0.48)]">
                Dedicated editorial frame for Olpu Krishnaveni
              </p>
            </div>
            <figcaption className="flex items-center justify-between border-t border-[rgba(244,240,232,0.1)] px-5 py-3.5 text-xs text-[rgba(244,240,232,0.62)]">
              <span className="font-display font-medium text-[#F4F0E8]">
                Olpu Krishnaveni
              </span>
              <span>Founder</span>
            </figcaption>
          </figure>

          {/* Rest of Story (left bottom) */}
          <div className="min-[861px]:col-start-1 min-[861px]:row-start-2">
            <blockquote className="relative my-[clamp(28px,4vw,44px)] border-l-2 border-[#EF4053] bg-[#0e0e10] px-[clamp(20px,3vw,34px)] py-[clamp(20px,3vw,30px)]">
              <span className="mb-[10px] block font-display text-[11px] font-semibold uppercase tracking-[0.12em] text-[#EF4053]">
                A personal belief
              </span>
              <p className="m-0 max-w-none font-display text-[clamp(20px,2.6vw,32px)] font-semibold italic leading-[1.28] text-[#F4F0E8]">
                “Great brands aren’t just seen. They’re remembered.”
              </p>
            </blockquote>

            <p className="max-w-[60ch] text-[clamp(16px,1.25vw,18.5px)] leading-[1.75] text-[rgba(244,240,232,0.82)]">
              I’ve always been fascinated by how brands become more than just
              businesses. How an idea becomes a story. How a story creates
              influence. And how the right strategy can turn a brand into
              something people recognise, remember, and connect with.
            </p>
            <p className="max-w-[60ch] text-[clamp(16px,1.25vw,18.5px)] leading-[1.75] text-[rgba(244,240,232,0.82)]">
              That curiosity slowly became{" "}
              <em className="italic text-[#EF4053]">a bigger ambition.</em>
            </p>
            <p className="max-w-[60ch] text-[clamp(16px,1.25vw,18.5px)] leading-[1.75] text-[rgba(244,240,232,0.82)]">
              I began exploring the world of marketing, understanding audiences,
              studying brands, observing campaigns, connecting ideas, and
              thinking beyond what already existed. Every day became an
              opportunity to learn something, experiment with an idea, and get
              one step closer to the vision in my mind.
            </p>
            <p className="mt-[1.6em] font-display text-[12px] font-semibold uppercase tracking-[0.12em] text-[#EF4053] tabular-nums">
              02 / The idea
            </p>

            {/* WHAT I BELIEVE IN. — Clean editorial top-ruled columns (no rounded box clutter) */}
            <h3 className="mb-[24px] mt-[clamp(40px,6vw,64px)] border-t border-[rgba(244,240,232,0.12)] pt-[clamp(28px,4vw,44px)] font-display text-[clamp(20px,2.2vw,28px)] font-bold uppercase text-[#F4F0E8]">
              What I believe in.
            </h3>

            <div className="mb-2 grid grid-cols-1 gap-6 min-[701px]:grid-cols-3">
              {[
                { num: "01.", title: "Think Beyond the Ordinary." },
                { num: "02.", title: "Create With Purpose." },
                { num: "03.", title: "Build With Impact." },
              ].map((item) => (
                <div
                  key={item.num}
                  className="border-t-2 border-[rgba(244,240,232,0.2)] pt-4 transition-colors duration-150 hover:border-[#EF4053]"
                >
                  <b className="mb-2 block font-display text-[14px] font-bold text-[#EF4053] tabular-nums">
                    {item.num}
                  </b>
                  <span className="font-display text-[clamp(17px,1.5vw,19px)] font-semibold leading-[1.3] text-[#F4F0E8]">
                    {item.title}
                  </span>
                </div>
              ))}
            </div>

            {/* THE VISION BEHIND SIGNAL & KO. */}
            <h3 className="mb-[20px] mt-[clamp(40px,6vw,64px)] border-t border-[rgba(244,240,232,0.12)] pt-[clamp(28px,4vw,44px)] font-display text-[clamp(20px,2.2vw,28px)] font-bold uppercase text-[#F4F0E8]">
              The vision behind Signal &amp; Ko.
            </h3>

            <p className="max-w-[60ch] text-[clamp(16px,1.25vw,18.5px)] leading-[1.75] text-[rgba(244,240,232,0.82)]">
              That’s how <b className="text-[#F4F0E8]">Signal &amp; Ko.</b>{" "}
              began to take shape.
            </p>
            <p className="max-w-[60ch] text-[clamp(16px,1.25vw,18.5px)] leading-[1.75] text-[rgba(244,240,232,0.82)]">
              Not just as an agency, but as an opportunity to bring together
              creativity, strategy, culture, communication, and influence — and
              turn them into meaningful growth for businesses.
            </p>
            <p className="max-w-[60ch] text-[clamp(16px,1.25vw,18.5px)] leading-[1.75] text-[rgba(244,240,232,0.82)]">
              I believe every brand has a story worth telling. But not every
              story gets the attention it deserves. Sometimes, what a brand needs
              isn’t simply more marketing. It needs a sharper perspective, a
              stronger idea, and a strategy that understands people.
            </p>
            <p className="max-w-[60ch] text-[clamp(16px,1.25vw,18.5px)] leading-[1.75] text-[rgba(244,240,232,0.82)]">
              That’s the kind of thinking I want to bring to the table.
            </p>
            <p className="max-w-[60ch] text-[clamp(16px,1.25vw,18.5px)] leading-[1.75] text-[rgba(244,240,232,0.82)]">
              I’m still learning. Still experimenting. Still building. And I
              don’t pretend to have all the answers. But I bring something I
              deeply believe in: the willingness to think differently, work
              relentlessly, and turn ideas into action.
            </p>
            <p className="my-[1.2em] max-w-[36ch] font-display text-[clamp(19px,2vw,25px)] font-semibold leading-[1.4] text-[#F4F0E8]">
              I’m not here just to build an agency. I’m here to build a point of
              view, a creative force, and a company that makes brands{" "}
              <em className="italic text-[#EF4053]">impossible to ignore.</em>
            </p>
          </div>
        </div>

        {/* Closing Statement + Handwritten Signature */}
        <div className="mt-[clamp(40px,6vw,68px)] border-t border-[rgba(244,240,232,0.12)] pt-[clamp(28px,4vw,44px)]">
          <h2 className="mb-[0.35em] font-display text-[clamp(34px,6vw,84px)] font-bold uppercase leading-[1.02] tracking-[-0.025em] text-[#F4F0E8]">
            This is only the{" "}
            <em className="not-italic text-[#EF4053]">beginning.</em>
          </h2>
          <div>
            <div className="founder-sig my-[8px] mb-[6px]">
              Olpu Krishnaveni
            </div>
            <p className="m-0 font-display text-[15px] font-bold uppercase tracking-[0.08em] text-[#F4F0E8]">
              Olpu Krishnaveni
            </p>
            <p className="m-0 mt-1 font-display text-[13px] font-medium uppercase tracking-[0.1em] text-[rgba(244,240,232,0.58)]">
              Founder, Signal &amp; Ko.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
