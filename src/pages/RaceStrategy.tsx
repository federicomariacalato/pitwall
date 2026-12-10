import { useMemo, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { biggestClimbs } from "@/api/jolpica/utils/biggestClimbs";
import { sessionStart } from "@/api/jolpica/utils/sessionStart";
import { isSecondDriver } from "@/api/jolpica/utils/teammates";
import { useLaps } from "@/api/openf1/hooks/useLaps";
import { usePositions } from "@/api/openf1/hooks/usePositions";
import { useRaceSessions } from "@/api/openf1/hooks/useRaceSessions";
import { useStints } from "@/api/openf1/hooks/useStints";
import { lapPositions } from "@/api/openf1/utils/lapPositions";
import { lapsLed } from "@/api/openf1/utils/lapsLed";
import { raceDataStaleTime } from "@/api/openf1/utils/raceDataStaleTime";
import { findRaceSessionKey, hasOpenF1Data } from "@/api/openf1/utils/raceSession";
import { driverStints } from "@/api/openf1/utils/stints";
import { PositionsChart } from "@/components/strategy/PositionsChart";
import { PositionsLegend } from "@/components/strategy/PositionsLegend";
import { positionRows } from "@/components/strategy/positionRows";
import { RaceFacts } from "@/components/strategy/RaceFacts";
import { StrategySection } from "@/components/strategy/StrategySection";
import { TyreLegend } from "@/components/strategy/TyreLegend";
import { TyreStrategyChart } from "@/components/strategy/TyreStrategyChart";
import type { RaceOutletContext } from "./Race";

const STRATEGY_DRIVERS = 12;
const POSITION_DRIVERS = 10;

export function RaceStrategy() {
  const { race } = useOutletContext<RaceOutletContext>();
  const [now] = useState(() => new Date());
  const available = hasOpenF1Data(race.season);
  const sessions = useRaceSessions(race.season, available);
  const sessionKey = findRaceSessionKey(sessions.data ?? [], race.date);
  const staleTime = raceDataStaleTime(sessionStart(race), now);
  const stints = useStints(sessionKey, staleTime);
  const positions = usePositions(sessionKey, staleTime);
  const laps = useLaps(sessionKey, staleTime);

  const results = race.Results;
  const totalLaps = Number(results[0]?.laps ?? 0);

  const strategyRows = useMemo(
    () =>
      results.slice(0, STRATEGY_DRIVERS).map((result) => ({
        result,
        stints: driverStints(stints.data ?? [], Number(result.number), Number(result.laps)),
      })),
    [results, stints.data],
  );

  const byLap = useMemo(
    () => (positions.data && laps.data ? lapPositions(positions.data, laps.data) : undefined),
    [positions.data, laps.data],
  );

  const lines = useMemo(
    () =>
      results.slice(0, POSITION_DRIVERS).map((result, index) => ({
        result,
        driverNumber: Number(result.number),
        dashed: isSecondDriver(results, index),
      })),
    [results],
  );

  const rows = useMemo(
    () => (byLap ? positionRows(byLap, lines.map((line) => line.driverNumber)) : []),
    [byLap, lines],
  );

  const compounds = new Set(strategyRows.flatMap((row) => row.stints.map((stint) => stint.compound)));

  return (
    <div className="flex flex-col gap-7 md:gap-8">
      {stints.data && (
        <StrategySection
          title="Tyre strategy"
          description="Top 12 finishers. The number inside each stint is its length in laps."
          aside={<TyreLegend compounds={compounds} />}
        >
          <TyreStrategyChart rows={strategyRows} totalLaps={totalLaps} />
        </StrategySection>
      )}
      {byLap && (
        <StrategySection
          title="Positions lap by lap"
          description="Top 10 finishers. Teammates share the team colour, the second driver is dashed."
        >
          <PositionsChart
            lines={lines}
            rows={rows}
            label={`Position of the top ten finishers on every lap of the ${race.raceName}`}
          />
          <PositionsLegend lines={lines} />
          <RaceFacts
            climbs={biggestClimbs(results, 2)}
            leader={lapsLed(byLap)[0]}
            results={results}
            totalLaps={totalLaps}
          />
        </StrategySection>
      )}
    </div>
  );
}
