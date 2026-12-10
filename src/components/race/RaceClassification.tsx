import { useState } from "react";
import type { RaceResult } from "@/api/jolpica/types/results.types";
import { driverCode, driverName } from "@/api/jolpica/utils/driverName";
import { fastestLap } from "@/api/jolpica/utils/fastestLap";
import { PIT_LANE_GRID, positionsGained } from "@/api/jolpica/utils/positionsGained";
import { isClassified, resultGap, sawTheFlag } from "@/api/jolpica/utils/raceOutcome";
import { positionTextLabel } from "@/api/jolpica/utils/standingPositionLabel";
import {
  cellClass,
  firstCellClass,
  headCellClass,
  headRowClass,
  lastCellClass,
  positionClass,
  rowClass,
  tableFrameClass,
  teamDotClass,
} from "@/components/standings/standingsTable";
import { teamColor } from "@/lib/teamColors";
import { cn } from "@/lib/utils";
import { sectionTitleClass } from "./raceText";

function GridChange({ result }: { result: RaceResult }) {
  if (result.grid === PIT_LANE_GRID) {
    return <span className="text-muted-foreground">Pit lane</span>;
  }

  const gained = positionsGained(result);

  return (
    <span className="flex items-center gap-2">
      <span className="w-[22px] text-muted-foreground">{result.grid}</span>
      {gained !== undefined && (
        <span
          className={cn(
            "font-semibold",
            gained > 0 && "text-gain",
            gained < 0 && "text-destructive",
            gained === 0 && "text-muted-foreground",
          )}
        >
          {gained > 0 && <span className="sr-only">gained </span>}
          {gained < 0 && <span className="sr-only">lost </span>}
          {gained > 0 ? `▲ ${gained}` : gained < 0 ? `▼ ${-gained}` : "–"}
        </span>
      )}
    </span>
  );
}

const MOBILE_ROWS = 10;

type RaceClassificationProps = {
  results: RaceResult[];
};

export function RaceClassification({ results }: RaceClassificationProps) {
  const winnerLaps = results[0]?.laps ?? "0";
  const fastest = fastestLap(results);
  const [expanded, setExpanded] = useState(false);
  const collapsible = results.length > MOBILE_ROWS;

  return (
    <section className="flex flex-col gap-3 md:gap-4">
      <h2 className={sectionTitleClass}>Classification</h2>
      <div className={tableFrameClass}>
        <table className="w-full table-fixed border-collapse">
          <caption className="sr-only">Race classification</caption>
          <thead>
            <tr className={headRowClass}>
              <th scope="col" className={cn(headCellClass, firstCellClass, "w-11 md:w-16")}>
                Pos
              </th>
              <th scope="col" className={headCellClass}>
                Driver
              </th>
              <th scope="col" className={cn(headCellClass, "w-[18%] max-lg:hidden")}>
                Team
              </th>
              <th scope="col" className={cn(headCellClass, "w-24 max-md:hidden")}>
                Grid
              </th>
              <th scope="col" className={cn(headCellClass, "w-14 max-md:hidden")}>
                Laps
              </th>
              <th scope="col" className={cn(headCellClass, "w-24 max-md:text-right md:w-32")}>
                Time / gap
              </th>
              <th scope="col" className={cn(headCellClass, "w-28 max-lg:hidden")}>
                Fastest lap
              </th>
              <th scope="col" className={cn(headCellClass, lastCellClass, "w-12 text-right md:w-14")}>
                Pts
              </th>
            </tr>
          </thead>
          <tbody>
            {results.map((result, index) => {
              const classified = isClassified(result);
              const isFastest = result === fastest;

              return (
                <tr
                  key={`${result.position}-${result.Driver.driverId}`}
                  className={cn(rowClass, !expanded && index >= MOBILE_ROWS && "max-md:hidden")}
                >
                  <td
                    className={cn(
                      cellClass,
                      firstCellClass,
                      positionClass,
                      result.positionText === "1" && "text-primary",
                      !classified && "text-sm text-muted-foreground",
                    )}
                  >
                    {positionTextLabel(result.positionText)}
                  </td>
                  <th scope="row" className={cn(cellClass, "text-left font-normal")}>
                    <span className="flex min-w-0 items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className={teamDotClass}
                        style={{ backgroundColor: teamColor(result.Constructor.constructorId) }}
                      />
                      <span className="min-w-0 font-semibold">
                        <span className="md:hidden">{result.Driver.familyName}</span>
                        <span className="max-md:hidden">{driverName(result.Driver)}</span>
                      </span>
                      <span className="shrink-0 font-heading text-sm font-semibold tracking-[0.08em] text-muted-foreground">
                        {driverCode(result.Driver)}
                      </span>
                    </span>
                    <span className="hidden truncate pl-5 text-[13px] text-muted-foreground md:block lg:hidden">
                      {result.Constructor.name}
                    </span>
                  </th>
                  <td className={cn(cellClass, "max-lg:hidden")}>
                    <span className="block truncate text-sm text-muted-foreground">
                      {result.Constructor.name}
                    </span>
                  </td>
                  <td className={cn(cellClass, "text-sm tabular-nums max-md:hidden")}>
                    <GridChange result={result} />
                  </td>
                  <td className={cn(cellClass, "text-muted-foreground tabular-nums max-md:hidden")}>
                    {result.laps}
                  </td>
                  <td
                    className={cn(
                      cellClass,
                      "font-medium tabular-nums max-md:text-right max-md:text-[13px]",
                      !sawTheFlag(result) && "text-destructive",
                    )}
                  >
                    {resultGap(result, winnerLaps)}
                  </td>
                  <td
                    className={cn(
                      cellClass,
                      "text-sm tabular-nums max-lg:hidden",
                      isFastest ? "font-semibold text-fastest-lap" : "text-muted-foreground",
                    )}
                  >
                    {result.FastestLap?.Time.time ?? "–"}
                    {isFastest && <span className="sr-only"> (fastest lap of the race)</span>}
                  </td>
                  <td className={cn(cellClass, lastCellClass, "text-right font-semibold tabular-nums")}>
                    {Number(result.points) > 0 ? result.points : "–"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {collapsible && (
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded((value) => !value)}
          className="flex min-h-12 items-center justify-center rounded-[10px] bg-secondary font-semibold outline-none focus-visible:ring-3 focus-visible:ring-ring/50 md:hidden"
        >
          {expanded ? `Show the top ${MOBILE_ROWS}` : `Show all ${results.length} drivers`}
        </button>
      )}
      <p className="text-[13px] text-muted-foreground max-md:hidden">
        ▲ ▼ show positions gained or lost against the starting grid. The fastest lap of the race is in
        purple.
      </p>
    </section>
  );
}
