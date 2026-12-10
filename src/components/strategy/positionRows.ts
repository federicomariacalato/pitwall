import type { LapPositions } from "@/api/openf1/utils/lapPositions";

export type PositionRow = { lap: number } & Record<string, number | null>;

export function driverKey(driverNumber: number): string {
  return `d${driverNumber}`;
}

export function positionRows(byLap: LapPositions, driverNumbers: number[]): PositionRow[] {
  const totalLaps = Math.max(0, ...driverNumbers.map((driver) => byLap.get(driver)?.length ?? 0));

  return Array.from({ length: totalLaps }, (_, index) => {
    const row: PositionRow = { lap: index + 1 };
    for (const driver of driverNumbers) {
      const positions = byLap.get(driver);
      if (positions && index < positions.length) row[driverKey(driver)] = positions[index];
    }
    return row;
  });
}

export function lowestPosition(rows: PositionRow[]): number {
  let lowest = 1;
  for (const row of rows) {
    for (const [key, value] of Object.entries(row)) {
      if (key !== "lap" && typeof value === "number") lowest = Math.max(lowest, value);
    }
  }
  return lowest;
}

export function positionTableRows(rows: PositionRow[], driverNumbers: number[]): string[][] {
  return rows.map((row) => [
    String(row.lap),
    ...driverNumbers.map((driver) => {
      const position = row[driverKey(driver)];
      return typeof position === "number" ? `P${position}` : "–";
    }),
  ]);
}
