import { describe, expect, it } from "vitest";
import { positionTextLabel, standingPositionLabel } from "./standingPositionLabel";

describe("standingPositionLabel", () => {
  it("returns the position when there is one", () => {
    expect(standingPositionLabel("3", "3")).toBe("3");
  });

  it("returns DSQ for a disqualified entry", () => {
    expect(standingPositionLabel(undefined, "D")).toBe("DSQ");
  });

  it("returns EX for an excluded entry", () => {
    expect(standingPositionLabel(undefined, "E")).toBe("EX");
  });

  it("returns a dash for any other entry without a position", () => {
    expect(standingPositionLabel(undefined, "-")).toBe("–");
  });
});

describe("positionTextLabel", () => {
  it("returns a classified position as it is", () => {
    expect(positionTextLabel("14")).toBe("14");
  });

  it("returns the short label of every race outcome Jolpica uses", () => {
    expect(["R", "D", "E", "W", "F", "N"].map(positionTextLabel)).toEqual([
      "DNF",
      "DSQ",
      "EX",
      "WD",
      "DNQ",
      "NC",
    ]);
  });
});
