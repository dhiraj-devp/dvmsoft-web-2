export type ProjectFrameKind = "catalog" | "basket" | "card" | "route" | "board" | "nodes";

export function ProjectFrame({ kind }: { kind: ProjectFrameKind }) {
  if (kind === "catalog") return <CatalogFrame />;
  if (kind === "basket") return <BasketFrame />;
  if (kind === "card") return <CardFrame />;
  if (kind === "board") return <BoardFrame />;
  if (kind === "nodes") return <NodesFrame />;
  return <RouteFrame />;
}

function CatalogFrame() {
  const heights = ["68%", "100%", "46%", "82%"];
  return (
    <div className="absolute inset-0 flex flex-col gap-4 p-5" aria-hidden="true">
      <div className="grid min-h-0 flex-1 grid-cols-4 items-end gap-3">
        {heights.map((height) => (
          <div key={height} className="flex h-full flex-col justify-end gap-2">
            <div className="rounded-md mark" style={{ height }} />
            <div className="h-1.5 w-2/3 shrink-0 rounded-full mark-strong" />
          </div>
        ))}
      </div>
    </div>
  );
}

function BasketFrame() {
  return (
    <div className="absolute inset-0 flex flex-col p-5" aria-hidden="true">
      <ul className="space-y-4">
        {["w-4/5", "w-3/5", "w-2/3", "w-1/2"].map((width, index) => (
          <li key={width} className="flex items-center gap-3">
            <span
              className={`h-4 w-4 shrink-0 rounded ${index === 0 ? "mark-strong" : "border border-line"}`}
            />
            <span className={`h-2 rounded-full mark-strong ${width}`} />
            <span className="ml-auto h-2 w-8 rounded-full mark" />
          </li>
        ))}
      </ul>
    </div>
  );
}

function CardFrame() {
  return (
    <div className="absolute inset-0 grid place-items-center" aria-hidden="true">
      <div className="relative">
        <div className="absolute -inset-6 rounded-full border border-line" />
        <div className="absolute -inset-12 rounded-full border border-line" />
        <div className="relative w-44 rounded-2xl border border-line bg-surface p-4">
          <div className="h-8 w-8 rounded-full mark" />
          <div className="mt-4 h-2 w-24 rounded-full mark-strong" />
          <div className="mt-2 h-2 w-16 rounded-full mark" />
        </div>
      </div>
    </div>
  );
}

function RouteFrame() {
  return (
    <div className="absolute inset-0 grid grid-cols-[1fr_auto] gap-6 p-5" aria-hidden="true">
      <div>
        <div className="space-y-3">
          <div className="h-2.5 w-4/5 rounded-full mark-strong" />
          <div className="h-2.5 w-3/5 rounded-full mark" />
          <div className="h-2.5 w-2/3 rounded-full mark" />
          <div className="mt-6 h-9 w-28 rounded-full border border-line" />
        </div>
      </div>
      <div className="flex flex-col items-center py-1">
        <span className="h-2.5 w-2.5 rounded-full bg-accent" />
        <span className="my-1 w-px flex-1 bg-line" />
        <span className="h-2.5 w-2.5 rounded-full border-2 border-ink" />
      </div>
    </div>
  );
}

function BoardFrame() {
  return (
    <div className="absolute inset-0 grid grid-cols-3 gap-3 p-5" aria-hidden="true">
      {["h-3/5", "h-4/5", "h-2/3"].map((height, index) => (
        <div key={height} className="flex flex-col gap-2 rounded-xl border border-line p-3">
          <div className={`w-full rounded-md mark ${index === 1 ? "h-16" : "h-10"}`} />
          <div className="h-1.5 w-4/5 rounded-full mark-strong" />
          <div className="h-1.5 w-3/5 rounded-full mark" />
          <div className="mt-auto h-1.5 w-1/2 rounded-full mark" />
        </div>
      ))}
    </div>
  );
}

function NodesFrame() {
  return (
    <div className="absolute inset-0 grid place-items-center p-5" aria-hidden="true">
      <div className="relative h-36 w-full max-w-sm">
        <span className="absolute left-[12%] top-[18%] h-3 w-3 rounded-full bg-accent" />
        <span className="absolute left-[48%] top-[42%] h-3 w-3 rounded-full mark-strong" />
        <span className="absolute left-[78%] top-[22%] h-3 w-3 rounded-full border-2 border-ink" />
        <span className="absolute left-[28%] top-[72%] h-3 w-3 rounded-full mark" />
        <span className="absolute left-[68%] top-[68%] h-3 w-3 rounded-full mark-strong" />
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" fill="none">
          <path
            d="M14 22 48 44M48 44 78 26M48 44 30 74M48 44 70 70"
            stroke="currentColor"
            strokeWidth="1"
            className="text-[color:var(--line)]"
          />
        </svg>
      </div>
    </div>
  );
}
