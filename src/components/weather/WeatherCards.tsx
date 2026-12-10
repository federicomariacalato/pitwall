import type { WeatherSummary } from "@/api/openf1/utils/weatherSummary";
import { Sparkline } from "./Sparkline";
import { WeatherCard } from "./WeatherCard";
import { oneDecimal, rangeText, withUnit } from "./weatherText";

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
        shortLabel="Air"
        value={air ? withUnit(oneDecimal(air.average), "°C") : MISSING}
        detail={air && rangeText(air, "°C")}
      />
      <WeatherCard
        label="Track temperature"
        shortLabel="Track"
        value={track ? withUnit(oneDecimal(track.average), "°C") : MISSING}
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
        value={humidity ? withUnit(String(Math.round(humidity.average)), "%") : MISSING}
        detail={humidity && rangeText(humidity, "%")}
      />
      <WeatherCard
        label="Wind"
        value={wind ? withUnit(oneDecimal(wind.average), "m/s") : MISSING}
        detail={wind && `Gusts up to ${withUnit(oneDecimal(wind.max), "m/s")}`}
      />
      <WeatherCard
        label="Rain"
        className="max-md:col-span-2"
        value={rainReadings > 0 ? "Yes" : "None"}
        detail={pressure && `Air pressure ${withUnit(String(Math.round(pressure.average)), "hPa")}`}
      />
    </div>
  );
}
