import type { ReactNode } from "react";
import type { RaceResult } from "@/api/jolpica/types/results.types";
import { driverName } from "@/api/jolpica/utils/driverName";
import { fastestLap } from "@/api/jolpica/utils/fastestLap";
import { lapsLabel, retirements } from "@/api/jolpica/utils/raceOutcome";
import { joinUnique, raceWinners, uniqueDrivers } from "@/api/jolpica/utils/sharedDrives";
import { cn } from "@/lib/utils";
import { labelClass } from "./raceText";

type SummaryCardProps = {
  label: string;
  value: ReactNode;
  detail: ReactNode;
  className?: string;
  valueClassName?: string;
};

function SummaryCard({ label, value, detail, className, valueClassName }: SummaryCardProps) {
  return (
    <div
      className={cn(
        "flex min-w-0 flex-col gap-1 rounded-xl border border-border bg-card px-3.5 py-3 md:px-5 md:py-4",
        className,
      )}
    >
      <span className={labelClass}>{label}</span>
      <span className={cn("text-lg font-semibold md:text-xl", valueClassName)}>{value}</span>
      <span className="line-clamp-2 text-sm text-muted-foreground max-md:hidden">{detail}</span>
    </div>
  );
}

type RaceSummaryProps = {
  results: RaceResult[];
};

export function RaceSummary({ results }: RaceSummaryProps) {
  const winner = results[0];
  const winners = raceWinners(results);
  const fastest = fastestLap(results);
  const retired = uniqueDrivers(retirements(results));
  const drivers = uniqueDrivers(results);

  return (
    <div className="grid grid-cols-2 gap-2.5 md:grid-cols-[repeat(auto-fit,minmax(200px,1fr))] md:gap-4">
      {winner && (
        <SummaryCard
          label="Winner"
          value={joinUnique(winners.map((shared) => driverName(shared.Driver)))}
          detail={`${joinUnique(winners.map((shared) => shared.Constructor.name))}${winner.grid === "1" ? " · from pole" : ""}`}
          className="max-md:hidden"
        />
      )}
      <SummaryCard
        label="Race time"
        value={winner?.Time?.time ?? "–"}
        detail={winner ? lapsLabel(Number(winner.laps)) : ""}
        valueClassName="tabular-nums"
      />
      <SummaryCard
        label="Fastest lap"
        value={fastest?.FastestLap?.Time.time ?? "–"}
        detail={
          fastest
            ? `${driverName(fastest.Driver)} · ${fastest.Constructor.name}`
            : "Not recorded for this race"
        }
        valueClassName={cn("tabular-nums", fastest && "text-fastest-lap")}
      />
      <SummaryCard
        label="Retirements"
        value={`${retired.length} of ${drivers.length}`}
        detail={
          retired.length > 0
            ? retired.map((result) => result.Driver.familyName).join(", ")
            : "Every car saw the flag"
        }
        className="max-md:hidden"
      />
    </div>
  );
}
