import type { RaceResult } from "@/api/jolpica/types/results.types";
import { driverName } from "@/api/jolpica/utils/driverName";
import { podium, podiumSteps } from "@/api/jolpica/utils/podium";
import { resultGap } from "@/api/jolpica/utils/raceOutcome";
import { teamColor } from "@/lib/teamColors";
import { cn } from "@/lib/utils";
import { sectionTitleClass } from "./raceText";

const stepHeight: Record<string, string> = {
  "1": "h-40",
  "2": "h-30",
  "3": "h-23",
};

type PodiumDriverProps = {
  result: RaceResult;
  winnerLaps: string;
};

function PodiumDriver({ result, winnerLaps }: PodiumDriverProps) {
  return (
    <div className="flex min-w-0 flex-col gap-0.5">
      <span className="text-xl leading-tight font-semibold">{driverName(result.Driver)}</span>
      <span className="flex items-center gap-2 text-sm text-muted-foreground">
        <span
          aria-hidden="true"
          className="size-2.5 shrink-0 rounded-full"
          style={{ backgroundColor: teamColor(result.Constructor.constructorId) }}
        />
        {result.Constructor.name}
      </span>
      <span className="text-sm font-medium tabular-nums">{resultGap(result, winnerLaps)}</span>
    </div>
  );
}

type RacePodiumProps = {
  results: RaceResult[];
};

export function RacePodium({ results }: RacePodiumProps) {
  const winnerLaps = results[0]?.laps ?? "0";

  return (
    <section className="flex flex-col gap-3 md:gap-4">
      <h2 className={sectionTitleClass}>Podium</h2>
      <ol className="flex flex-col gap-2 md:hidden">
        {podium(results).map((result) => (
          <li
            key={`${result.position}-${result.Driver.driverId}`}
            className="flex min-h-16 items-center gap-3 rounded-[10px] border border-border bg-card px-3.5 py-3"
          >
            <span
              className={cn(
                "w-[22px] font-heading text-[32px] leading-none font-bold",
                result.position === "1" && "text-primary",
              )}
            >
              {result.position}
            </span>
            <span
              aria-hidden="true"
              className="size-2.5 shrink-0 rounded-full"
              style={{ backgroundColor: teamColor(result.Constructor.constructorId) }}
            />
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="font-semibold">{driverName(result.Driver)}</span>
              <span className="text-[13px] text-muted-foreground">{result.Constructor.name}</span>
            </span>
            <span className="text-sm font-medium tabular-nums">{resultGap(result, winnerLaps)}</span>
          </li>
        ))}
      </ol>
      <div className="grid max-w-[860px] grid-cols-3 items-end gap-4 max-md:hidden">
        {podiumSteps(results).map((step) => (
          <div key={step.position} className="flex min-w-0 flex-col">
            <div className="flex flex-col gap-3 px-1 pb-3">
              {step.results.map((result) => (
                <PodiumDriver key={result.Driver.driverId} result={result} winnerLaps={winnerLaps} />
              ))}
            </div>
            <div
              className={cn(
                "flex justify-center rounded-t-xl border border-border bg-card pt-3.5",
                stepHeight[step.position],
              )}
            >
              <span
                className={cn(
                  "font-heading text-[64px] leading-none font-bold",
                  step.position === "1" && "text-primary",
                )}
              >
                {step.position}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
