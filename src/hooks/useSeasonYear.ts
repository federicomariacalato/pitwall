import { useCalendar } from "@/api/jolpica/hooks/useCalendar";
import { CURRENT_SEASON } from "@/api/jolpica/utils/season";
import { useSeason } from "./useSeason";

export function useSeasonYear(): string | undefined {
  const { season } = useSeason();
  const current = useCalendar(CURRENT_SEASON);
  return season === CURRENT_SEASON ? current.data?.[0]?.season : season;
}
