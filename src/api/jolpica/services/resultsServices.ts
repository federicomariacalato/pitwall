import { jolpicaFetch } from "../client";
import type {
  RaceResultsResponse,
  RaceWithResults,
} from "../types/results.types";

const PAGE_SIZE = 100;

export async function fetchRaceResults(
  season: string,
  round: string,
  signal?: AbortSignal,
): Promise<RaceWithResults | undefined> {
  const path = `/${season}/${round}/results.json?limit=${PAGE_SIZE}`;
  const data = await jolpicaFetch<RaceResultsResponse>(path, signal);
  const race = data.MRData.RaceTable.Races[0];
  if (!race) return undefined;

  const total = Number(data.MRData.total);
  const results = [...race.Results];

  while (results.length < total) {
    const page = await jolpicaFetch<RaceResultsResponse>(
      `${path}&offset=${results.length}`,
      signal,
    );
    const rows = page.MRData.RaceTable.Races[0]?.Results ?? [];
    if (rows.length === 0) break;
    results.push(...rows);
  }

  return { ...race, Results: results };
}

export async function fetchLastRace(
  season: string,
  signal?: AbortSignal,
): Promise<RaceWithResults | undefined> {
  const data = await jolpicaFetch<RaceResultsResponse>(
    `/${season}/last/results.json?limit=100`,
    signal,
  );
  return data.MRData.RaceTable.Races[0];
}

export async function fetchRaceWinners(
  season: string,
  signal?: AbortSignal,
): Promise<RaceWithResults[]> {
  const data = await jolpicaFetch<RaceResultsResponse>(
    `/${season}/results/1.json?limit=100`,
    signal,
  );
  return data.MRData.RaceTable.Races;
}
