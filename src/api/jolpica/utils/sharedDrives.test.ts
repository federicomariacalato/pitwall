import { describe, expect, it } from "vitest";
import type { RaceResult } from "../types/results.types";
import { joinUnique, raceWinners, uniqueDrivers } from "./sharedDrives";

function makeResult(position: string, driverId: string): RaceResult {
  return { position, Driver: { driverId } } as RaceResult;
}

describe("raceWinners", () => {
  it("returns every driver who shared the winning car", () => {
    const results = [makeResult("1", "fangio"), makeResult("1", "fagioli"), makeResult("2", "gonzalez")];

    expect(raceWinners(results).map((result) => result.Driver.driverId)).toEqual(["fangio", "fagioli"]);
  });

  it("returns the only winner of a race without shared cars", () => {
    expect(raceWinners([makeResult("1", "russell"), makeResult("2", "antonelli")])).toHaveLength(1);
  });
});

describe("uniqueDrivers", () => {
  it("keeps the first row of a driver who drove more than one car", () => {
    const results = [makeResult("2", "ascari"), makeResult("5", "farina"), makeResult("18", "ascari")];

    expect(uniqueDrivers(results).map((result) => result.position)).toEqual(["2", "5"]);
  });
});

describe("joinUnique", () => {
  it("joins the values once each, in order", () => {
    expect(joinUnique(["Alfa Romeo", "Alfa Romeo"])).toBe("Alfa Romeo");
    expect(joinUnique(["Fangio", "Fagioli"])).toBe("Fangio / Fagioli");
  });
});
