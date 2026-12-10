import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import type { Race } from "@/api/jolpica/types/race.types";
import type { RaceResult } from "@/api/jolpica/types/results.types";
import { daysUntilRace } from "@/api/jolpica/utils/daysUntilRace";
import { isRaceCompleted } from "@/api/jolpica/utils/isRaceCompleted";
import { sessionStart } from "@/api/jolpica/utils/sessionStart";
import { raceDayFormat, raceTimeFormat } from "@/lib/dateFormat";
import { daysLabel } from "@/lib/daysLabel";
import { teamColor } from "@/lib/teamColors";
import { cn } from "@/lib/utils";

export type WinnersStatus = "pending" | "error" | "success";

type RaceRowProps = {
  race: Race;
  winner?: RaceResult;
  winnersStatus: WinnersStatus;
  isNext: boolean;
  now: Date;
};

function RaceOutcome({ race, winner, winnersStatus, isNext, now }: RaceRowProps) {
  if (!isRaceCompleted(race, now)) {
    const label = daysLabel(daysUntilRace(race, now));
    return <span className="text-sm text-muted-foreground">{isNext ? `Next · ${label}` : label}</span>;
  }

  if (winner) {
    return (
      <span className="flex min-w-0 items-center gap-2.5">
        <span
          aria-hidden="true"
          className="size-2.5 shrink-0 rounded-full"
          style={{ backgroundColor: teamColor(winner.Constructor.constructorId) }}
        />
        <span className="font-semibold">{winner.Driver.familyName}</span>
        <span className="truncate text-[13px] text-muted-foreground">{winner.Constructor.name}</span>
      </span>
    );
  }

  if (winnersStatus === "pending") {
    return <span aria-hidden="true" className="h-4 w-36 animate-pulse rounded bg-secondary" />;
  }

  if (winnersStatus === "success") {
    return <span className="text-sm text-muted-foreground">Result pending</span>;
  }

  return <span className="text-sm text-muted-foreground">—</span>;
}

type RaceRowFrameProps = {
  race: Race;
  isCompleted: boolean;
  children: ReactNode;
};

const rowClass = "flex flex-col gap-1 rounded-xl border border-border bg-card px-4 py-3.5";

function RaceRowFrame({ race, isCompleted, children }: RaceRowFrameProps) {
  if (!isCompleted) return <div className={rowClass}>{children}</div>;

  return (
    <Link
      to={`/race/${race.round}`}
      className={cn(rowClass, "transition-colors hover:border-primary/60 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none")}
    >
      {children}
    </Link>
  );
}

export function RaceRow(props: RaceRowProps) {
  const { race, now } = props;
  const startsAt = sessionStart(race);
  const { circuitName, Location } = race.Circuit;

  return (
    <li>
      <RaceRowFrame race={race} isCompleted={isRaceCompleted(race, now)}>
        <span className="font-heading text-[13px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
          Round {race.round}
        </span>
        <span className="font-semibold">{race.raceName}</span>
        <span className="text-[13px] text-muted-foreground">
          {circuitName} · {Location.locality}, {Location.country}
        </span>
        <span className="text-sm">
          <time dateTime={startsAt.toISOString()}>
            {raceDayFormat.format(startsAt)} · {raceTimeFormat.format(startsAt)}
          </time>
          {race.Sprint && <span className="ml-2 text-xs font-semibold text-primary uppercase">Sprint</span>}
        </span>
        <RaceOutcome {...props} />
      </RaceRowFrame>
    </li>
  );
}
