import { useState } from "react";
import type { Race } from "@/api/jolpica/types/race.types";
import { sessionStart } from "@/api/jolpica/utils/sessionStart";
import { raceDataStaleTime } from "../utils/raceDataStaleTime";
import { findRaceSessionKey, hasOpenF1Data } from "../utils/raceSession";
import { useRaceSessions } from "./useRaceSessions";

export function useRaceSession(race: Race) {
  const [now] = useState(() => new Date());
  const available = hasOpenF1Data(race.season);
  const sessions = useRaceSessions(race.season, available);

  return {
    available,
    sessions,
    sessionKey: findRaceSessionKey(sessions.data ?? [], race.date),
    staleTime: raceDataStaleTime(sessionStart(race), now),
  };
}
