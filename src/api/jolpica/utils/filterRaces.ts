import { isRaceCompleted } from "./isRaceCompleted";
import type { CalendarFilter } from "../types/calendar.types";
import type { Race } from "../types/race.types";

export function filterRaces(races: Race[], filter: CalendarFilter, now: Date): Race[] {
  if (filter === "completed") return races.filter((race) => isRaceCompleted(race, now));
  if (filter === "upcoming") return races.filter((race) => !isRaceCompleted(race, now));
  return races;
}
