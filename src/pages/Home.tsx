import { useState } from "react";
import { useRaceResults } from "@/api/jolpica/hooks/useRaceResults";
import { LAST_ROUND } from "@/api/jolpica/utils/round";
import { isPastSeason, previousSeason } from "@/api/jolpica/utils/season";
import { ChampionshipCard } from "@/components/championship/ChampionshipCard";
import { LastRaceCard } from "@/components/lastRace/LastRaceCard";
import { NextRaceCard } from "@/components/nextRace/NextRaceCard";
import { PastSeasonBanner } from "@/components/nextRace/PastSeasonBanner";
import { UpcomingRacesCard } from "@/components/upcomingRaces/UpcomingRacesCard";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { useSeason } from "@/hooks/useSeason";
import { pageTitle } from "@/lib/pageTitle";

export function Home() {
  const { season } = useSeason();
  const [now] = useState(() => new Date());
  const isPast = isPastSeason(season, now);
  const lastRace = useRaceResults(season, LAST_ROUND);
  const beforeFirstRace = !isPast && lastRace.data === null;
  const resultsSeason = beforeFirstRace ? previousSeason(now) : season;
  useDocumentTitle(pageTitle(isPast ? `${season} season` : undefined));

  return (
    <div className="flex flex-col gap-7 md:gap-10">
      {isPast ? <PastSeasonBanner /> : <NextRaceCard />}
      <div className="grid items-start gap-6 lg:grid-cols-[560fr_460fr]">
        <LastRaceCard
          season={resultsSeason}
          label={beforeFirstRace ? `${resultsSeason} final race` : isPast ? "Final race" : "Last race"}
        />
        <ChampionshipCard
          season={resultsSeason}
          note={beforeFirstRace ? `Final standings of the ${resultsSeason} season.` : undefined}
        />
      </div>
      {!isPast && <UpcomingRacesCard />}
    </div>
  );
}
