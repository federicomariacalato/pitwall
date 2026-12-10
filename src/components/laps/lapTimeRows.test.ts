import { describe, expect, it } from "vitest";
import { lapTimeRows, lapTimeTicks } from "./lapTimeRows";

describe("lapTimeRows", () => {
  it("puts both drivers on one row per lap, with slow laps held at the threshold", () => {
    const rows = lapTimeRows(
      [
        { driverNumber: 3, times: [{ lap: 1, duration: 102.675 }, { lap: 2, duration: 115.014 }] },
        { driverNumber: 16, times: [{ lap: 1, duration: 103.269 }, { lap: 2, duration: 97.314 }] },
      ],
      104,
    );

    expect(rows).toEqual([
      { lap: 1, d3: 102.675, t3: 102.675, d16: 103.269, t16: 103.269 },
      { lap: 2, d3: 104, t3: 115.014, d16: 97.314, t16: 97.314 },
    ]);
  });

  it("leaves a gap for a lap without a time and after a retirement", () => {
    const rows = lapTimeRows(
      [
        { driverNumber: 5, times: [{ lap: 1, duration: null }] },
        { driverNumber: 3, times: [{ lap: 1, duration: 102.675 }, { lap: 2, duration: 98.722 }] },
      ],
      104,
    );

    expect(rows[0]).toMatchObject({ d5: null, t5: null });
    expect(rows[1]).toMatchObject({ d5: null, d3: 98.722 });
  });

  it("returns no rows without laps", () => {
    expect(lapTimeRows([], 104)).toEqual([]);
  });
});

describe("lapTimeTicks", () => {
  it("counts in steps of two seconds from the best lap down to the threshold", () => {
    expect(lapTimeTicks(95.202, 104)).toEqual([95, 97, 99, 101, 103, 104]);
  });

  it("does not repeat the threshold as a regular tick", () => {
    expect(lapTimeTicks(96.5, 104)).toEqual([96, 98, 100, 102, 104]);
  });

  it("uses wider steps for a wider range", () => {
    expect(lapTimeTicks(70.1, 90)).toEqual([70, 75, 80, 85, 90]);
    expect(lapTimeTicks(80.4, 120)).toEqual([80, 90, 100, 110, 120]);
  });
});
