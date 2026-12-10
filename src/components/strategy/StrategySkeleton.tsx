const ROWS = 12;

export function TyreStrategySkeleton() {
  return (
    <div role="status" aria-label="Loading tyre strategy" className="flex flex-col gap-2">
      {Array.from({ length: ROWS }, (_, index) => (
        <div key={index} className="flex items-center gap-2.5 md:gap-3">
          <div className="h-5 w-9 animate-pulse rounded bg-secondary md:w-20" />
          <div className="h-[26px] flex-1 animate-pulse rounded bg-secondary md:h-[30px]" />
        </div>
      ))}
    </div>
  );
}

export function PositionsSkeleton() {
  return (
    <div role="status" aria-label="Loading positions lap by lap" className="flex flex-col gap-3 md:gap-5">
      <div className="h-65 animate-pulse rounded-lg bg-secondary md:h-98" />
      <div className="grid gap-2.5 md:grid-cols-3 md:gap-3">
        {Array.from({ length: 3 }, (_, index) => (
          <div key={index} className="h-16 animate-pulse rounded-[10px] bg-secondary" />
        ))}
      </div>
    </div>
  );
}
