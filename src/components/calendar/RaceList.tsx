import type { Race } from "@/api/jolpica/types/race.types";
import type { RaceResult } from "@/api/jolpica/types/results.types";
import { cn } from "@/lib/utils";
import { raceGridClass } from "./raceGrid";
import { RaceRow, type WinnersStatus } from "./RaceRow";

type RaceListProps = {
  races: Race[];
  winners: Map<string, RaceResult[]>;
  winnersStatus: WinnersStatus;
  nextRound?: string;
  now: Date;
};

const columns = ["Round", "Grand Prix", "Date", "Time", "Format", "Winner"];

export function RaceList({ races, winners, winnersStatus, nextRound, now }: RaceListProps) {
  return (
    <div className="lg:overflow-hidden lg:rounded-xl lg:border lg:border-border lg:bg-card">
      <div
        aria-hidden="true"
        className={cn(
          "hidden bg-secondary py-3 font-heading text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase",
          raceGridClass,
        )}
      >
        {columns.map((column) => (
          <span key={column}>{column}</span>
        ))}
      </div>
      <ol className="grid gap-2.5 md:grid-cols-2 md:gap-4 lg:grid-cols-1 lg:gap-0 lg:divide-y lg:divide-border">
        {races.map((race) => (
          <RaceRow
            key={race.round}
            race={race}
            winners={winners.get(race.round)}
            winnersStatus={winnersStatus}
            isNext={race.round === nextRound}
            now={now}
          />
        ))}
      </ol>
    </div>
  );
}
