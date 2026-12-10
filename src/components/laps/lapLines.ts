import { teamColor } from "@/lib/teamColors";
import type { DriverPair, LapDriver } from "./lapDrivers";

export type LapLine = {
  driver: LapDriver;
  color: string;
  dashed: boolean;
};

export function lapLines(drivers: LapDriver[], pair: DriverPair): LapLine[] {
  const chosen = pair.flatMap((number) => drivers.filter((driver) => driver.driverNumber === number));
  const teams = chosen.map((driver) => driver.result.Constructor.constructorId);
  return chosen.map((driver, index) => ({
    driver,
    color: teamColor(teams[index]),
    dashed: index === 1 && teams[0] === teams[1],
  }));
}
