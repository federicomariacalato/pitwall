import { useMemo, useState } from "react";
import type { RaceResult } from "@/api/jolpica/types/results.types";
import { useLaps } from "@/api/openf1/hooks/useLaps";
import { usePitStops } from "@/api/openf1/hooks/usePitStops";
import { StrategySection } from "@/components/strategy/StrategySection";
import { DriverPicker } from "./DriverPicker";
import { defaultPair, lapDrivers, type DriverPair } from "./lapDrivers";
import { lapLines } from "./lapLines";

type LapComparisonSectionProps = {
  results: RaceResult[];
  sessionKey: number | undefined;
  staleTime: number;
};

export function LapComparisonSection({ results, sessionKey, staleTime }: LapComparisonSectionProps) {
  const laps = useLaps(sessionKey, staleTime);
  const pitStops = usePitStops(sessionKey, staleTime);
  const [chosen, setChosen] = useState<DriverPair>();

  const drivers = useMemo(() => lapDrivers(results, laps.data ?? []), [results, laps.data]);
  const pair = chosen ?? defaultPair(drivers);
  const lines = pair ? lapLines(drivers, pair) : [];

  return (
    <StrategySection
      title="Lap time comparison"
      description="Choose two drivers. Higher on the chart means a faster lap."
      aside={pair && <DriverPicker drivers={drivers} lines={lines} pair={pair} onChange={setChosen} />}
    >
      <p className="text-sm text-muted-foreground">
        {pitStops.data ? `${pitStops.data.length} pit stops` : "Loading"}
      </p>
    </StrategySection>
  );
}
