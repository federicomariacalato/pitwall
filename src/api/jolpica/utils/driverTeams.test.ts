import { describe, expect, it } from "vitest";
import { driverTeamNames, latestTeam } from "./driverTeams";

const redBull = { constructorId: "red_bull", name: "Red Bull" };
const toroRosso = { constructorId: "toro_rosso", name: "Toro Rosso" };

describe("driverTeamNames", () => {
  it("returns the name of a single team", () => {
    expect(driverTeamNames([redBull])).toBe("Red Bull");
  });

  it("returns every team of the season in order", () => {
    expect(driverTeamNames([redBull, toroRosso])).toBe("Red Bull / Toro Rosso");
  });

  it("returns an empty string without teams", () => {
    expect(driverTeamNames([])).toBe("");
  });
});

describe("latestTeam", () => {
  it("returns the last team of the season", () => {
    expect(latestTeam([redBull, toroRosso])).toBe(toroRosso);
  });

  it("returns undefined without teams", () => {
    expect(latestTeam([])).toBeUndefined();
  });
});
