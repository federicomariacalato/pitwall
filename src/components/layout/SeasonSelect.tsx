import { useEffect, useRef, useState } from "react";
import { useCalendar } from "@/api/jolpica/hooks/useCalendar";
import { useSeasons } from "@/api/jolpica/hooks/useSeasons";
import { CURRENT_SEASON } from "@/api/jolpica/utils/season";
import { useSeason } from "@/hooks/useSeason";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

function CurrentSeasonLabel() {
  const { data } = useCalendar(CURRENT_SEASON);
  const year = data?.[0]?.season;

  return year ? `Season ${year}` : "Current season";
}

export function SeasonSelect() {
  const { season, setSeason } = useSeason();
  const [wantsList, setWantsList] = useState(false);
  const seasons = useSeasons(wantsList);
  const latest = seasons.data?.[0];
  const value = season === latest ? CURRENT_SEASON : season;
  const listRef = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  function scrollToSelected() {
    listRef.current?.querySelector("[data-selected]")?.scrollIntoView({ block: "nearest" });
  }

  useEffect(() => {
    if (isOpen && seasons.data) scrollToSelected();
  }, [isOpen, seasons.data]);

  function handleOpenChange(open: boolean) {
    setWantsList(true);
    setIsOpen(open);
    if (open && seasons.isError) seasons.refetch();
  }

  function showSelected(open: boolean) {
    if (open) scrollToSelected();
  }

  return (
    <Select
      value={value}
      onValueChange={(next) => next && setSeason(next)}
      onOpenChange={handleOpenChange}
      onOpenChangeComplete={showSelected}
    >
      <SelectTrigger
        aria-label="Season"
        onPointerEnter={() => setWantsList(true)}
        onFocus={() => setWantsList(true)}
        className="h-9 border-0 bg-secondary px-3.5 font-medium hover:bg-secondary/80 dark:bg-secondary dark:hover:bg-secondary/80"
      >
        <SelectValue>
          {(selected: string) =>
            selected === CURRENT_SEASON ? <CurrentSeasonLabel /> : `Season ${selected}`
          }
        </SelectValue>
      </SelectTrigger>
      <SelectContent ref={listRef} className="max-h-[min(var(--available-height),20rem)] min-w-40">
        {seasons.data?.map((year) => (
          <SelectItem
            key={year}
            value={year === latest ? CURRENT_SEASON : year}
            className="min-h-11 md:min-h-8"
          >
            Season {year}
          </SelectItem>
        ))}
        {seasons.isPending && (
          <p role="status" className="px-1.5 py-1 text-sm text-muted-foreground">
            Loading seasons…
          </p>
        )}
        {seasons.isError && (
          <p role="alert" className="px-1.5 py-1 text-sm text-muted-foreground">
            Couldn't load the seasons.
          </p>
        )}
      </SelectContent>
    </Select>
  );
}
