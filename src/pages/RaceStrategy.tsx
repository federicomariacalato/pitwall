import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import { sessionStart } from "@/api/jolpica/utils/sessionStart";
import { useRaceSessions } from "@/api/openf1/hooks/useRaceSessions";
import { raceDataStaleTime } from "@/api/openf1/utils/raceDataStaleTime";
import { findRaceSessionKey, hasOpenF1Data, OPENF1_FIRST_SEASON } from "@/api/openf1/utils/raceSession";
import { QueryErrorState } from "@/components/QueryErrorState";
import { PositionsSection } from "@/components/strategy/PositionsSection";
import { StrategyMessage } from "@/components/strategy/StrategyMessage";
import { TyreStrategySection } from "@/components/strategy/TyreStrategySection";
import type { RaceOutletContext } from "./Race";

const pageClass = "flex flex-col gap-7 md:gap-8";

export function RaceStrategy() {
  const { race } = useOutletContext<RaceOutletContext>();
  const [now] = useState(() => new Date());
  const available = hasOpenF1Data(race.season);
  const sessions = useRaceSessions(race.season, available);
  const sessionKey = findRaceSessionKey(sessions.data ?? [], race.date);
  const staleTime = raceDataStaleTime(sessionStart(race), now);
  const results = race.Results;
  const totalLaps = Number(results[0]?.laps ?? 0);

  if (!available) {
    return (
      <StrategyMessage title="Not available">
        Tyre and position data starts from the {OPENF1_FIRST_SEASON} season.
      </StrategyMessage>
    );
  }

  if (sessions.error) {
    return <QueryErrorState error={sessions.error} refetch={sessions.refetch} />;
  }

  if (sessions.data && sessionKey === undefined) {
    return (
      <StrategyMessage title="Not available">
        OpenF1 has no tyre and position data for this race yet.
      </StrategyMessage>
    );
  }

  return (
    <div className={pageClass}>
      <TyreStrategySection
        results={results}
        sessionKey={sessionKey}
        staleTime={staleTime}
        totalLaps={totalLaps}
      />
      <PositionsSection
        raceName={race.raceName}
        results={results}
        sessionKey={sessionKey}
        staleTime={staleTime}
        totalLaps={totalLaps}
      />
    </div>
  );
}
