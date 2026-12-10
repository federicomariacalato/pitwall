import type { Weather } from "../types/openf1.types";

export type Reading = {
  average: number;
  min: number;
  max: number;
};

export type WeatherSummary = {
  air?: Reading;
  track?: Reading;
  trackSeries: number[];
  humidity?: Reading;
  wind?: Reading;
  pressure?: Reading;
  rainReadings: number;
  readings: number;
};

function present(values: (number | null)[]): number[] {
  return values.filter((value): value is number => value !== null && Number.isFinite(value));
}

export function reading(values: number[]): Reading | undefined {
  if (values.length === 0) return undefined;
  return {
    average: values.reduce((sum, value) => sum + value, 0) / values.length,
    min: Math.min(...values),
    max: Math.max(...values),
  };
}

export function summarizeWeather(rows: Weather[]): WeatherSummary {
  const sorted = rows.toSorted((a, b) => a.date.localeCompare(b.date));
  const trackSeries = present(sorted.map((row) => row.track_temperature)).filter((value) => value !== 0);

  return {
    air: reading(present(sorted.map((row) => row.air_temperature))),
    track: reading(trackSeries),
    trackSeries,
    humidity: reading(present(sorted.map((row) => row.humidity))),
    wind: reading(present(sorted.map((row) => row.wind_speed))),
    pressure: reading(present(sorted.map((row) => row.pressure))),
    rainReadings: sorted.filter((row) => (row.rainfall ?? 0) > 0).length,
    readings: sorted.length,
  };
}
