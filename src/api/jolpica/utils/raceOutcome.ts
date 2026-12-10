import type { RaceResult } from "../types/results.types";

const FINISHED = "Finished";
const LAPPED = /^(Lapped|\+\d+ Laps?)$/;
const NOT_RETIREMENTS = new Set(["D", "E", "W", "F", "N"]);

export function isClassified(result: RaceResult): boolean {
  return /^\d+$/.test(result.positionText);
}

export function isFinished(result: RaceResult): boolean {
  return result.status === FINISHED;
}

export function isLapped(result: RaceResult): boolean {
  return LAPPED.test(result.status);
}

export function sawTheFlag(result: RaceResult): boolean {
  return isFinished(result) || isLapped(result);
}

export function isRetirement(result: RaceResult): boolean {
  return !sawTheFlag(result) && !NOT_RETIREMENTS.has(result.positionText);
}

export function retirements(results: RaceResult[]): RaceResult[] {
  return results.filter(isRetirement);
}

export function lapsLabel(laps: number): string {
  return laps === 1 ? "1 lap" : `${laps} laps`;
}

export function resultGap(result: RaceResult, winnerLaps: string): string {
  if (isLapped(result)) return `+${lapsLabel(Number(winnerLaps) - Number(result.laps))}`;
  if (isFinished(result)) return result.Time?.time ?? "–";
  return result.status;
}
