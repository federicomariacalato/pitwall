import type { MRData } from "./common.types";
import type { Constructor, Driver } from "./results.types";

export type DriverStanding = {
  position?: string;
  positionText: string;
  Driver: Driver;
  Constructors: Constructor[];
  points: string;
  wins: string;
};

export type ConstructorStanding = {
  position?: string;
  positionText: string;
  Constructor: Constructor;
  points: string;
  wins: string;
};

export type DriverStandingsResponse = MRData<{
  StandingsTable: {
    season: string;
    round: string;
    StandingsLists: {
      season: string;
      round: string;
      DriverStandings: DriverStanding[];
    }[];
  };
}>;

export type ConstructorStandingsResponse = MRData<{
  StandingsTable: {
    season: string;
    round: string;
    StandingsLists: {
      season: string;
      round: string;
      ConstructorStandings: ConstructorStanding[];
    }[];
  };
}>;

export type SeasonStandings<Standing> = {
  round?: string;
  standings: Standing[];
};
