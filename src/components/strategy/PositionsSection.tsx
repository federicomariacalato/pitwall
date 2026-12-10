import { lazy, Suspense, useMemo } from "react";
import type { RaceResult } from "@/api/jolpica/types/results.types";
import { biggestClimbs } from "@/api/jolpica/utils/biggestClimbs";
import { isSecondDriver } from "@/api/jolpica/utils/teammates";
import { useLaps } from "@/api/openf1/hooks/useLaps";
import { usePositions } from "@/api/openf1/hooks/usePositions";
import { lapPositions } from "@/api/openf1/utils/lapPositions";
import { lapsLed } from "@/api/openf1/utils/lapsLed";
import { ChartSkeleton } from "@/components/ChartSkeleton";
import { ChartTable } from "@/components/ChartTable";
import { driverCode } from "@/api/jolpica/utils/driverName";
import { QueryErrorState } from "@/components/QueryErrorState";
import { PositionsLegend } from "./PositionsLegend";
import { positionRows, positionTableRows } from "./positionRows";
import { RaceFacts } from "./RaceFacts";
import { StrategyMessage } from "@/components/race/StrategyMessage";
import { StrategySection } from "@/components/race/StrategySection";
import { PositionsSkeleton } from "./StrategySkeleton";

const PositionsChart = lazy(() => import("./PositionsChart").then((module) => ({ default: module.PositionsChart })));

const POSITION_DRIVERS = 10;

type PositionsSectionProps = {
  raceName: string;
  results: RaceResult[];
  sessionKey: number | undefined;
  staleTime: number;
  totalLaps: number;
};

export function PositionsSection({ raceName, results, sessionKey, staleTime, totalLaps }: PositionsSectionProps) {
  const positions = usePositions(sessionKey, staleTime);
  const laps = useLaps(sessionKey, staleTime);
  const error = positions.error ?? laps.error;

  const lines = useMemo(
    () =>
      results.slice(0, POSITION_DRIVERS).map((result, index) => ({
        result,
        driverNumber: Number(result.number),
        dashed: isSecondDriver(results, index),
      })),
    [results],
  );

  const byLap = useMemo(() => {
    if (!positions.data || !laps.data) return undefined;
    const limits = new Map(results.map((result) => [Number(result.number), Number(result.laps)]));
    return lapPositions(positions.data, laps.data, limits);
  }, [positions.data, laps.data, results]);

  const rows = useMemo(
    () => (byLap ? positionRows(byLap, lines.map((line) => line.driverNumber)) : []),
    [byLap, lines],
  );

  function retry() {
    if (positions.error) positions.refetch();
    if (laps.error) laps.refetch();
  }

  return (
    <StrategySection
      title="Positions lap by lap"
      description="Top 10 finishers. Teammates share the team colour, the second driver is dashed."
    >
      {error ? (
        <QueryErrorState error={error} refetch={retry} />
      ) : !byLap ? (
        <PositionsSkeleton />
      ) : rows.length === 0 ? (
        <StrategyMessage title="No position data">OpenF1 has no lap positions for this race yet.</StrategyMessage>
      ) : (
        <>
          <Suspense fallback={<ChartSkeleton className="h-65 md:h-98" />}>
            <PositionsChart
              lines={lines}
              rows={rows}
              label={`Position of the top ten finishers on every lap of the ${raceName}`}
            />
          </Suspense>
          <PositionsLegend lines={lines} />
          <ChartTable
            caption={`Position of the top ten finishers on every lap of the ${raceName}`}
            headers={["Lap", ...lines.map((line) => driverCode(line.result.Driver))]}
            rows={positionTableRows(rows, lines.map((line) => line.driverNumber))}
          />
          <RaceFacts
            climbs={biggestClimbs(results, 2)}
            leader={lapsLed(byLap)[0]}
            results={results}
            totalLaps={totalLaps}
          />
        </>
      )}
    </StrategySection>
  );
}
