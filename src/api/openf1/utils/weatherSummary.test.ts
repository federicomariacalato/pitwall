import { describe, expect, it } from "vitest";
import type { Weather } from "../types/openf1.types";
import { reading, summarizeWeather } from "./weatherSummary";

function weather(date: string, values: Partial<Weather> = {}): Weather {
  return {
    date,
    air_temperature: 30,
    track_temperature: 44,
    humidity: 70,
    pressure: 1010,
    rainfall: 0,
    wind_speed: 1.5,
    ...values,
  };
}

describe("reading", () => {
  it("returns the average, the lowest and the highest value", () => {
    expect(reading([30, 30.7, 30.2])).toEqual({ average: 30.3, min: 30, max: 30.7 });
  });

  it("returns undefined without values", () => {
    expect(reading([])).toBeUndefined();
  });
});

describe("summarizeWeather", () => {
  it("summarizes every measure of the session", () => {
    const summary = summarizeWeather([
      weather("2026-10-11T12:00:00", { air_temperature: 30, humidity: 68.5, wind_speed: 0.4, pressure: 1009 }),
      weather("2026-10-11T12:01:00", { air_temperature: 31, humidity: 77.5, wind_speed: 2.4, pressure: 1011 }),
    ]);

    expect(summary.air).toEqual({ average: 30.5, min: 30, max: 31 });
    expect(summary.humidity).toEqual({ average: 73, min: 68.5, max: 77.5 });
    expect(summary.wind).toEqual({ average: 1.4, min: 0.4, max: 2.4 });
    expect(summary.pressure).toEqual({ average: 1010, min: 1009, max: 1011 });
    expect(summary.readings).toBe(2);
  });

  it("puts the track temperatures in time order", () => {
    const summary = summarizeWeather([
      weather("2026-10-11T12:02:00", { track_temperature: 41 }),
      weather("2026-10-11T12:00:00", { track_temperature: 45 }),
      weather("2026-10-11T12:01:00", { track_temperature: 43 }),
    ]);

    expect(summary.trackSeries).toEqual([45, 43, 41]);
  });

  it("drops a track temperature of zero as a missing reading", () => {
    const summary = summarizeWeather([
      weather("2026-10-11T11:31:00", { track_temperature: 40.2 }),
      weather("2026-10-11T11:32:00", { track_temperature: 0 }),
      weather("2026-10-11T11:33:00", { track_temperature: 45.3 }),
    ]);

    expect(summary.track).toEqual({ average: 42.75, min: 40.2, max: 45.3 });
    expect(summary.trackSeries).toEqual([40.2, 45.3]);
  });

  it("skips missing values", () => {
    const summary = summarizeWeather([
      weather("2026-10-11T12:00:00", { humidity: null }),
      weather("2026-10-11T12:01:00", { humidity: 72 }),
    ]);

    expect(summary.humidity).toEqual({ average: 72, min: 72, max: 72 });
  });

  it("counts the readings with rain", () => {
    const summary = summarizeWeather([
      weather("2023-05-28T14:11:00"),
      weather("2023-05-28T14:12:00", { rainfall: 1 }),
      weather("2023-05-28T14:13:00", { rainfall: 1 }),
    ]);

    expect(summary.rainReadings).toBe(2);
    expect(summary.readings).toBe(3);
  });

  it("returns no readings for an empty session", () => {
    expect(summarizeWeather([])).toEqual({
      air: undefined,
      track: undefined,
      trackSeries: [],
      humidity: undefined,
      wind: undefined,
      pressure: undefined,
      rainReadings: 0,
      readings: 0,
    });
  });
});
