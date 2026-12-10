import { describe, expect, it } from "vitest";
import { raceSectionLabel } from "./raceSections";

describe("raceSectionLabel", () => {
  it("returns the label of the tab in the path", () => {
    expect(raceSectionLabel("/race/23/strategy")).toBe("Tyres and positions");
    expect(raceSectionLabel("/race/last/laps")).toBe("Lap times and weather");
  });

  it("returns the results tab for the race path", () => {
    expect(raceSectionLabel("/race/23")).toBe("Results");
  });
});
