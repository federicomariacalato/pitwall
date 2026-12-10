import { describe, expect, it } from "vitest";
import type { WeatherSummary } from "@/api/openf1/utils/weatherSummary";
import { bucketAverages, rainText, rangeText, sparklinePoints } from "./weatherText";

function summary(rainReadings: number, readings: number): WeatherSummary {
  return { trackSeries: [], rainReadings, readings };
}

describe("rangeText", () => {
  it("writes the lowest and highest value with one decimal", () => {
    expect(rangeText({ average: 30.3, min: 30, max: 30.7 }, "°C")).toBe("Between 30.0 and 30.7\u00a0°C");
  });
});

describe("rainText", () => {
  it("says the race was dry without rain readings", () => {
    expect(rainText(summary(0, 160))).toBe("Dry throughout.");
  });

  it("gives the share of readings with rain", () => {
    expect(rainText(summary(26, 176))).toBe("Rain in 15 % of the readings.");
  });
});

describe("sparklinePoints", () => {
  it("spreads the values across the width, highest at the top", () => {
    expect(sparklinePoints([40, 45, 42.5], 300, 60, 0)).toBe("0,60 150,0 300,30");
  });

  it("draws a flat line in the middle", () => {
    expect(sparklinePoints([42, 42], 100, 20, 2)).toBe("0,10 100,10");
  });

  it("draws nothing with fewer than two values", () => {
    expect(sparklinePoints([42], 300, 60)).toBe("");
  });
});

describe("bucketAverages", () => {
  it("averages the values in equal groups, in order", () => {
    expect(bucketAverages([1, 3, 5, 7, 9, 11], 3)).toEqual([2, 6, 10]);
  });

  it("spreads uneven groups across the list", () => {
    expect(bucketAverages([1, 2, 3, 4, 5], 2)).toEqual([1.5, 4]);
  });

  it("keeps a short list as it is", () => {
    expect(bucketAverages([40, 41], 24)).toEqual([40, 41]);
  });
});
