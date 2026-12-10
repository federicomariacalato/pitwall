import type { Lap, PitStop } from "../types/openf1.types";

export type LapTime = {
  lap: number;
  duration: number | null;
};

const SLOW_LAP_RATIO = 1.07;
const STRETCH_LAPS = 5;

export function driverLapTimes(laps: Lap[], driverNumber: number, lastLap: number): LapTime[] {
  return laps
    .filter((lap) => lap.driver_number === driverNumber && lap.lap_number <= lastLap)
    .map((lap) => ({ lap: lap.lap_number, duration: lap.lap_duration }))
    .sort((a, b) => a.lap - b.lap);
}

export function lapDurations(times: LapTime[]): number[] {
  return times.flatMap(({ duration }) => (duration === null ? [] : [duration]));
}

export function median(values: number[]): number | undefined {
  if (values.length === 0) return undefined;
  const sorted = values.toSorted((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 1 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
}

function slowestStretch(times: LapTime[]): number {
  let slowest = 0;
  for (const { lap } of times) {
    const stretch = lapDurations(times.filter((time) => Math.abs(time.lap - lap) <= STRETCH_LAPS));
    slowest = Math.max(slowest, median(stretch) ?? 0);
  }
  return slowest;
}

export function slowLapThreshold(times: LapTime[]): number | undefined {
  const middle = median(lapDurations(times));
  if (middle === undefined) return undefined;
  const threshold = middle * SLOW_LAP_RATIO;
  const stretch = slowestStretch(times);
  return Math.round(stretch > threshold ? stretch * SLOW_LAP_RATIO : threshold);
}

export function bestLap(durations: number[]): number | undefined {
  return durations.length === 0 ? undefined : Math.min(...durations);
}

export function averageLap(durations: number[], threshold: number): number | undefined {
  const counted = durations.filter((duration) => duration <= threshold);
  if (counted.length === 0) return undefined;
  return counted.reduce((sum, duration) => sum + duration, 0) / counted.length;
}

export function pitOutLaps(pitStops: PitStop[], driverNumber: number): number[] {
  const laps = pitStops
    .filter((stop) => stop.driver_number === driverNumber)
    .map((stop) => stop.lap_number + 1);
  return [...new Set(laps)].sort((a, b) => a - b);
}
