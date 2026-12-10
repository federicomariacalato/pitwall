import { Link } from "react-router-dom";
import type { Race } from "@/api/jolpica/types/race.types";
import { lapsLabel } from "@/api/jolpica/utils/raceOutcome";
import { raceDay, weekendDates } from "@/api/jolpica/utils/weekendDates";
import { useSeason } from "@/hooks/useSeason";
import { eyebrowClass } from "./raceText";

type RaceHeaderProps = {
  race?: Race;
  laps?: string;
};

export function RaceHeader({ race, laps }: RaceHeaderProps) {
  const { pathFor } = useSeason();

  return (
    <div className="flex flex-col gap-1.5">
      <Link
        to={pathFor("/calendar")}
        className="-mt-2 flex min-h-11 items-center self-start text-sm text-muted-foreground hover:text-primary md:mt-0 md:min-h-0"
      >
        ← Calendar
      </Link>
      {race && (
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <p className={eyebrowClass}>
            Round {race.round} · <span className="max-md:hidden">{weekendDates(race)}</span>
            <span className="md:hidden">{raceDay(race.date)}</span>
          </p>
          {race.Sprint && (
            <span className="rounded-md border border-primary px-2 text-xs font-semibold tracking-[0.06em] text-primary uppercase">
              Sprint weekend
            </span>
          )}
        </div>
      )}
      <h1 className="font-heading text-[40px] leading-none font-bold tracking-[0.02em] uppercase md:text-[56px]">
        {race?.raceName ?? "Race"}
      </h1>
      {race && (
        <p className="text-sm text-muted-foreground md:text-base">
          {race.Circuit.circuitName}
          <span className="max-md:hidden">
            {" · "}
            {race.Circuit.Location.locality}, {race.Circuit.Location.country}
          </span>
          {laps && ` · ${lapsLabel(Number(laps))}`}
        </p>
      )}
    </div>
  );
}
