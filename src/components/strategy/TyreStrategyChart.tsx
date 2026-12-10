import type { RaceResult } from "@/api/jolpica/types/results.types";
import { driverCode, driverName } from "@/api/jolpica/utils/driverName";
import type { StintBar } from "@/api/openf1/utils/stints";
import { lapsLabel } from "@/api/jolpica/utils/raceOutcome";
import { cn } from "@/lib/utils";
import { LapAxis } from "./LapAxis";
import { tyres } from "./tyres";

export type StrategyRow = {
  result: RaceResult;
  stints: StintBar[];
};

const MIN_LABEL_LAPS = 6;

const rowGridClass = "grid grid-cols-[38px_minmax(0,1fr)] items-center gap-2.5 md:grid-cols-[28px_52px_minmax(0,1fr)] md:gap-3";

function stintText(stint: StintBar): string {
  const range = stint.lapStart === stint.lapEnd ? `lap ${stint.lapStart}` : `laps ${stint.lapStart}–${stint.lapEnd}`;
  return `${tyres[stint.compound].label}, ${range} (${lapsLabel(stint.laps)})`;
}

type TyreStrategyChartProps = {
  rows: StrategyRow[];
  totalLaps: number;
};

export function TyreStrategyChart({ rows, totalLaps }: TyreStrategyChartProps) {
  return (
    <div className="flex flex-col gap-2">
      <ol className="flex flex-col gap-2">
        {rows.map(({ result, stints }) => {
          const driven = stints.reduce((sum, stint) => sum + stint.laps, 0);
          return (
            <li key={result.Driver.driverId} className={rowGridClass}>
              <span className="font-heading text-lg font-bold text-muted-foreground max-md:hidden">
                {result.positionText}
              </span>
              <span className="font-heading text-lg font-bold tracking-[0.04em] md:text-xl">
                <span aria-hidden="true">{driverCode(result.Driver)}</span>
                <span className="sr-only">{driverName(result.Driver)}</span>
              </span>
              {stints.length === 0 ? (
                <span className="text-sm text-muted-foreground">No tyre data</span>
              ) : (
                <div className="flex h-[26px] gap-0.5 md:h-[30px]">
                  {stints.map((stint) => (
                    <div
                      key={stint.lapStart}
                      title={stintText(stint)}
                      className={cn(
                        "flex min-w-0 items-center justify-center rounded text-xs font-semibold text-background tabular-nums md:text-[13px]",
                        tyres[stint.compound].className,
                      )}
                      style={{ flex: `${stint.laps} 1 0` }}
                    >
                      <span aria-hidden="true">{stint.laps >= MIN_LABEL_LAPS ? stint.laps : ""}</span>
                      <span className="sr-only">{stintText(stint)}</span>
                    </div>
                  ))}
                  {driven < totalLaps && <div aria-hidden="true" style={{ flex: `${totalLaps - driven} 1 0` }} />}
                </div>
              )}
            </li>
          );
        })}
      </ol>
      <div className={rowGridClass}>
        <span className="max-md:hidden" />
        <span />
        <LapAxis totalLaps={totalLaps} />
      </div>
    </div>
  );
}
