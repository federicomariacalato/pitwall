import type { Race } from "../types/race.types";

const monthFormat = new Intl.DateTimeFormat("en-GB", { month: "long", timeZone: "UTC" });

function parts(date: string) {
  const day = new Date(`${date}T00:00:00Z`);
  return { day: day.getUTCDate(), month: monthFormat.format(day), year: day.getUTCFullYear() };
}

export function raceDay(date: string): string {
  const { day, month, year } = parts(date);
  return `${day} ${month} ${year}`;
}

export function weekendDates(race: Race): string {
  const first = race.FirstPractice?.date ?? race.date;
  if (first === race.date) return raceDay(race.date);

  const start = parts(first);
  const end = parts(race.date);
  if (start.year !== end.year) return `${raceDay(first)} – ${raceDay(race.date)}`;
  if (start.month !== end.month) {
    return `${start.day} ${start.month} – ${end.day} ${end.month} ${end.year}`;
  }
  return `${start.day}–${end.day} ${end.month} ${end.year}`;
}
