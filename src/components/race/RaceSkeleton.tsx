const ROWS = 10;

export function RaceSkeleton() {
  return (
    <div role="status" aria-label="Loading race results" className="flex flex-col gap-7 md:gap-8">
      <div className="grid grid-cols-2 gap-2.5 md:grid-cols-4 md:gap-4">
        {Array.from({ length: 4 }, (_, index) => (
          <div
            key={index}
            className="h-18 animate-pulse rounded-xl bg-secondary max-md:[&:nth-child(n+3)]:hidden md:h-24"
          />
        ))}
      </div>
      <div className="flex flex-col gap-2 md:max-w-[860px] md:flex-row md:items-end md:gap-4">
        <div className="h-16 animate-pulse rounded-[10px] bg-secondary md:h-50 md:flex-1" />
        <div className="h-16 animate-pulse rounded-[10px] bg-secondary md:h-60 md:flex-1" />
        <div className="h-16 animate-pulse rounded-[10px] bg-secondary md:h-44 md:flex-1" />
      </div>
      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="h-10 bg-secondary" />
        {Array.from({ length: ROWS }, (_, index) => (
          <div key={index} className="flex items-center gap-3.5 border-t border-border px-4 py-3 md:px-5">
            <div className="h-5 w-6 animate-pulse rounded bg-secondary" />
            <div className="h-4 flex-1 animate-pulse rounded bg-secondary" />
            <div className="h-4 w-16 animate-pulse rounded bg-secondary md:w-32" />
          </div>
        ))}
      </div>
    </div>
  );
}
