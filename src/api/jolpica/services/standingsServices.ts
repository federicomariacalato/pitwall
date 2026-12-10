import { jolpicaFetch } from "../client";
import type {
  ConstructorStanding,
  ConstructorStandingsResponse,
  DriverStanding,
  DriverStandingsResponse,
  SeasonStandings,
} from "../types/standings.types";

export async function fetchDriverStandings(
  season: string,
  signal?: AbortSignal,
): Promise<SeasonStandings<DriverStanding>> {
  const data = await jolpicaFetch<DriverStandingsResponse>(
    `/${season}/driverstandings.json?limit=100`,
    signal,
  );
  const list = data.MRData.StandingsTable.StandingsLists[0];
  return { round: list?.round, standings: list?.DriverStandings ?? [] };
}

export async function fetchConstructorStandings(
  season: string,
  signal?: AbortSignal,
): Promise<SeasonStandings<ConstructorStanding>> {
  const data = await jolpicaFetch<ConstructorStandingsResponse>(
    `/${season}/constructorstandings.json?limit=100`,
    signal,
  );
  const list = data.MRData.StandingsTable.StandingsLists[0];
  return { round: list?.round, standings: list?.ConstructorStandings ?? [] };
}
