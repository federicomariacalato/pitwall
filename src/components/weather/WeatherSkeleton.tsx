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
