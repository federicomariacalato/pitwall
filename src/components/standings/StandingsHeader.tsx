type StandingsHeaderProps = {
  round?: string;
  raceName?: string;
};

export function StandingsHeader({ round, raceName }: StandingsHeaderProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {round && (
        <p className="font-heading text-xs font-semibold tracking-[0.2em] text-primary uppercase">
          After round {round}
          {raceName && ` · ${raceName}`}
        </p>
      )}
      <h1 className="font-heading text-4xl leading-none font-bold tracking-wide uppercase md:text-6xl">
        Standings
      </h1>
    </div>
  );
}
