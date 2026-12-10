import { describe, expect, it } from "vitest";
import type { LapDriver } from "./lapDrivers";
import { lapLines } from "./lapLines";

function driver(driverNumber: number, constructorId: string): LapDriver {
  return {
    driverNumber,
    result: {
      number: String(driverNumber),
      position: "1",
      positionText: "1",
      points: "0",
      grid: "1",
      laps: "62",
      status: "Finished",
      Driver: { driverId: String(driverNumber), givenName: "", familyName: "" },
      Constructor: { constructorId, name: constructorId },
    },
  };
}

describe("lapLines", () => {
  const drivers = [driver(3, "red_bull"), driver(16, "ferrari"), driver(44, "ferrari")];

  it("gives each chosen driver the team colour, in the order of the pair", () => {
    expect(lapLines(drivers, [16, 3]).map((line) => [line.driver.driverNumber, line.color, line.dashed])).toEqual([
      [16, "#ED1131", false],
      [3, "#4781D7", false],
    ]);
  });

  it("dashes the second driver when both drive for the same team", () => {
    expect(lapLines(drivers, [44, 16]).map((line) => line.dashed)).toEqual([false, true]);
  });
});
