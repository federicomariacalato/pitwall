import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import type { Race } from "@/api/jolpica/types/race.types";
import type { RaceResult } from "@/api/jolpica/types/results.types";
import { daysUntilRace } from "@/api/jolpica/utils/daysUntilRace";
import { isRaceCompleted } from "@/api/jolpica/utils/isRaceCompleted";
import { joinUnique } from "@/api/jolpica/utils/sharedDrives";
import { sessionDateTime, sessionDay, sessionTime } from "@/api/jolpica/utils/sessionLabels";
import { daysLabel } from "@/lib/daysLabel";
import { teamColor } from "@/lib/teamColors";
import { cn } from "@/lib/utils";
import { raceGridClass } from "./raceGrid";
import { useSeason } from "@/hooks/useSeason";

export type WinnersStatus = "pending" | "error" | "success";

type RaceRowProps = {
  race: Race;
  winners?: RaceResult[];
  winnersStatus: WinnersStatus;
  isNext: boolean;
  now: Date;
};

type RaceOutcomeProps = RaceRowProps & {
  isCompleted: boolean;
};

function RaceOutcome({ race, winners, winnersStatus, isNext, now, isCompleted }: RaceOutcomeProps) {
  if (!isCompleted) {
    const label = daysLabel(daysUntilRace(race, now));

    if (isNext) {
      return (
        <span className="rounded-full bg-primary px-3 py-0.5 text-[13px] font-semibold text-primary-foreground">
          Next · {label}
        </span>
      );
    }

    return <span className="text-sm text-muted-foreground">{label}</span>;
  }

  if (winners && winners.length > 0) {
    return (
      <span className="flex min-w-0 items-center gap-2.5">
        <span
          aria-hidden="true"
          className="size-2.5 shrink-0 rounded-full"
          style={{ backgroundColor: teamColor(winners[0].Constructor.constructorId) }}
        />
        <span className="font-semibold">{joinUnique(winners.map((winner) => winner.Driver.familyName))}</span>
        <span className="truncate text-[13px] text-muted-foreground">
          {joinUnique(winners.map((winner) => winner.Constructor.name))}
        </span>
      </span>
    );
  }

  if (winnersStatus === "pending") {
    return <span aria-hidden="true" className="my-1 h-4 w-36 animate-pulse rounded bg-secondary" />;
  }

  if (winnersStatus === "success") {
    return <span className="text-sm text-muted-foreground">Result pending</span>;
  }

  return <span className="text-sm text-muted-foreground">—</span>;
}

type RaceRowFrameProps = {
  race: Race;
  isCompleted: boolean;
  isNext: boolean;
  children: ReactNode;
};

const rowClass = cn(
  "flex h-full flex-col gap-1.5 rounded-xl border border-border bg-card px-4 py-3.5",
  "lg:gap-4 lg:rounded-none lg:border-0 lg:bg-transparent lg:py-3",
  raceGridClass,
);

const nextRowClass = "border-primary/50 bg-primary/8 lg:bg-primary/8";

function RaceRowFrame({ race, isCompleted, isNext, children }: RaceRowFrameProps) {
  const { pathFor } = useSeason();

  if (!isCompleted) return <div className={cn(rowClass, isNext && nextRowClass)}>{children}</div>;

  return (
    <Link
      to={pathFor(`/race/${race.round}`)}
      className={cn(
        rowClass,
        "transition-colors hover:border-primary/60 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-none lg:hover:bg-secondary/60 lg:focus-visible:ring-inset",
      )}
    >
      {children}
    </Link>
  );
}

export function RaceRow(props: RaceRowProps) {
  const { race, isNext, now } = props;
  const time = sessionTime(race);
  const isCompleted = isRaceCompleted(race, now);
  const { circuitName, Location } = race.Circuit;

  return (
    <li>
      <RaceRowFrame race={race} isCompleted={isCompleted} isNext={isNext}>
        <span
          className={cn(
            "font-heading text-[13px] font-semibold tracking-[0.14em] text-muted-foreground uppercase lg:text-2xl lg:leading-none lg:font-bold lg:tracking-normal",
            !isCompleted && "lg:text-foreground",
            isNext && "text-primary lg:text-primary",
          )}
        >
          <span className="lg:hidden">Round </span>
          {race.round}
        </span>
        <span className="flex min-w-0 flex-col">
          <span className="font-heading text-[22px] leading-[1.1] font-bold tracking-wide uppercase lg:font-sans lg:text-[17px] lg:leading-normal lg:font-semibold lg:tracking-normal lg:normal-case">
            {race.raceName}
          </span>
          <span className="text-[13px] text-muted-foreground">
            {circuitName} · {Location.locality}, {Location.country}
          </span>
        </span>
        <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm lg:contents">
          <time dateTime={sessionDateTime(race)} className="contents">
            <span className="font-medium lg:text-base">{sessionDay(race)}</span>
            {time && (
              <span aria-hidden="true" className="text-muted-foreground lg:hidden">
                ·
              </span>
            )}
            <span className={cn("text-muted-foreground tabular-nums lg:text-base", !time && "max-lg:hidden")}>
              {time ?? (
                <>
                  <span aria-hidden="true">–</span>
                  <span className="sr-only">No start time</span>
                </>
              )}
            </span>
          </time>
          <span className="lg:min-h-px">
            {race.Sprint && (
              <span className="inline-block rounded-md border border-primary px-2 text-xs font-semibold tracking-[0.06em] text-primary uppercase">
                Sprint
              </span>
            )}
          </span>
        </span>
        <span className="flex min-w-0 pt-1 lg:pt-0">
          <RaceOutcome {...props} isCompleted={isCompleted} />
        </span>
      </RaceRowFrame>
    </li>
  );
}
