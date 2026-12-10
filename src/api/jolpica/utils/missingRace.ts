import type { Race } from "../types/race.types";
import { isRaceCompleted } from "./isRaceCompleted";
import { LAST_ROUND } from "./round";

export type MissingRace = "noRaceYet" | "notFound" | "notRun" | "resultsPending" | "unknown";

export function missingRace(
  round: string,
  scheduled: Race | undefined,
  calendarLoaded: boolean,
  now: Date,
): MissingRace {
  if (round === LAST_ROUND) return "noRaceYet";
  if (!scheduled) return calendarLoaded ? "notFound" : "unknown";
  return isRaceCompleted(scheduled, now) ? "resultsPending" : "notRun";
}
