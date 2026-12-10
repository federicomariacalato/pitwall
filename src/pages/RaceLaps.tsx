import { useOutletContext } from "react-router-dom";
import { useRaceSession } from "@/api/openf1/hooks/useRaceSession";
import { LapComparisonSection } from "@/components/laps/LapComparisonSection";
import { WeatherSection } from "@/components/weather/WeatherSection";
import type { RaceOutletContext } from "./Race";

const pageClass = "flex flex-col gap-7 md:gap-8";

export function RaceLaps() {
  const { race } = useOutletContext<RaceOutletContext>();
  const { sessionKey, staleTime } = useRaceSession(race);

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
