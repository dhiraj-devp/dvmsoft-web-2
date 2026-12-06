export function Proof({ industries, stack }: { industries: string[]; stack: string[] }) {
  return (
    <section aria-label="Industries and technology" className="border-y border-line">
      <div className="shell py-8 md:py-10">
        <p className="max-w-4xl text-base leading-8 text-ink md:text-lg">
          {industries.join("  ·  ")}
        </p>
      </div>
      <div className="marquee overflow-hidden border-t border-line py-4">
        <div className="marquee-track flex w-max">
          <StackRow hidden={false} stack={stack} />
          <StackRow hidden stack={stack} />
        </div>
      </div>
    </section>
  );
}

function StackRow({ hidden, stack }: { hidden: boolean; stack: string[] }) {
  return (
    <ul
      className={`flex shrink-0 items-center ${hidden ? "marquee-clone" : ""}`}
      aria-hidden={hidden || undefined}
      aria-label={hidden ? undefined : "Technology stack"}
    >
      {stack.map((item) => (
        <li key={`${hidden ? "copy" : "live"}-${item}`} className="flex items-center">
          <span className="px-5 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            {item}
          </span>
          <span className="h-1 w-1 rounded-full bg-line" />
        </li>
      ))}
    </ul>
  );
}
