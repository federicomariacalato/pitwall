import { jolpicaFetch } from "../client";
import type {
  ConstructorStanding,
  ConstructorStandingsResponse,
  DriverStanding,
  DriverStandingsResponse,
  SeasonStandings,
} from "../types/standings.types";

const PAGE_SIZE = 100;

export async function fetchDriverStandings(
  season: string,
  signal?: AbortSignal,
): Promise<SeasonStandings<DriverStanding>> {
  const path = `/${season}/driverstandings.json?limit=${PAGE_SIZE}`;
  const data = await jolpicaFetch<DriverStandingsResponse>(path, signal);
  const total = Number(data.MRData.total);
  const list = data.MRData.StandingsTable.StandingsLists[0];
  const standings = list?.DriverStandings ?? [];

  while (standings.length > 0 && standings.length < total) {
    const page = await jolpicaFetch<DriverStandingsResponse>(
      `${path}&offset=${standings.length}`,
      signal,
    );
    const rows = page.MRData.StandingsTable.StandingsLists[0]?.DriverStandings ?? [];
    if (rows.length === 0) break;
    standings.push(...rows);
  }

  return { round: list?.round, standings };
}

export async function fetchConstructorStandings(
  season: string,
  signal?: AbortSignal,
): Promise<SeasonStandings<ConstructorStanding>> {
  const data = await jolpicaFetch<ConstructorStandingsResponse>(
    `/${season}/constructorstandings.json?limit=${PAGE_SIZE}`,
    signal,
  );
  const list = data.MRData.StandingsTable.StandingsLists[0];
  return { round: list?.round, standings: list?.ConstructorStandings ?? [] };
}
