import type { Constructor } from "../types/results.types";

export function driverTeamNames(constructors: Constructor[]): string {
  return constructors.map(({ name }) => name).join(" / ");
}

export function latestTeam(constructors: Constructor[]): Constructor | undefined {
  return constructors.at(-1);
}
