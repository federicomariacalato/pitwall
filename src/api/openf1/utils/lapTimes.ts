import type { Lap } from "../types/openf1.types";

export type LapTime = {
  lap: number;
  duration: number | null;
  pitOut: boolean;
};

const SLOW_LAP_RATIO = 1.07;
const STRETCH_LAPS = 5;
const STEADY_SHARE = 0.8;

export function driverLapTimes(laps: Lap[], driverNumber: number, lastLap: number): LapTime[] {
  return laps
    .filter((lap) => lap.driver_number === driverNumber && lap.lap_number <= lastLap)
    .map((lap) => ({ lap: lap.lap_number, duration: lap.lap_duration, pitOut: lap.is_pit_out_lap === true }))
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

function isSteady(durations: number[], middle: number): boolean {
  const steady = durations.filter(
    (duration) => duration >= middle / SLOW_LAP_RATIO && duration <= middle * SLOW_LAP_RATIO,
  );
  return steady.length >= durations.length * STEADY_SHARE;
}

function slowestStretch(times: LapTime[]): number {
  let slowest = 0;
  for (const { lap } of times) {
    const stretch = lapDurations(times.filter((time) => Math.abs(time.lap - lap) <= STRETCH_LAPS));
    const middle = median(stretch);
    if (middle !== undefined && isSteady(stretch, middle)) slowest = Math.max(slowest, middle);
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

export function restartLaps(laps: Lap[]): number[] {
  const byLap = new Map<number, boolean[]>();
  for (const lap of laps) {
    const exits = byLap.get(lap.lap_number) ?? [];
    exits.push(lap.is_pit_out_lap === true);
    byLap.set(lap.lap_number, exits);
  }
  return [...byLap]
    .filter(([, exits]) => exits.length > 1 && exits.every(Boolean))
    .map(([lap]) => lap)
    .sort((a, b) => a - b);
}

export function pitOutLaps(times: LapTime[], restarts: number[] = []): number[] {
  return times.filter(({ pitOut, lap }) => pitOut && !restarts.includes(lap)).map(({ lap }) => lap);
}
