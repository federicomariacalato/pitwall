import { useCalendar } from "@/api/jolpica/hooks/useCalendar";
import { useConstructorStandings } from "@/api/jolpica/hooks/useConstructorStandings";
import { useDriverStandings } from "@/api/jolpica/hooks/useDriverStandings";
import { raceOfRound } from "@/api/jolpica/utils/raceOfRound";
import { ConstructorStandingsTable } from "@/components/standings/ConstructorStandingsTable";
import { DriverStandingsTable } from "@/components/standings/DriverStandingsTable";
import { StandingsHeader } from "@/components/standings/StandingsHeader";
import { useSeason } from "@/hooks/useSeason";

export function Standings() {
  const { season } = useSeason();
  const drivers = useDriverStandings(season);
  const constructors = useConstructorStandings(season);
  const calendar = useCalendar(season);
  const round = drivers.data?.round;
  const race = raceOfRound(calendar.data ?? [], round);

  return (
    <div className="flex flex-col gap-7">
      <StandingsHeader round={round} raceName={race?.raceName} />
      <div className="flex flex-wrap items-start gap-6">
        <section className="flex min-w-0 flex-[2_1_620px] flex-col gap-3.5">
          <h2 className="font-heading text-[28px] font-bold tracking-wide uppercase">Drivers</h2>
          <DriverStandingsTable standings={drivers.data?.standings ?? []} />
        </section>
        <section className="flex min-w-0 flex-[1_1_360px] flex-col gap-3.5">
          <h2 className="font-heading text-[28px] font-bold tracking-wide uppercase">
            Constructors
          </h2>
          <ConstructorStandingsTable standings={constructors.data?.standings ?? []} />
        </section>
      </div>
    </div>
  );
}
