import { formatLapTime } from "@/lib/lapTime";
import type { LapLine } from "./lapLines";

export type LapStat = LapLine & {
  best?: number;
  average?: number;
};

type LapStatsProps = {
  stats: LapStat[];
};

function StatCard({ label, value, color }: { label: string; value?: number; color?: string }) {
  return (
    <div className="flex flex-col rounded-[10px] bg-secondary px-4 py-3">
      <span className="text-[13px] text-muted-foreground">{label}</span>
      <span className="text-xl font-semibold tabular-nums" style={color ? { color } : undefined}>
        {value === undefined ? "–" : formatLapTime(value)}
      </span>
    </div>
  );
}

export function LapStats({ stats }: LapStatsProps) {
  return (
    <div className="grid grid-cols-2 gap-2.5 md:grid-cols-4 md:gap-3">
      {stats.map(({ driver, color, best }) => (
        <StatCard
          key={`best-${driver.driverNumber}`}
          label={`Best lap · ${driver.result.Driver.familyName}`}
          value={best}
          color={color}
        />
      ))}
      {stats.map(({ driver, average }) => (
        <StatCard
          key={`average-${driver.driverNumber}`}
          label={`Average lap · ${driver.result.Driver.familyName}`}
          value={average}
        />
      ))}
    </div>
  );
}
