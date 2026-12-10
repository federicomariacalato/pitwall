import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { useSeason } from "@/hooks/useSeason";

type RaceMessageProps = {
  title: string;
  children: ReactNode;
};

export function RaceMessage({ title, children }: RaceMessageProps) {
  const { pathFor } = useSeason();

  return (
    <div className="flex flex-col items-center gap-1 rounded-xl border border-dashed border-border px-5 py-8 text-center">
      <p className="font-heading text-xl leading-tight font-bold tracking-wide uppercase">{title}</p>
      <p className="text-sm text-muted-foreground">{children}</p>
      <Link
        to={pathFor("/calendar")}
        className="mt-2 flex min-h-11 items-center text-sm font-medium text-primary hover:underline"
      >
        Go to the calendar →
      </Link>
    </div>
  );
}
