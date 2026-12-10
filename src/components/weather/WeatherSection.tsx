import { useMemo } from "react";
import { useWeather } from "@/api/openf1/hooks/useWeather";
import { summarizeWeather } from "@/api/openf1/utils/weatherSummary";
import { QueryErrorState } from "@/components/QueryErrorState";
import { sectionTitleClass } from "@/components/race/raceText";
import { WeatherSkeleton } from "@/components/laps/LapsSkeleton";
import { StrategyMessage } from "@/components/strategy/StrategyMessage";
import { WeatherCards } from "./WeatherCards";
import { rainText } from "./weatherText";

type WeatherSectionProps = {
  sessionKey: number | undefined;
  staleTime: number;
};

export function WeatherSection({ sessionKey, staleTime }: WeatherSectionProps) {
  const weather = useWeather(sessionKey, staleTime);
  const summary = useMemo(() => (weather.data ? summarizeWeather(weather.data) : undefined), [weather.data]);

  return (
    <section className="flex min-w-0 flex-col gap-3 md:gap-4">
      <div className="flex flex-col gap-1">
        <h2 className={sectionTitleClass}>Weather</h2>
        <p className="text-sm text-muted-foreground">
          Measured during the race session.{summary && summary.readings > 0 && ` ${rainText(summary)}`}
        </p>
      </div>
      {weather.error ? (
        <QueryErrorState error={weather.error} refetch={weather.refetch} />
      ) : !summary ? (
        <WeatherSkeleton />
      ) : summary.readings === 0 ? (
        <StrategyMessage title="No weather data">OpenF1 has no weather readings for this race yet.</StrategyMessage>
      ) : (
        <WeatherCards summary={summary} />
      )}
    </section>
  );
}
