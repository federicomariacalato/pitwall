import type { Race } from "@/api/jolpica/types/race.types";
import type { RaceResult } from "@/api/jolpica/types/results.types";
import { RaceRow, type WinnersStatus } from "./RaceRow";

type RaceListProps = {
  races: Race[];
  winners: Map<string, RaceResult>;
  winnersStatus: WinnersStatus;
  nextRound?: string;
  now: Date;
};

export function RaceList({ races, winners, winnersStatus, nextRound, now }: RaceListProps) {
  return (
    <ol className="flex flex-col gap-2.5">
      {races.map((race) => (
        <RaceRow
          key={race.round}
          race={race}
          winner={winners.get(race.round)}
          winnersStatus={winnersStatus}
          isNext={race.round === nextRound}
          now={now}
        />
      ))}
    </ol>
  );
}
