import { useOutletContext } from "react-router-dom";
import { useRaceSession } from "@/api/openf1/hooks/useRaceSession";
import { OPENF1_FIRST_SEASON } from "@/api/openf1/utils/raceSession";
import { QueryErrorState } from "@/components/QueryErrorState";
import { LapComparisonSection } from "@/components/laps/LapComparisonSection";
import { StrategyMessage } from "@/components/strategy/StrategyMessage";
import { WeatherSection } from "@/components/weather/WeatherSection";
import type { RaceOutletContext } from "./Race";

const pageClass = "flex flex-col gap-7 md:gap-8";

export function RaceLaps() {
  const { race } = useOutletContext<RaceOutletContext>();
  const { available, sessions, sessionKey, staleTime } = useRaceSession(race);

  if (!available) {
    return (
      <StrategyMessage title="Not available">
        Lap time and weather data starts from the {OPENF1_FIRST_SEASON} season.
      </StrategyMessage>
    );
  }

  if (sessions.error) {
    return <QueryErrorState error={sessions.error} refetch={sessions.refetch} />;
  }

  if (sessions.data && sessionKey === undefined) {
    return (
      <StrategyMessage title="Not available">
        OpenF1 has no lap time and weather data for this race yet.
      </StrategyMessage>
    );
  }

  return (
    <div className={pageClass}>
      <LapComparisonSection
        key={`${race.season}-${race.round}`}
        raceName={race.raceName}
        results={race.Results}
        sessionKey={sessionKey}
        staleTime={staleTime}
      />
      <WeatherSection sessionKey={sessionKey} staleTime={staleTime} />
    </div>
  );
}
