import { describe, expect, it } from "vitest";
import { lapsLed } from "./lapsLed";

describe("lapsLed", () => {
  it("counts the laps each driver ended in the lead, most first", () => {
    const byLap = new Map([
      [16, [2, 1, 1, 2]],
      [3, [1, 2, 2, 1]],
      [44, [1, null, 3, 3]],
    ]);

    expect(lapsLed(byLap)).toEqual([
      { driverNumber: 16, laps: 2 },
      { driverNumber: 3, laps: 2 },
      { driverNumber: 44, laps: 1 },
    ]);
  });

  it("leaves out drivers who never led", () => {
    const byLap = new Map([
      [3, [1, 1]],
      [16, [2, 2]],
    ]);

    expect(lapsLed(byLap)).toEqual([{ driverNumber: 3, laps: 2 }]);
  });

  it("returns an empty list without laps", () => {
    expect(lapsLed(new Map())).toEqual([]);
  });
});
