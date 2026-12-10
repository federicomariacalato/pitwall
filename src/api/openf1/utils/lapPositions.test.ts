import { describe, expect, it } from "vitest";
import type { Lap, Position } from "../types/openf1.types";
import { lapPositions } from "./lapPositions";

function lap(driver: number, lapNumber: number, start: string | null, duration: number | null = 100): Lap {
  return {
    driver_number: driver,
    lap_number: lapNumber,
    date_start: start && `2026-10-11T${start}+00:00`,
    lap_duration: duration,
    is_pit_out_lap: false,
  };
}

function position(driver: number, at: string, value: number): Position {
  return { driver_number: driver, date: `2026-10-11T${at}+00:00`, position: value };
}

describe("lapPositions", () => {
  it("takes the last position recorded before the driver starts the next lap", () => {
    const laps = [lap(1, 1, "12:00:00"), lap(1, 2, "12:01:40"), lap(1, 3, "12:03:20")];
    const positions = [
      position(1, "11:50:00", 3),
      position(1, "12:01:00", 2),
      position(1, "12:02:00", 1),
      position(1, "12:02:30", 2),
    ];

    expect(lapPositions(positions, laps, new Map()).get(1)?.slice(0, 2)).toEqual([2, 2]);
  });

  it("ends the last lap at its start plus its duration", () => {
    const laps = [lap(1, 1, "12:00:00"), lap(1, 2, "12:01:40", 100)];
    const positions = [
      position(1, "11:50:00", 2),
      position(1, "12:03:00", 1),
      position(1, "12:10:00", 4),
    ];

    expect(lapPositions(positions, laps, new Map()).get(1)).toEqual([2, 1]);
  });

  it("takes the final position when the last lap has no duration", () => {
    const laps = [lap(1, 1, "12:00:00"), lap(1, 2, "12:01:40", null)];
    const positions = [position(1, "11:50:00", 2), position(1, "12:10:00", 1)];

    expect(lapPositions(positions, laps, new Map()).get(1)).toEqual([2, 1]);
  });

  it("keeps the previous position for a lap without times", () => {
    const laps = [lap(1, 1, "12:00:00"), lap(1, 2, null, null), lap(1, 3, null, null), lap(1, 4, "12:05:00")];
    const positions = [position(1, "11:50:00", 5), position(1, "12:06:00", 3)];

    expect(lapPositions(positions, laps, new Map()).get(1)).toEqual([5, 5, 5, 3]);
  });

  it("stops at the last lap a retired driver completed", () => {
    const laps = [
      lap(1, 1, "12:00:00"),
      lap(1, 2, "12:01:40"),
      lap(1, 3, "12:03:20"),
      lap(2, 1, "12:00:01"),
    ];
    const positions = [position(1, "11:50:00", 2), position(2, "11:50:00", 1)];

    const result = lapPositions(positions, laps, new Map());
    expect(result.get(1)).toHaveLength(3);
    expect(result.get(2)).toEqual([1]);
  });

  it("reads each driver's own positions", () => {
    const laps = [lap(1, 1, "12:00:00"), lap(2, 1, "12:00:01")];
    const positions = [position(1, "11:50:00", 1), position(2, "11:50:00", 2)];

    const result = lapPositions(positions, laps, new Map());
    expect(result.get(1)).toEqual([1]);
    expect(result.get(2)).toEqual([2]);
  });

  it("returns null when no position was recorded yet", () => {
    const laps = [lap(1, 1, "12:00:00"), lap(1, 2, "12:01:40")];

    expect(lapPositions([position(1, "12:02:00", 1)], laps, new Map()).get(1)).toEqual([null, 1]);
  });

  it("drops the laps after the last one the driver completed in the results", () => {
    const laps = [lap(1, 1, "12:00:00"), lap(1, 2, "12:01:40"), lap(1, 3, "12:03:20", null)];
    const positions = [position(1, "11:50:00", 1)];

    expect(lapPositions(positions, laps, new Map([[1, 2]])).get(1)).toEqual([1, 1]);
  });
});
