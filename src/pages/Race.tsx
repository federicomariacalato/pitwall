import { Suspense, useState } from "react";
import { Outlet, useLocation, useParams } from "react-router-dom";
import { useCalendar } from "@/api/jolpica/hooks/useCalendar";
import { useRaceResults } from "@/api/jolpica/hooks/useRaceResults";
import type { RaceWithResults } from "@/api/jolpica/types/results.types";
import { missingRace } from "@/api/jolpica/utils/missingRace";
import { raceOfRound } from "@/api/jolpica/utils/raceOfRound";
import { LAST_ROUND, parseRound } from "@/api/jolpica/utils/round";
import { ChartSkeleton } from "@/components/ChartSkeleton";
import { QueryErrorState } from "@/components/QueryErrorState";
import { MissingRaceMessage } from "@/components/race/MissingRaceMessage";
import { RaceHeader } from "@/components/race/RaceHeader";
import { RaceMessage } from "@/components/race/RaceMessage";
import { RaceSkeleton } from "@/components/race/RaceSkeleton";
import { RaceTabs } from "@/components/race/RaceTabs";
import { raceSectionLabel, raceSections } from "@/components/race/raceSections";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { useSeason } from "@/hooks/useSeason";
import { pageTitle } from "@/lib/pageTitle";

export type RaceOutletContext = {
  race: RaceWithResults;
};

const pageClass = "flex flex-col gap-7 md:gap-8";

export function Race() {
  const { season } = useSeason();
  const { round: param } = useParams();
  const [now] = useState(() => new Date());
  const round = parseRound(param);
  const results = useRaceResults(season, round);
  const calendar = useCalendar(season);
  const race = results.data;
  const scheduledRound = round === LAST_ROUND ? race?.round : round;
  const scheduled = raceOfRound(calendar.data ?? [], scheduledRound);
  const { pathname } = useLocation();
  const named = race ?? scheduled;
  const section = race ? raceSectionLabel(pathname) : undefined;
  useDocumentTitle(
    pageTitle(
      section === raceSections[0].label ? undefined : section,
      named ? `${named.raceName} ${named.season}` : round ? "Race" : "Race not found",
    ),
  );

  if (!round) {
    return (
      <div className={pageClass}>
        <RaceHeader />
        <RaceMessage title="Race not found">That address doesn't point to a race.</RaceMessage>
      </div>
    );
  }

  if (results.error) {
    return (
      <div className={pageClass}>
        <RaceHeader race={scheduled} />
        <QueryErrorState error={results.error} refetch={results.refetch} />
      </div>
    );
  }

  if (results.isPending || (!race && calendar.isPending)) {
    return (
      <div className={pageClass}>
        <RaceHeader race={scheduled} />
        <RaceSkeleton />
      </div>
    );
  }

  if (!race) {
    const reason = missingRace(round, scheduled, calendar.isSuccess, now);
    return (
      <div className={pageClass}>
        <RaceHeader race={scheduled} />
        <MissingRaceMessage reason={reason} scheduled={scheduled} />
      </div>
    );
  }

  return (
    <div className={pageClass}>
      <RaceHeader race={scheduled ?? race} laps={race.Results[0]?.laps} />
      <RaceTabs round={round} />
      <Suspense fallback={<ChartSkeleton className="h-65 md:h-98" />}>
        <Outlet context={{ race } satisfies RaceOutletContext} />
      </Suspense>
    </div>
  );
}
