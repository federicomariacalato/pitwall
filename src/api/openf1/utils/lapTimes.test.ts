import { describe, expect, it } from "vitest";
import type { Lap } from "../types/openf1.types";
import type { LapTime } from "./lapTimes";
import {
  averageLap,
  bestLap,
  driverLapTimes,
  lapDurations,
  median,
  pitOutLaps,
  restartLaps,
  slowLapThreshold,
} from "./lapTimes";

function lap(driver_number: number, lap_number: number, lap_duration: number | null, is_pit_out_lap = false): Lap {
  return { driver_number, lap_number, lap_duration, date_start: null, is_pit_out_lap };
}

describe("driverLapTimes", () => {
  it("returns the laps of one driver in order", () => {
    const laps = [lap(3, 2, 98.722), lap(16, 1, 103.269), lap(3, 1, 102.675)];

    expect(driverLapTimes(laps, 3, 62)).toEqual([
      { lap: 1, duration: 102.675, pitOut: false },
      { lap: 2, duration: 98.722, pitOut: false },
    ]);
  });

  it("drops laps after the last lap the driver completed", () => {
    const laps = [lap(1, 78, 80.1), lap(1, 79, null)];

    expect(driverLapTimes(laps, 1, 78)).toEqual([{ lap: 78, duration: 80.1, pitOut: false }]);
  });

  it("keeps laps without a time", () => {
    expect(driverLapTimes([lap(5, 8, null)], 5, 62)).toEqual([{ lap: 8, duration: null, pitOut: false }]);
  });
});

describe("lapDurations", () => {
  it("leaves out laps without a time", () => {
    expect(
      lapDurations([
        { lap: 1, duration: null, pitOut: false },
        { lap: 2, duration: 98.722, pitOut: false },
      ]),
    ).toEqual([98.722]);
  });
});

describe("median", () => {
  it("returns the middle value of an odd list", () => {
    expect(median([3, 1, 2])).toBe(2);
  });

  it("returns the mean of the two middle values of an even list", () => {
    expect(median([4, 1, 3, 2])).toBe(2.5);
  });

  it("returns undefined for an empty list", () => {
    expect(median([])).toBeUndefined();
  });
});

function times(durations: (number | null)[]): LapTime[] {
  return durations.map((duration, index) => ({ lap: index + 1, duration, pitOut: false }));
}

describe("slowLapThreshold", () => {
  it("returns 107% of the median lap, rounded to the second", () => {
    expect(slowLapThreshold(times([97.3, 97.4, 97.5, 115.0]))).toBe(104);
  });

  it("is not moved by a few very slow laps", () => {
    expect(slowLapThreshold(times([90, 90, 90, 150, 160, 90, 90, 90, 90, 90, 90, 90, 90]))).toBe(96);
  });

  it("follows the pace of a long slower stretch, such as rain", () => {
    const dry = Array.from({ length: 30 }, () => 77);
    const wet = Array.from({ length: 12 }, () => 100);

    expect(slowLapThreshold(times([...dry, ...wet]))).toBe(107);
  });

  it("is not moved by a long safety car among normal laps", () => {
    const normal = Array.from({ length: 20 }, () => 90);
    const safetyCar = Array.from({ length: 6 }, () => 150);

    expect(slowLapThreshold(times([...normal, ...safetyCar, ...normal]))).toBe(96);
  });

  it("ignores laps without a time", () => {
    expect(slowLapThreshold(times([null, 97.3, 97.4, 97.5]))).toBe(104);
  });

  it("returns undefined without laps", () => {
    expect(slowLapThreshold([])).toBeUndefined();
  });
});

describe("bestLap", () => {
  it("returns the fastest lap", () => {
    expect(bestLap([97.3, 96.201, 115.014])).toBe(96.201);
  });

  it("returns undefined without laps", () => {
    expect(bestLap([])).toBeUndefined();
  });
});

describe("averageLap", () => {
  it("leaves out laps slower than the threshold", () => {
    expect(averageLap([96, 98, 115.014, 117.159], 104)).toBe(97);
  });

  it("keeps a lap exactly on the threshold", () => {
    expect(averageLap([100, 104], 104)).toBe(102);
  });

  it("returns undefined when every lap is slow", () => {
    expect(averageLap([120, 130], 104)).toBeUndefined();
  });
});

describe("pitOutLaps", () => {
  it("returns the laps on which the driver left the pit lane", () => {
    const laps = [lap(16, 24, 104.408), lap(16, 25, 116.04, true), lap(16, 40, 125.407, true)];

    expect(pitOutLaps(driverLapTimes(laps, 16, 62))).toEqual([25, 40]);
  });

  it("returns an empty list for a driver who never stopped", () => {
    expect(pitOutLaps(driverLapTimes([lap(3, 1, 102.675)], 3, 62))).toEqual([]);
  });

  it("reads a missing flag as no stop", () => {
    expect(pitOutLaps(driverLapTimes([{ ...lap(3, 1, 102.675), is_pit_out_lap: null }], 3, 62))).toEqual([]);
  });
});

describe("restartLaps", () => {
  it("returns the laps on which every driver left the pit lane, like a restart after a red flag", () => {
    const laps = [
      lap(1, 8, 90, false),
      lap(16, 8, 91, true),
      lap(1, 9, 200, true),
      lap(16, 9, 201, true),
      lap(1, 10, 89, false),
      lap(16, 10, 90, false),
    ];

    expect(restartLaps(laps)).toEqual([9]);
  });

  it("ignores a lap that only one driver has", () => {
    expect(restartLaps([lap(1, 58, 100, true)])).toEqual([]);
  });
});

describe("pitOutLaps with restarts", () => {
  it("leaves out the restart laps", () => {
    const laps = [lap(16, 9, 200, true), lap(16, 25, 116.04, true)];

    expect(pitOutLaps(driverLapTimes(laps, 16, 58), [9])).toEqual([25]);
  });
});
