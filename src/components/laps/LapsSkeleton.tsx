export function LapComparisonSkeleton() {
  return (
    <div role="status" aria-label="Loading lap times" className="flex flex-col gap-3 md:gap-5">
      <div className="h-65 animate-pulse rounded-lg bg-secondary md:h-90" />
      <div className="grid grid-cols-2 gap-2.5 md:grid-cols-4 md:gap-3">
        {Array.from({ length: 4 }, (_, index) => (
          <div key={index} className="h-16 animate-pulse rounded-[10px] bg-secondary" />
        ))}
      </div>
    </div>
  );
}

export function WeatherSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading weather"
      className="grid grid-cols-2 gap-2.5 md:grid-cols-[repeat(auto-fit,minmax(210px,1fr))] md:gap-4"
    >
      {Array.from({ length: 5 }, (_, index) => (
        <div key={index} className="h-24 animate-pulse rounded-xl bg-secondary md:h-32" />
      ))}
    </div>
  );
}
