import { useState } from "react";
import { useCalendar } from "@/api/jolpica/hooks/useCalendar";
import { useRaceWinners } from "@/api/jolpica/hooks/useRaceWinners";
import type { CalendarFilter } from "@/api/jolpica/types/calendar.types";
import { calendarSummary } from "@/api/jolpica/utils/calendarSummary";
import { filterRaces } from "@/api/jolpica/utils/filterRaces";
import { nextRace } from "@/api/jolpica/utils/nextRace";
import { winnersByRound } from "@/api/jolpica/utils/winnersByRound";
import { CalendarFilterTabs } from "@/components/calendar/CalendarFilterTabs";
import { CalendarHeader } from "@/components/calendar/CalendarHeader";
import { RaceList } from "@/components/calendar/RaceList";

const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

export function Calendar() {
  const calendar = useCalendar();
  const raceWinners = useRaceWinners();
  const [now] = useState(() => new Date());
  const [filter, setFilter] = useState<CalendarFilter>("all");

  if (!calendar.data) return <CalendarHeader />;

  const races = calendar.data;
  const summary = calendarSummary(races, now);
  const winners = winnersByRound(raceWinners.data ?? []);

  return (
    <div className="flex flex-col gap-6 md:gap-7">
      <CalendarHeader season={races[0]?.season} summary={summary} />
      <CalendarFilterTabs value={filter} summary={summary} onChange={setFilter} />
      <RaceList
        races={filterRaces(races, filter, now)}
        winners={winners}
        winnersStatus={raceWinners.status}
        nextRound={nextRace(races, now)?.round}
        now={now}
      />
      <p className="text-[13px] text-muted-foreground">
        Times are shown in your local time zone ({timeZone}).
      </p>
    </div>
  );
}
