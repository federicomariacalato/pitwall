import type { RaceResult } from "../types/results.types";

export function isSecondDriver(results: RaceResult[], index: number): boolean {
  const team = results[index]?.Constructor.constructorId;
  return results.slice(0, index).some((result) => result.Constructor.constructorId === team);
}
