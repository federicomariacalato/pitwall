import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useCalendar } from "@/api/jolpica/hooks/useCalendar";
import { useRaceWinners } from "@/api/jolpica/hooks/useRaceWinners";
import type { CalendarFilter } from "@/api/jolpica/types/calendar.types";
import { FILTER_PARAM, parseCalendarFilter, withCalendarFilter } from "@/api/jolpica/utils/calendarFilter";
import { calendarSummary } from "@/api/jolpica/utils/calendarSummary";
import { filterRaces } from "@/api/jolpica/utils/filterRaces";
import { nextRace } from "@/api/jolpica/utils/nextRace";
import { winnersByRound } from "@/api/jolpica/utils/winnersByRound";
import { CalendarEmptyState } from "@/components/calendar/CalendarEmptyState";
import { CalendarFilterTabs } from "@/components/calendar/CalendarFilterTabs";
import { CalendarHeader } from "@/components/calendar/CalendarHeader";
import { CalendarSkeleton } from "@/components/calendar/CalendarSkeleton";
import { RaceList } from "@/components/calendar/RaceList";
import { WinnersErrorNotice } from "@/components/calendar/WinnersErrorNotice";
import { QueryErrorState } from "@/components/QueryErrorState";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { useSeason } from "@/hooks/useSeason";
import { useSeasonYear } from "@/hooks/useSeasonYear";
import { pageTitle } from "@/lib/pageTitle";

const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

const pageClass = "flex flex-col gap-6 md:gap-7";

export function Calendar() {
  const { season } = useSeason();
  const calendar = useCalendar(season);
  const raceWinners = useRaceWinners(season);
  const [now] = useState(() => new Date());
  const [searchParams, setSearchParams] = useSearchParams();
  const filter = parseCalendarFilter(searchParams.get(FILTER_PARAM));
  const year = useSeasonYear();
  useDocumentTitle(pageTitle(year ? `${year} calendar` : "Calendar"));

  function setFilter(next: CalendarFilter) {
    setSearchParams((params) => withCalendarFilter(params, next), { replace: true });
  }

  if (calendar.error) {
    return (
      <div className={pageClass}>
        <CalendarHeader />
        <QueryErrorState error={calendar.error} refetch={calendar.refetch} />
      </div>
    );
  }

  if (calendar.isPending) {
    return (
      <div className={pageClass}>
        <CalendarHeader isLoading />
        <CalendarSkeleton />
      </div>
    );
  }

  const races = calendar.data;
  const summary = calendarSummary(races, now);
  const winners = winnersByRound(raceWinners.data ?? []);
  const visibleRaces = filterRaces(races, filter, now);

  return (
    <div className={pageClass}>
      <CalendarHeader season={races[0]?.season} summary={summary} />
      <CalendarFilterTabs value={filter} summary={summary} onChange={setFilter} />
      {raceWinners.error && <WinnersErrorNotice error={raceWinners.error} refetch={raceWinners.refetch} />}
      {visibleRaces.length === 0 ? (
        <CalendarEmptyState filter={filter} />
      ) : (
        <RaceList
          races={visibleRaces}
          winners={winners}
          winnersStatus={raceWinners.status}
          nextRound={nextRace(races, now)?.round}
          now={now}
        />
      )}
      <p className="text-[13px] text-muted-foreground">
        Times are shown in your local time zone ({timeZone}).
      </p>
    </div>
  );
}
