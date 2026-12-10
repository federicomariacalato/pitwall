import { describe, expect, it } from "vitest";
import type { RaceResult } from "@/api/jolpica/types/results.types";
import type { Lap } from "@/api/openf1/types/openf1.types";
import { choosePair, defaultPair, lapDrivers } from "./lapDrivers";

function result(number: string, familyName: string): RaceResult {
  return {
    number,
    position: "1",
    positionText: "1",
    points: "0",
    grid: "1",
    laps: "62",
    status: "Finished",
    Driver: { driverId: familyName.toLowerCase(), givenName: "", familyName },
    Constructor: { constructorId: "red_bull", name: "Red Bull" },
  };
}

function lap(driver_number: number, lap_duration: number | null): Lap {
  return { driver_number, lap_number: 1, lap_duration, date_start: null, is_pit_out_lap: false };
}

describe("lapDrivers", () => {
  it("keeps the finishing order and only drivers with a timed lap", () => {
    const results = [result("3", "Verstappen"), result("99", "Nobody"), result("16", "Leclerc"), result("5", "Bortoleto")];
    const laps = [lap(16, 98.7), lap(3, 102.6), lap(5, null)];

    expect(lapDrivers(results, laps).map((driver) => driver.driverNumber)).toEqual([3, 16]);
  });
});

describe("defaultPair", () => {
  it("picks the first two drivers", () => {
    const drivers = lapDrivers([result("3", "Verstappen"), result("16", "Leclerc"), result("12", "Antonelli")], [
      lap(3, 1),
      lap(16, 1),
      lap(12, 1),
    ]);

    expect(defaultPair(drivers)).toEqual([3, 16]);
  });

  it("returns undefined with fewer than two drivers", () => {
    expect(defaultPair(lapDrivers([result("3", "Verstappen")], [lap(3, 1)]))).toBeUndefined();
  });
});

describe("choosePair", () => {
  it("replaces the driver of one slot", () => {
    expect(choosePair([3, 16], 0, 12)).toEqual([12, 16]);
    expect(choosePair([3, 16], 1, 12)).toEqual([3, 12]);
  });

  it("swaps the drivers when the other one is chosen", () => {
    expect(choosePair([3, 16], 0, 16)).toEqual([16, 3]);
    expect(choosePair([3, 16], 1, 3)).toEqual([16, 3]);
  });
});
