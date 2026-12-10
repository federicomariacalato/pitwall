import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader } from "../ui/card";
import { sectionClass } from "../sectionClass";
import { DriverStandingsList } from "./DriverStandingsList";
import { ConstructorStandingsList } from "./ConstructorStandingsList";
import { seasonPath } from "@/api/jolpica/utils/season";

type ChampionshipCardProps = {
  season: string;
  note?: string;
};

export function ChampionshipCard({ season, note }: ChampionshipCardProps) {
  const standingsPath = seasonPath("/standings", season);

  return (
    <Card className={sectionClass}>
      <CardHeader className="flex items-end justify-between gap-4 px-0 md:px-(--card-spacing)">
        <div className="flex min-w-0 flex-col gap-1">
          <h2 className="font-heading text-[28px] leading-[1.05] font-bold tracking-wide uppercase md:text-[32px]">
            Championship
          </h2>
          {note && <p className="text-sm text-muted-foreground">{note}</p>}
        </div>
        <Link
          to={standingsPath}
          className="text-sm font-medium whitespace-nowrap text-primary hover:underline max-md:hidden"
        >
          Full standings →
        </Link>
      </CardHeader>
      <CardContent className="flex flex-col gap-4 max-md:rounded-xl max-md:border max-md:border-border max-md:bg-card max-md:p-4 md:gap-6">
        <DriverStandingsList season={season} />
        <ConstructorStandingsList season={season} />
      </CardContent>
      <Link
        to={standingsPath}
        className="flex min-h-12 items-center justify-center rounded-[10px] bg-secondary font-semibold text-primary md:hidden"
      >
        Full standings →
      </Link>
    </Card>
  );
}
