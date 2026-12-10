import type { RaceResult } from "@/api/jolpica/types/results.types";
import type { Lap } from "@/api/openf1/types/openf1.types";

export type LapDriver = {
  result: RaceResult;
  driverNumber: number;
};

export type DriverPair = [number, number];

export function lapDrivers(results: RaceResult[], laps: Lap[]): LapDriver[] {
  const timed = new Set(laps.filter((lap) => lap.lap_duration !== null).map((lap) => lap.driver_number));
  return results
    .map((result) => ({ result, driverNumber: Number(result.number) }))
    .filter(({ driverNumber }) => timed.has(driverNumber));
}

export function defaultPair(drivers: LapDriver[]): DriverPair | undefined {
  const [first, second] = drivers;
  return first && second ? [first.driverNumber, second.driverNumber] : undefined;
}

export function choosePair(pair: DriverPair, slot: 0 | 1, driverNumber: number): DriverPair {
  const other = pair[slot === 0 ? 1 : 0];
  if (driverNumber !== other) return slot === 0 ? [driverNumber, other] : [other, driverNumber];
  return slot === 0 ? [driverNumber, pair[0]] : [pair[1], driverNumber];
}
