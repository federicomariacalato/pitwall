import { formatLapTime } from "@/lib/lapTime";
import { DriverSwatch } from "./DriverSwatch";
import type { ChartLine } from "./LapTimesChart";
import { timeKey, type LapTimeRow } from "./lapTimeRows";

type LapTimesTooltipProps = {
  active?: boolean;
  label?: number | string;
  payload?: readonly { payload?: LapTimeRow }[];
  lines: ChartLine[];
  threshold: number;
};

export function LapTimesTooltip({ active, label, payload, lines, threshold }: LapTimesTooltipProps) {
  const row = payload?.[0]?.payload;
  if (!active || !row) return null;

  return (
    <div className="flex min-w-40 flex-col gap-1 rounded-lg border border-border bg-popover px-3 py-2 text-sm shadow-lg shadow-black/40">
      <span className="font-heading text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">
        Lap {label}
      </span>
      <ul className="flex flex-col gap-0.5">
        {lines.map(({ driver, color, dashed, pitLaps }) => {
          const time = row[timeKey(driver.driverNumber)];
          const notes = [
            pitLaps.includes(row.lap) && "pit exit",
            typeof time === "number" && time > threshold && "slow",
          ].filter(Boolean);
          return (
            <li key={driver.driverNumber} className="flex items-center gap-2 tabular-nums">
              <DriverSwatch color={color} dashed={dashed} />
              <span className="w-22 truncate font-semibold">{driver.result.Driver.familyName}</span>
              <span>{typeof time === "number" ? formatLapTime(time) : "No time"}</span>
              {notes.length > 0 && <span className="text-xs text-muted-foreground">{notes.join(", ")}</span>}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
