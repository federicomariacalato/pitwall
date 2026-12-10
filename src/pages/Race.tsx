import { Outlet, useParams } from "react-router-dom";
import { useRaceResults } from "@/api/jolpica/hooks/useRaceResults";
import type { RaceWithResults } from "@/api/jolpica/types/results.types";
import { parseRound } from "@/api/jolpica/utils/round";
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
  const race = results.data;

  return (
    <div className="flex flex-col gap-6 md:gap-8">
      <h1 className="font-heading text-4xl leading-none font-bold tracking-wide uppercase md:text-6xl">
        {race?.raceName ?? "Race"}
      </h1>
      {round && <RaceTabs round={round} />}
      {race && <Outlet context={{ race } satisfies RaceOutletContext} />}
    </div>
  );
}
