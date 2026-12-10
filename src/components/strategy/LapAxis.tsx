import { lapTicks } from "./lapTicks";

type LapAxisProps = {
  totalLaps: number;
};

export function LapAxis({ totalLaps }: LapAxisProps) {
  const ticks = lapTicks(totalLaps, 10);

  return (
    <div aria-hidden="true" className="relative h-4 text-[11px] text-muted-foreground tabular-nums md:text-xs">
      {ticks.map((lap, index) => {
        const first = index === 0;
        const last = index === ticks.length - 1 && !first;
        return (
          <span
            key={lap}
            className={
              first
                ? "absolute left-0"
                : last
                  ? "absolute right-0"
                  : "absolute -translate-x-1/2 max-md:[&:nth-child(even)]:hidden"
            }
            style={first || last ? undefined : { left: `${((lap - 0.5) / totalLaps) * 100}%` }}
          >
            {first ? "Lap 1" : lap}
          </span>
        );
      })}
    </div>
  );
}
