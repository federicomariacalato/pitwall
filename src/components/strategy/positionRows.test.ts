import { describe, expect, it } from "vitest";
import { lowestPosition, positionRows, positionTableRows } from "./positionRows";

describe("positionRows", () => {
  it("returns one row per lap with the position of each driver", () => {
    const byLap = new Map([
      [3, [1, 1]],
      [16, [2, 3]],
    ]);

    expect(positionRows(byLap, [3, 16])).toEqual([
      { lap: 1, d3: 1, d16: 2 },
      { lap: 2, d3: 1, d16: 3 },
    ]);
  });

  it("leaves a retired driver out of the laps they did not drive", () => {
    const byLap = new Map([
      [3, [1, 1, 1]],
      [18, [5]],
    ]);

    expect(positionRows(byLap, [3, 18])).toEqual([
      { lap: 1, d3: 1, d18: 5 },
      { lap: 2, d3: 1 },
      { lap: 3, d3: 1 },
    ]);
  });

  it("only includes the drivers asked for", () => {
    const byLap = new Map([
      [3, [1]],
      [16, [2]],
    ]);

    expect(positionRows(byLap, [16])).toEqual([{ lap: 1, d16: 2 }]);
  });

  it("returns no rows without positions", () => {
    expect(positionRows(new Map(), [3])).toEqual([]);
  });
});

describe("lowestPosition", () => {
  it("returns the lowest position any driver held", () => {
    expect(lowestPosition([{ lap: 1, d3: 1, d6: 20 }, { lap: 2, d3: 1, d6: 17, d1: null }])).toBe(20);
  });

  it("returns 1 without rows", () => {
    expect(lowestPosition([])).toBe(1);
  });
});

describe("positionTableRows", () => {
  it("writes one row per lap with a position for each driver", () => {
    const rows = [
      { lap: 1, d1: 1, d16: 2 },
      { lap: 2, d1: 2, d16: 1 },
    ];

    expect(positionTableRows(rows, [1, 16])).toEqual([
      ["1", "P1", "P2"],
      ["2", "P2", "P1"],
    ]);
  });

  it("writes a dash for a driver without a position on that lap", () => {
    expect(positionTableRows([{ lap: 3, d1: 1 }], [1, 16])).toEqual([["3", "P1", "–"]]);
  });
});
