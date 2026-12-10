import { jolpicaFetch } from "../client";
import type {
  ConstructorStanding,
  ConstructorStandingsResponse,
  DriverStanding,
  DriverStandingsResponse,
} from "../types/standings.types";

export async function fetchDriverStandings(
  season = "current",
  signal?: AbortSignal,
): Promise<DriverStanding[]> {
  const data = await jolpicaFetch<DriverStandingsResponse>(
    `/${season}/driverstandings.json?limit=100`,
    signal,
  );
  return data.MRData.StandingsTable.StandingsLists[0]?.DriverStandings ?? [];
}

export async function fetchConstructorStandings(
  season = "current",
  signal?: AbortSignal,
): Promise<ConstructorStanding[]> {
  const data = await jolpicaFetch<ConstructorStandingsResponse>(
    `/${season}/constructorstandings.json?limit=100`,
    signal,
  );
  return (
    data.MRData.StandingsTable.StandingsLists[0]?.ConstructorStandings ?? []
  );
}
