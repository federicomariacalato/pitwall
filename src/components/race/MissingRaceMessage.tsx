import type { Race } from "@/api/jolpica/types/race.types";
import type { MissingRace } from "@/api/jolpica/utils/missingRace";
import { raceDay } from "@/api/jolpica/utils/weekendDates";
import { RaceMessage } from "./RaceMessage";

type MissingRaceMessageProps = {
  reason: MissingRace;
  scheduled?: Race;
};

export function MissingRaceMessage({ reason, scheduled }: MissingRaceMessageProps) {
  if (reason === "noRaceYet") {
    return (
      <RaceMessage title="No race yet">The first race of the season hasn't been run yet.</RaceMessage>
    );
  }

  if (reason === "notRun" && scheduled) {
    return (
      <RaceMessage title="Not run yet">
        The race is on {raceDay(scheduled.date)}. Results appear here once it's over.
      </RaceMessage>
    );
  }

  if (reason === "resultsPending") {
    return (
      <RaceMessage title="Results pending">
        The race has started, results appear here once they're published.
      </RaceMessage>
    );
  }

  if (reason === "notFound") {
    return <RaceMessage title="Race not found">This season has no race with that round.</RaceMessage>;
  }

  return <RaceMessage title="No results">There are no results for this race.</RaceMessage>;
}
