import { History } from "lucide-react";
import { Link } from "react-router-dom";
import { useSeason } from "@/hooks/useSeason";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { bannerClass } from "../bannerClass";

export function PastSeasonBanner() {
  const { season, pathFor } = useSeason();

  return (
    <Card className={bannerClass}>
      <div className="ml-(--card-spacing) flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary md:size-11 max-sm:hidden">
        <History className="size-5" />
      </div>
      <CardHeader className="min-w-0 flex-1 gap-0.5 px-0 max-sm:px-(--card-spacing)">
        <p className="font-heading text-xs font-semibold tracking-[0.2em] text-primary uppercase">
          Past season
        </p>
        <CardTitle className="font-heading text-2xl leading-tight font-bold tracking-wide uppercase">
          Season {season}
        </CardTitle>
        <CardDescription>Final race and championship standings.</CardDescription>
      </CardHeader>
      <Link
        to={pathFor("/calendar")}
        className="mx-(--card-spacing) text-sm font-medium whitespace-nowrap text-primary hover:underline sm:ml-0"
      >
        Full calendar →
      </Link>
    </Card>
  );
}
