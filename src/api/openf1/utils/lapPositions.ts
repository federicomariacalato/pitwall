import type { Lap, Position } from "../types/openf1.types";

export type LapPositions = Map<number, (number | null)[]>;

function time(value: string): number {
  return Date.parse(value);
}

function lapEndTimes(laps: Lap[]): number[] {
  const byNumber = new Map(laps.map((lap) => [lap.lap_number, lap]));
  const lastLap = Math.max(0, ...byNumber.keys());

  return Array.from({ length: lastLap }, (_, index) => {
    const lapNumber = index + 1;
    const next = byNumber.get(lapNumber + 1);
    if (next?.date_start) return time(next.date_start);
    const lap = byNumber.get(lapNumber);
    if (lap?.date_start && lap.lap_duration !== null) {
      return time(lap.date_start) + lap.lap_duration * 1000;
    }
    return lapNumber === lastLap ? Infinity : NaN;
  });
}

function positionAt(positions: Position[], end: number): number | null {
  let found: number | null = null;
  for (const position of positions) {
    if (time(position.date) > end) break;
    found = position.position;
  }
  return found;
}

export function lapPositions(positions: Position[], laps: Lap[]): LapPositions {
  const result: LapPositions = new Map();
  const drivers = new Set(laps.map((lap) => lap.driver_number));

  for (const driver of drivers) {
    const own = positions
      .filter((position) => position.driver_number === driver)
      .sort((a, b) => time(a.date) - time(b.date));
    const ends = lapEndTimes(laps.filter((lap) => lap.driver_number === driver));

    const byLap: (number | null)[] = [];
    ends.forEach((end, index) => {
      byLap.push(Number.isNaN(end) ? (byLap[index - 1] ?? null) : positionAt(own, end));
    });
    result.set(driver, byLap);
  }

  return result;
}
