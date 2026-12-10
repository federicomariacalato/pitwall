import type { WeatherSummary } from "@/api/openf1/utils/weatherSummary";
import { Sparkline } from "./Sparkline";
import { WeatherCard } from "./WeatherCard";
import { oneDecimal, rangeText } from "./weatherText";

type WeatherCardsProps = {
  summary: WeatherSummary;
};

const MISSING = "–";

export function WeatherCards({ summary }: WeatherCardsProps) {
  const { air, track, trackSeries, humidity, wind, pressure, rainReadings } = summary;

  return (
    <div className="grid grid-cols-2 gap-2.5 md:grid-cols-[repeat(auto-fit,minmax(210px,1fr))] md:gap-4">
      <WeatherCard
        label="Air temperature"
        value={air ? `${oneDecimal(air.average)} °C` : MISSING}
        detail={air && rangeText(air, "°C")}
      />
      <WeatherCard
        label="Track temperature"
        value={track ? `${oneDecimal(track.average)} °C` : MISSING}
        detail={track && rangeText(track, "°C")}
      >
        {track && (
          <Sparkline
            values={trackSeries}
            label={`Track temperature over the session, from ${Math.round(trackSeries[0])} to ${Math.round(trackSeries[trackSeries.length - 1])} degrees`}
          />
        )}
      </WeatherCard>
      <WeatherCard
        label="Humidity"
        value={humidity ? `${Math.round(humidity.average)} %` : MISSING}
        detail={humidity && rangeText(humidity, "%")}
      />
      <WeatherCard
        label="Wind"
        value={wind ? `${oneDecimal(wind.average)} m/s` : MISSING}
        detail={wind && `Gusts up to ${oneDecimal(wind.max)} m/s`}
      />
      <WeatherCard
        label="Rain"
        value={rainReadings > 0 ? "Yes" : "None"}
        detail={pressure && `Air pressure ${Math.round(pressure.average)} hPa`}
      />
    </div>
  );
}
