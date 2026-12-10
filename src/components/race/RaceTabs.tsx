import { NavLink } from "react-router-dom";
import { useSeason } from "@/hooks/useSeason";
import { cn } from "@/lib/utils";
import { raceSections } from "./raceSections";

type RaceTabsProps = {
  round: string;
};

export function RaceTabs({ round }: RaceTabsProps) {
  const { pathFor } = useSeason();

  return (
    <nav
      aria-label="Race sections"
      className="-mx-4 flex gap-2 overflow-x-auto border-b border-border px-4 md:mx-0 md:flex-wrap md:px-0"
    >
      {raceSections.map(({ path, label }) => (
        <NavLink
          key={label}
          to={pathFor(`/race/${round}${path}`)}
          end
          className={({ isActive }) =>
            cn(
              "-mb-px flex min-h-11 shrink-0 items-center border-b-2 px-4 whitespace-nowrap transition-colors",
              isActive
                ? "border-primary font-semibold text-foreground"
                : "border-transparent font-medium text-muted-foreground hover:text-foreground",
            )
          }
        >
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
