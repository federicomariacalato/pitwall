import type { LapPositions } from "./lapPositions";

export type LapsLed = {
  driverNumber: number;
  laps: number;
};

export function lapsLed(byLap: LapPositions): LapsLed[] {
  return [...byLap]
    .map(([driverNumber, positions]) => ({
      driverNumber,
      laps: positions.filter((position) => position === 1).length,
    }))
    .filter((led) => led.laps > 0)
    .sort((a, b) => b.laps - a.laps);
}
