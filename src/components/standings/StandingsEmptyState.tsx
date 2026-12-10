type StandingsEmptyStateProps = {
  title: string;
  description: string;
};

export function StandingsEmptyState({ title, description }: StandingsEmptyStateProps) {
  return (
    <div className="flex flex-col gap-1 rounded-xl border border-dashed border-border px-5 py-8 text-center">
      <p className="font-heading text-xl leading-tight font-bold tracking-wide uppercase">{title}</p>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
