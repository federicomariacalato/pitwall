import type { MRData } from "./common.types";

export type Season = {
  season: string;
  url: string;
};

export type SeasonTableResponse = MRData<{
  SeasonTable: { Seasons: Season[] };
}>;
