type StandingsSkeletonProps = {
  rows: number;
  label: string;
};

export function StandingsSkeleton({ rows, label }: StandingsSkeletonProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className="overflow-hidden rounded-xl border border-border bg-card"
    >
      <div className="h-10 bg-secondary" />
      {Array.from({ length: rows }, (_, index) => (
        <div
          key={index}
          className="flex items-center gap-3.5 border-t border-border px-4 py-3 md:px-5"
        >
          <div className="h-5 w-6 animate-pulse rounded bg-secondary" />
          <div className="h-4 flex-1 animate-pulse rounded bg-secondary" />
          <div className="h-4 w-16 animate-pulse rounded bg-secondary md:w-32" />
        </div>
      ))}
    </div>
  );
}
