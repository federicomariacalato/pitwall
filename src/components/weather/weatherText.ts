import type { Reading, WeatherSummary } from "@/api/openf1/utils/weatherSummary";

export function oneDecimal(value: number): string {
  return value.toFixed(1);
}

export function withUnit(value: string, unit: string): string {
  return `${value}\u00a0${unit}`;
}

export function rangeText(reading: Reading, unit: string): string {
  return `Between ${oneDecimal(reading.min)} and ${withUnit(oneDecimal(reading.max), unit)}`;
}

export function rainText({ rainReadings, readings }: WeatherSummary): string {
  if (rainReadings === 0) return "Dry throughout.";
  return `Rain in ${Math.round((rainReadings / readings) * 100)} % of the readings.`;
}

export function sparklinePoints(values: number[], width: number, height: number, padding = 2): string {
  if (values.length < 2) return "";
  const min = Math.min(...values);
  const span = Math.max(...values) - min;
  const step = width / (values.length - 1);
  return values
    .map((value, index) => {
      const x = index * step;
      const y = span === 0 ? height / 2 : padding + (1 - (value - min) / span) * (height - 2 * padding);
      return `${Number(x.toFixed(1))},${Number(y.toFixed(1))}`;
    })
    .join(" ");
}

export function bucketAverages(values: number[], buckets: number): number[] {
  if (values.length <= buckets) return values;
  return Array.from({ length: buckets }, (_, index) => {
    const part = values.slice(
      Math.floor((index * values.length) / buckets),
      Math.floor(((index + 1) * values.length) / buckets),
    );
    return part.reduce((sum, value) => sum + value, 0) / part.length;
  });
}
