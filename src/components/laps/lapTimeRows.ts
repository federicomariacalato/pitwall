import { formatLapTime } from "@/lib/lapTime";
import type { LapTime } from "@/api/openf1/utils/lapTimes";

export type LapTimeRow = { lap: number } & Record<string, number | null>;

export type DriverLapTimes = {
  driverNumber: number;
  times: Pick<LapTime, "lap" | "duration">[];
};

export function chartKey(driverNumber: number): string {
  return `d${driverNumber}`;
}

export function timeKey(driverNumber: number): string {
  return `t${driverNumber}`;
}

export function lapTimeRows(drivers: DriverLapTimes[], threshold: number): LapTimeRow[] {
  const totalLaps = Math.max(0, ...drivers.flatMap(({ times }) => times.map(({ lap }) => lap)));

  return Array.from({ length: totalLaps }, (_, index) => {
    const row: LapTimeRow = { lap: index + 1 };
    for (const { driverNumber, times } of drivers) {
      const duration = times.find(({ lap }) => lap === index + 1)?.duration ?? null;
      row[timeKey(driverNumber)] = duration;
      row[chartKey(driverNumber)] = duration === null ? null : Math.min(duration, threshold);
    }
    return row;
  });
}

function tickStep(span: number): number {
  if (span <= 12) return 2;
  if (span <= 30) return 5;
  return 10;
}

export function lapTimeTicks(best: number, threshold: number): number[] {
  const start = Math.floor(best);
  const step = tickStep(threshold - start);
  const ticks: number[] = [];
  for (let tick = start; tick <= threshold - step / 2; tick += step) ticks.push(tick);
  return [...ticks, threshold];
}

export function lapTimeTableRows(rows: LapTimeRow[], driverNumbers: number[]): string[][] {
  return rows.map((row) => [
    String(row.lap),
    ...driverNumbers.map((driver) => {
      const time = row[timeKey(driver)];
      return typeof time === "number" ? formatLapTime(time) : "–";
    }),
  ]);
}
