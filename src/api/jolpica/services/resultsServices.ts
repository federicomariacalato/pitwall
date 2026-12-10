import { jolpicaFetch } from "../client";
import type {
  RaceResultsResponse,
  RaceWithResults,
} from "../types/results.types";

export async function fetchLastRace(
  season = "current",
  signal?: AbortSignal,
): Promise<RaceWithResults | undefined> {
  const data = await jolpicaFetch<RaceResultsResponse>(
    `/${season}/last/results.json?limit=100`,
    signal,
  );
  return data.MRData.RaceTable.Races[0];
}

export async function fetchRaceWinners(
  season = "current",
  signal?: AbortSignal,
): Promise<RaceWithResults[]> {
  const data = await jolpicaFetch<RaceResultsResponse>(
    `/${season}/results/1.json?limit=100`,
    signal,
  );
  return data.MRData.RaceTable.Races;
}
