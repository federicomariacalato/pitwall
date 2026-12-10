export function LapComparisonSkeleton() {
  return (
    <div role="status" aria-label="Loading lap times" className="flex flex-col gap-3 md:gap-5">
      <div className="h-65 animate-pulse rounded-lg bg-secondary md:h-90" />
      <div className="grid grid-cols-2 gap-2.5 md:gap-3 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="h-16 animate-pulse rounded-[10px] bg-secondary" />
        ))}
      </div>
    </div>
  );
}
