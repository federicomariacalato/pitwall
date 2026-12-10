import { isRaceCompleted } from "./isRaceCompleted";
import type { Race } from "../types/race.types";

export type CalendarSummary = {
  total: number;
  completed: number;
  upcoming: number;
  sprints: number;
};

export function calendarSummary(races: Race[], now: Date): CalendarSummary {
  const completed = races.filter((race) => isRaceCompleted(race, now)).length;
  const sprints = races.filter((race) => race.Sprint !== undefined).length;

  return {
    total: races.length,
    completed,
    upcoming: races.length - completed,
    sprints,
  };
}
