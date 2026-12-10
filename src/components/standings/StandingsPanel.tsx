import type { ReactNode } from "react";
import type { UseQueryResult } from "@tanstack/react-query";
import type { SeasonStandings } from "@/api/jolpica/types/standings.types";
import { QueryErrorState } from "../QueryErrorState";
import { StandingsEmptyState } from "./StandingsEmptyState";
import { StandingsSkeleton } from "./StandingsSkeleton";

type StandingsPanelProps<Standing> = {
  title: string;
  query: UseQueryResult<SeasonStandings<Standing>>;
  skeletonRows: number;
  emptyMessage: { title: string; description: string };
  className?: string;
  children: (standings: Standing[]) => ReactNode;
};

function PanelContent<Standing>({
  title,
  query,
  skeletonRows,
  emptyMessage,
  children,
}: StandingsPanelProps<Standing>) {
  if (query.error) return <QueryErrorState error={query.error} refetch={query.refetch} />;

  if (query.isPending) {
    return <StandingsSkeleton rows={skeletonRows} label={`Loading ${title.toLowerCase()} standings`} />;
  }

  if (query.data.standings.length === 0) return <StandingsEmptyState {...emptyMessage} />;

  return children(query.data.standings);
}

export function StandingsPanel<Standing>(props: StandingsPanelProps<Standing>) {
  return (
    <section className={props.className}>
      <h2 className="font-heading text-[28px] leading-tight font-bold tracking-wide uppercase">
        {props.title}
      </h2>
      <PanelContent {...props} />
    </section>
  );
}
