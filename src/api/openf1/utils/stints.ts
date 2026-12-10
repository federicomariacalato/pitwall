import type { Compound, Stint } from "../types/openf1.types";

export type TyreCompound = Compound | "UNKNOWN";

export type StintBar = {
  compound: TyreCompound;
  lapStart: number;
  lapEnd: number;
  laps: number;
};

const COMPOUNDS = new Set<string>(["SOFT", "MEDIUM", "HARD", "INTERMEDIATE", "WET"]);

export function tyreCompound(value: string | null): TyreCompound {
  const compound = value?.toUpperCase() ?? "";
  return COMPOUNDS.has(compound) ? (compound as Compound) : "UNKNOWN";
}

export function driverStints(stints: Stint[], driverNumber: number, driverLaps: number): StintBar[] {
  const own = stints
    .filter((stint) => stint.driver_number === driverNumber)
    .sort((a, b) => a.stint_number - b.stint_number);

  const bars: StintBar[] = [];

  own.forEach((stint, index) => {
    const previousEnd = bars.at(-1)?.lapEnd ?? 0;
    const nextStart = own[index + 1]?.lap_start;
    const lapStart = Math.max(stint.lap_start ?? previousEnd + 1, previousEnd + 1);
    const lapEnd = Math.min(stint.lap_end ?? (nextStart ? nextStart - 1 : driverLaps), driverLaps);
    if (lapEnd < lapStart) return;
    bars.push({ compound: tyreCompound(stint.compound), lapStart, lapEnd, laps: lapEnd - lapStart + 1 });
  });

  return bars;
}
