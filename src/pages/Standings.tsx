import { useCalendar } from "@/api/jolpica/hooks/useCalendar";
import { useConstructorStandings } from "@/api/jolpica/hooks/useConstructorStandings";
import { useDriverStandings } from "@/api/jolpica/hooks/useDriverStandings";
import { raceOfRound } from "@/api/jolpica/utils/raceOfRound";
import {
  CONSTRUCTORS_FIRST_SEASON,
  hasConstructorsChampionship,
} from "@/api/jolpica/utils/season";
import { ConstructorStandingsTable } from "@/components/standings/ConstructorStandingsTable";
import { DriverStandingsTable } from "@/components/standings/DriverStandingsTable";
import { StandingsHeader } from "@/components/standings/StandingsHeader";
import { StandingsPanel } from "@/components/standings/StandingsPanel";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { useSeason } from "@/hooks/useSeason";
import { useSeasonYear } from "@/hooks/useSeasonYear";
import { pageTitle } from "@/lib/pageTitle";
import { cn } from "@/lib/utils";

const noStandingsYet = {
  title: "No standings yet",
  description: "The first race of the season hasn't been run yet.",
};

const noConstructorsChampionship = {
  title: "No constructors' championship",
  description: `The constructors' championship started in ${CONSTRUCTORS_FIRST_SEASON}.`,
};

const panelClass = "flex min-w-0 flex-col gap-3.5";

export function Standings() {
  const { season } = useSeason();
  const drivers = useDriverStandings(season);
  const constructors = useConstructorStandings(season);
  const calendar = useCalendar(season);
  const round = drivers.data?.round;
  const race = raceOfRound(calendar.data ?? [], round);
  const year = useSeasonYear();
  useDocumentTitle(pageTitle(year ? `${year} standings` : "Standings"));

  return (
    <div className="flex flex-col gap-6 md:gap-7">
      <StandingsHeader round={round} raceName={race?.raceName} />
      <div className="flex flex-wrap items-start gap-6">
        <StandingsPanel
          title="Drivers"
          query={drivers}
          skeletonRows={10}
          emptyMessage={noStandingsYet}
          className={cn(panelClass, "flex-[2_1_620px]")}
        >
          {(standings) => <DriverStandingsTable standings={standings} />}
        </StandingsPanel>
        <StandingsPanel
          title="Constructors"
          query={constructors}
          skeletonRows={6}
          emptyMessage={
            hasConstructorsChampionship(season) ? noStandingsYet : noConstructorsChampionship
          }
          className={cn(panelClass, "flex-[1_1_360px]")}
        >
          {(standings) => <ConstructorStandingsTable standings={standings} />}
        </StandingsPanel>
      </div>
    </div>
  );
}
