import { useMemo, useState } from "react";
import type { RaceResult } from "@/api/jolpica/types/results.types";
import { useLaps } from "@/api/openf1/hooks/useLaps";
import { usePitStops } from "@/api/openf1/hooks/usePitStops";
import {
  averageLap,
  bestLap,
  driverLapTimes,
  lapDurations,
  pitOutLaps,
  slowLapThreshold,
} from "@/api/openf1/utils/lapTimes";
import { formatLapSeconds } from "@/lib/lapTime";
import { QueryErrorState } from "@/components/QueryErrorState";
import { StrategyMessage } from "@/components/strategy/StrategyMessage";
import { StrategySection } from "@/components/strategy/StrategySection";
import { DriverPicker } from "./DriverPicker";
import { defaultPair, lapDrivers, type DriverPair } from "./lapDrivers";
import { lapLines } from "./lapLines";
import { LapComparisonSkeleton } from "./LapsSkeleton";
import { LapStats } from "./LapStats";
import { lapTimeRows } from "./lapTimeRows";
import { LapTimesChart } from "./LapTimesChart";

type LapComparisonSectionProps = {
  raceName: string;
  results: RaceResult[];
  sessionKey: number | undefined;
  staleTime: number;
};

export function LapComparisonSection({ raceName, results, sessionKey, staleTime }: LapComparisonSectionProps) {
  const laps = useLaps(sessionKey, staleTime);
  const pitStops = usePitStops(sessionKey, staleTime);
  const [chosen, setChosen] = useState<DriverPair>();

  const drivers = useMemo(() => lapDrivers(results, laps.data ?? []), [results, laps.data]);
  const fallback = useMemo(() => defaultPair(drivers), [drivers]);
  const pair = chosen ?? fallback;

  const comparison = useMemo(() => {
    if (!pair || !laps.data || !pitStops.data) return undefined;
    const allLaps = laps.data;
    const stops = pitStops.data;
    const lines = lapLines(drivers, pair).map((line) => ({
      ...line,
      times: driverLapTimes(allLaps, line.driver.driverNumber, Number(line.driver.result.laps)),
      pitLaps: pitOutLaps(stops, line.driver.driverNumber),
    }));
    const allTimes = lines.flatMap((line) => line.times);
    const threshold = slowLapThreshold(allTimes);
    const best = bestLap(lapDurations(allTimes));
    if (threshold === undefined || best === undefined) return undefined;
    return {
      lines,
      threshold,
      best,
      rows: lapTimeRows(
        lines.map((line) => ({ driverNumber: line.driver.driverNumber, times: line.times })),
        threshold,
      ),
      stats: lines.map((line) => {
        const own = lapDurations(line.times);
        return { ...line, best: bestLap(own), average: averageLap(own, threshold) };
      }),
    };
  }, [drivers, pair, laps.data, pitStops.data]);

  const error = laps.error ?? pitStops.error;

  function retry() {
    if (laps.error) laps.refetch();
    if (pitStops.error) pitStops.refetch();
  }

  const names = comparison?.lines.map((line) => line.driver.result.Driver.familyName).join(" and ");

  return (
    <StrategySection
      title="Lap time comparison"
      description="Choose two drivers. Higher on the chart means a faster lap."
      aside={
        pair && (
          <DriverPicker drivers={drivers} lines={lapLines(drivers, pair)} pair={pair} onChange={setChosen} />
        )
      }
    >
      {error ? (
        <QueryErrorState error={error} refetch={retry} />
      ) : !laps.data || !pitStops.data ? (
        <LapComparisonSkeleton />
      ) : !comparison ? (
        <StrategyMessage title="No lap times">OpenF1 has no lap times for this race yet.</StrategyMessage>
      ) : (
        <>
          <LapTimesChart
            lines={comparison.lines}
            rows={comparison.rows}
            best={comparison.best}
            threshold={comparison.threshold}
            label={`Lap times of ${names} on every lap of the ${raceName}`}
          />
          <p className="text-[13px] text-muted-foreground">
            Laps slower than {formatLapSeconds(comparison.threshold)}, such as pit stops and other slow laps, sit on
            the dashed line at the bottom. Dotted vertical lines mark each driver's pit stops.
          </p>
          <LapStats stats={comparison.stats} />
          <p className="text-[13px] text-muted-foreground">
            Averages leave out laps slower than {formatLapSeconds(comparison.threshold)}.
          </p>
        </>
      )}
    </StrategySection>
  );
}
