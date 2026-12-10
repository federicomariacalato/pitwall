import { CartesianGrid, Line, LineChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { CHART_KEYS_HINT, chartFrameClass } from "@/components/chart";
import { cn } from "@/lib/utils";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { formatLapSeconds } from "@/lib/lapTime";
import { lapTicks } from "@/components/strategy/lapTicks";
import type { LapLine } from "./lapLines";
import { chartKey, lapTimeTicks, type LapTimeRow } from "./lapTimeRows";
import { LapTimesTooltip } from "./LapTimesTooltip";

export type ChartLine = LapLine & {
  pitLaps: number[];
};

type LapTimesChartProps = {
  lines: ChartLine[];
  rows: LapTimeRow[];
  best: number;
  threshold: number;
  label: string;
};

export function LapTimesChart({ lines, rows, best, threshold, label }: LapTimesChartProps) {
  const desktop = useMediaQuery("(min-width: 768px)");
  const totalLaps = rows.length;
  const ticks = lapTimeTicks(best, threshold);

  return (
    <div className={cn(chartFrameClass, "h-65 md:h-90")}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={rows} title={label} desc={CHART_KEYS_HINT} margin={{ top: 8, right: desktop ? 16 : 8, bottom: 0, left: 0 }}>
          <CartesianGrid vertical={false} stroke="var(--border)" />
          <XAxis
            dataKey="lap"
            type="number"
            domain={[1, Math.max(totalLaps, 2)]}
            ticks={lapTicks(totalLaps, desktop ? 10 : 20)}
            tickFormatter={(lap: number) => (lap === 1 ? "Lap 1" : String(lap))}
            tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            reversed
            type="number"
            domain={[ticks[0], threshold]}
            ticks={ticks}
            tickFormatter={(seconds: number) =>
              seconds === threshold ? `${formatLapSeconds(seconds)}+` : formatLapSeconds(seconds)
            }
            tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
            tickLine={false}
            axisLine={false}
            width={desktop ? 48 : 42}
            interval={0}
          />
          <ReferenceLine y={threshold} stroke="var(--muted-foreground)" strokeDasharray="3 4" />
          {lines.flatMap(({ driver, color, pitLaps }) =>
            pitLaps.map((lap) => (
              <ReferenceLine
                key={`${driver.driverNumber}-${lap}`}
                x={lap}
                stroke={color}
                strokeDasharray="2 4"
              />
            )),
          )}
          <Tooltip
            content={(props) => <LapTimesTooltip {...props} lines={lines} threshold={threshold} />}
            cursor={{ stroke: "var(--muted-foreground)", strokeDasharray: "3 3" }}
            isAnimationActive={false}
          />
          {lines.map(({ driver, color, dashed }) => (
            <Line
              key={driver.driverNumber}
              dataKey={chartKey(driver.driverNumber)}
              name={driver.result.Driver.familyName}
              type="linear"
              stroke={color}
              strokeWidth={2.5}
              strokeDasharray={dashed ? "6 5" : undefined}
              strokeLinejoin="round"
              strokeLinecap="round"
              dot={false}
              activeDot={false}
              isAnimationActive={false}
              connectNulls={false}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
