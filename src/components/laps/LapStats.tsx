import { driverCode } from "@/api/jolpica/utils/driverName";
import { formatLapTime } from "@/lib/lapTime";
import type { LapLine } from "./lapLines";

export type LapStat = LapLine & {
  best?: number;
  average?: number;
};

type LapStatsProps = {
  stats: LapStat[];
};

type StatCardProps = {
  label: string;
  stat: LapStat;
  value?: number;
  color?: string;
};

function StatCard({ label, stat, value, color }: StatCardProps) {
  const { Driver } = stat.driver.result;
  return (
    <div className="flex flex-col rounded-[10px] bg-secondary px-3.5 py-2.5 md:px-4 md:py-3">
      <span className="text-[13px] text-muted-foreground">
        {label} · <span className="md:hidden">{driverCode(Driver)}</span>
        <span className="max-md:hidden">{Driver.familyName}</span>
      </span>
      <span className="text-xl font-semibold tabular-nums" style={color ? { color } : undefined}>
        {value === undefined ? "–" : formatLapTime(value)}
      </span>
    </div>
  );
}

export function LapStats({ stats }: LapStatsProps) {
  return (
    <div className="grid grid-cols-2 gap-2.5 md:gap-3 lg:grid-cols-4">
      {stats.map((stat) => (
        <StatCard
          key={`best-${stat.driver.driverNumber}`}
          label="Best lap"
          stat={stat}
          value={stat.best}
          color={stat.color}
        />
      ))}
      {stats.map((stat) => (
        <StatCard key={`average-${stat.driver.driverNumber}`} label="Average lap" stat={stat} value={stat.average} />
      ))}
    </div>
  );
}
