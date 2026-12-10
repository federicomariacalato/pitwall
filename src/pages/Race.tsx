import { Outlet, useParams } from "react-router-dom";
import { useCalendar } from "@/api/jolpica/hooks/useCalendar";
import { useRaceResults } from "@/api/jolpica/hooks/useRaceResults";
import type { RaceWithResults } from "@/api/jolpica/types/results.types";
import { raceOfRound } from "@/api/jolpica/utils/raceOfRound";
import { parseRound } from "@/api/jolpica/utils/round";
import { RaceHeader } from "@/components/race/RaceHeader";
import { RaceTabs } from "@/components/race/RaceTabs";
import { useSeason } from "@/hooks/useSeason";

export type RaceOutletContext = {
  race: RaceWithResults;
};

export function Race() {
  const { season } = useSeason();
  const { round: param } = useParams();
  const round = parseRound(param);
  const results = useRaceResults(season, round);
  const calendar = useCalendar(season);
  const race = results.data;
  const scheduled = raceOfRound(calendar.data ?? [], race?.round);

  return (
    <div className="flex flex-col gap-7 md:gap-8">
      <RaceHeader race={scheduled ?? race} laps={race?.Results[0]?.laps} />
      {round && <RaceTabs round={round} />}
      {race && <Outlet context={{ race } satisfies RaceOutletContext} />}
    </div>
  );
}
