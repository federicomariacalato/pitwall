import { describe, expect, it } from "vitest";
import { daysLabel } from "./daysLabel";

describe("daysLabel", () => {
  it("returns a plural label for several days", () => {
    expect(daysLabel(5)).toBe("in 5 days");
  });

  it("returns a singular label for one day", () => {
    expect(daysLabel(1)).toBe("in 1 day");
  });

  it("returns a dedicated label when less than a day is left", () => {
    expect(daysLabel(0)).toBe("in less than a day");
  });
});
