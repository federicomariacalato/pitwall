import type { Race } from "../types/race.types";
import { sessionStart } from "./sessionStart";

export function isRaceCompleted(race: Race, now: Date): boolean {
  return sessionStart(race) <= now;
}
