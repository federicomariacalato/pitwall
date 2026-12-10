import { describe, expect, it } from "vitest";
import type { Stint } from "../types/openf1.types";
import { driverStints, tyreCompound } from "./stints";

function stint(
  stintNumber: number,
  lapStart: number | null,
  lapEnd: number | null,
  compound: string | null,
  driverNumber = 16,
): Stint {
  return {
    driver_number: driverNumber,
    stint_number: stintNumber,
    lap_start: lapStart,
    lap_end: lapEnd,
    compound,
  };
}

describe("tyreCompound", () => {
  it("keeps the five compounds", () => {
    expect(["SOFT", "MEDIUM", "HARD", "INTERMEDIATE", "WET"].map(tyreCompound)).toEqual([
      "SOFT",
      "MEDIUM",
      "HARD",
      "INTERMEDIATE",
      "WET",
    ]);
  });

  it("returns UNKNOWN for a missing or unexpected compound", () => {
    expect(tyreCompound(null)).toBe("UNKNOWN");
    expect(tyreCompound("TEST_UNKNOWN")).toBe("UNKNOWN");
  });
});

describe("driverStints", () => {
  it("returns the stints of the driver in order, with their length", () => {
    const stints = [
      stint(2, 25, 39, "MEDIUM"),
      stint(1, 1, 24, "SOFT"),
      stint(1, 1, 32, "SOFT", 3),
      stint(3, 40, 62, "SOFT"),
    ];

    expect(driverStints(stints, 16, 62)).toEqual([
      { compound: "SOFT", lapStart: 1, lapEnd: 24, laps: 24 },
      { compound: "MEDIUM", lapStart: 25, lapEnd: 39, laps: 15 },
      { compound: "SOFT", lapStart: 40, lapEnd: 62, laps: 23 },
    ]);
  });

  it("ends an open stint where the next one starts", () => {
    const stints = [stint(1, 1, null, "MEDIUM"), stint(2, 30, 62, "HARD")];

    expect(driverStints(stints, 16, 62)[0]).toMatchObject({ lapEnd: 29, laps: 29 });
  });

  it("ends an open last stint on the last lap the driver completed", () => {
    const stints = [stint(1, 1, 20, "MEDIUM"), stint(2, 21, null, "HARD")];

    expect(driverStints(stints, 16, 36)[1]).toMatchObject({ lapEnd: 36, laps: 16 });
  });

  it("does not draw laps a retired driver never drove", () => {
    const stints = [stint(1, 1, 8, "SOFT"), stint(2, 9, 62, "MEDIUM")];

    expect(driverStints(stints, 16, 8)).toEqual([
      { compound: "SOFT", lapStart: 1, lapEnd: 8, laps: 8 },
    ]);
  });

  it("starts a stint without a first lap right after the previous one", () => {
    const stints = [stint(1, 1, 18, "MEDIUM"), stint(2, null, 62, "SOFT")];

    expect(driverStints(stints, 16, 62)[1]).toMatchObject({ lapStart: 19, laps: 44 });
  });

  it("returns an empty list for a driver without stints", () => {
    expect(driverStints([stint(1, 1, 62, "SOFT", 3)], 16, 62)).toEqual([]);
  });
});
