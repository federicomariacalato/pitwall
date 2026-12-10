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
  slowLapThreshold,
} from "./lapTimes";

function lap(driver_number: number, lap_number: number, lap_duration: number | null): Lap {
  return { driver_number, lap_number, lap_duration, date_start: null };
}

describe("driverLapTimes", () => {
  it("returns the laps of one driver in order", () => {
    const laps = [lap(3, 2, 98.722), lap(16, 1, 103.269), lap(3, 1, 102.675)];

    expect(driverLapTimes(laps, 3, 62)).toEqual([
      { lap: 1, duration: 102.675 },
      { lap: 2, duration: 98.722 },
    ]);
  });

  it("drops laps after the last lap the driver completed", () => {
    const laps = [lap(1, 78, 80.1), lap(1, 79, null)];

    expect(driverLapTimes(laps, 1, 78)).toEqual([{ lap: 78, duration: 80.1 }]);
  });

  it("keeps laps without a time", () => {
    expect(driverLapTimes([lap(5, 8, null)], 5, 62)).toEqual([{ lap: 8, duration: null }]);
  });
});

describe("lapDurations", () => {
  it("leaves out laps without a time", () => {
    expect(
      lapDurations([
        { lap: 1, duration: null },
        { lap: 2, duration: 98.722 },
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
  return durations.map((duration, index) => ({ lap: index + 1, duration }));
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
  it("returns the lap after each stop of one driver", () => {
    const stops = [
      { driver_number: 16, lap_number: 39 },
      { driver_number: 3, lap_number: 32 },
      { driver_number: 16, lap_number: 24 },
    ];

    expect(pitOutLaps(stops, 16)).toEqual([25, 40]);
  });

  it("returns an empty list for a driver who never stopped", () => {
    expect(pitOutLaps([{ driver_number: 3, lap_number: 32 }], 16)).toEqual([]);
  });
});
