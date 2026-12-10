import { jolpicaFetch } from "../client";
import type { SeasonTableResponse } from "../types/season.types";

export async function fetchSeasons(signal?: AbortSignal): Promise<string[]> {
  const data = await jolpicaFetch<SeasonTableResponse>("/seasons.json?limit=100", signal);
  return data.MRData.SeasonTable.Seasons.map(({ season }) => season).reverse();
}
