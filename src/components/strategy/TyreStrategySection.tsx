import { useMemo } from "react";
import type { RaceResult } from "@/api/jolpica/types/results.types";
import { useStints } from "@/api/openf1/hooks/useStints";
import { driverStints } from "@/api/openf1/utils/stints";
import { QueryErrorState } from "@/components/QueryErrorState";
import { StrategyMessage } from "@/components/race/StrategyMessage";
import { StrategySection } from "@/components/race/StrategySection";
import { TyreStrategySkeleton } from "./StrategySkeleton";
import { TyreLegend } from "./TyreLegend";
import { TyreStrategyChart } from "./TyreStrategyChart";

const STRATEGY_DRIVERS = 12;

type TyreStrategySectionProps = {
  results: RaceResult[];
  sessionKey: number | undefined;
  staleTime: number;
  totalLaps: number;
};

export function TyreStrategySection({ results, sessionKey, staleTime, totalLaps }: TyreStrategySectionProps) {
  const stints = useStints(sessionKey, staleTime);

  const rows = useMemo(
    () =>
      results.slice(0, STRATEGY_DRIVERS).map((result) => ({
        result,
        stints: driverStints(stints.data ?? [], Number(result.number), Number(result.laps)),
      })),
    [results, stints.data],
  );

  const compounds = new Set(rows.flatMap((row) => row.stints.map((stint) => stint.compound)));
  const hasData = rows.some((row) => row.stints.length > 0);

  return (
    <StrategySection
      title="Tyre strategy"
      description="Top 12 finishers. The number inside each stint is its length in laps."
      aside={hasData && <TyreLegend compounds={compounds} />}
    >
      {stints.error ? (
        <QueryErrorState error={stints.error} refetch={stints.refetch} />
      ) : !stints.data ? (
        <TyreStrategySkeleton />
      ) : hasData ? (
        <TyreStrategyChart rows={rows} totalLaps={totalLaps} />
      ) : (
        <StrategyMessage title="No tyre data">OpenF1 has no stints for this race yet.</StrategyMessage>
      )}
    </StrategySection>
  );
}
