import type { Lap, PitStop } from "../types/openf1.types";

export type LapTime = {
  lap: number;
  duration: number | null;
};

const SLOW_LAP_RATIO = 1.07;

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

export function slowLapThreshold(durations: number[]): number | undefined {
  const middle = median(durations);
  return middle === undefined ? undefined : Math.round(middle * SLOW_LAP_RATIO);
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
