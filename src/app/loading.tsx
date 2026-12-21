export default function Loading() {
  return (
    <div
      aria-busy="true"
      aria-label="Loading page content"
      className="min-h-[70vh] bg-[#080808] py-[clamp(56px,8vw,110px)]"
    >
      <div className="mx-auto max-w-[var(--container-max)] space-y-10 px-[var(--container-pad)]">
        <div className="space-y-4 border-b border-[rgba(244,240,232,0.12)] pb-10">
          <div className="sk-skeleton h-3 w-28 rounded-[2px]" />
          <div className="sk-skeleton h-12 w-full max-w-[560px] rounded-[2px]" />
          <div className="sk-skeleton h-5 w-full max-w-[420px] rounded-[2px]" />
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="space-y-3 border-t border-[rgba(244,240,232,0.12)] pt-5"
            >
              <div className="sk-skeleton h-3 w-12 rounded-[2px]" />
              <div className="sk-skeleton h-7 w-3/4 rounded-[2px]" />
              <div className="sk-skeleton h-14 w-full rounded-[2px]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
