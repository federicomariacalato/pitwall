import { getTimeLeft } from "@/lib/countdown";
import { sessionStart } from "./sessionStart";
import type { Race } from "../types/race.types";

export function daysUntilRace(race: Race, now: Date): number {
  return getTimeLeft(sessionStart(race), now).days;
}
