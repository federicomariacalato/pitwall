import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { RaceResult } from "@/api/jolpica/types/results.types";
import { driverCode } from "@/api/jolpica/utils/driverName";
import { CHART_KEYS_HINT, chartFrameClass } from "@/components/chart";
import { cn } from "@/lib/utils";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { teamColor } from "@/lib/teamColors";
import { lapTicks } from "./lapTicks";
import { driverKey, lowestPosition, type PositionRow } from "./positionRows";
import { PositionsTooltip } from "./PositionsTooltip";

export type PositionLine = {
  result: RaceResult;
  driverNumber: number;
  dashed: boolean;
};

const POSITION_TICKS = [1, 5, 10, 15, 20, 25];

type EndLabelProps = {
  x?: number | string;
  y?: number | string;
  index?: number;
};

function endLabel(code: string, lastIndex: number) {
  return function EndLabel({ x, y, index }: EndLabelProps) {
    if (index !== lastIndex || x === undefined || y === undefined) return null;
    return (
      <text
        x={Number(x) + 10}
        y={Number(y)}
        dy={5}
        className="fill-foreground font-heading text-[15px] font-bold"
      >
        {code}
      </text>
    );
  };
}

type PositionsChartProps = {
  lines: PositionLine[];
  rows: PositionRow[];
  label: string;
};

export function PositionsChart({ lines, rows, label }: PositionsChartProps) {
  const desktop = useMediaQuery("(min-width: 768px)");
  const lowest = lowestPosition(rows);
  const totalLaps = rows.length;

  return (
    <div className={cn(chartFrameClass, "h-65 md:h-98")}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={rows} title={label} desc={CHART_KEYS_HINT} margin={{ top: 8, right: desktop ? 52 : 8, bottom: 0, left: 0 }}>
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
            domain={[1, lowest]}
            ticks={POSITION_TICKS.filter((position) => position <= lowest)}
            tickFormatter={(position: number) => `P${position}`}
            tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
            tickLine={false}
            axisLine={false}
            width={desktop ? 40 : 32}
            allowDecimals={false}
            interval={0}
          />
          <Tooltip
            content={(props) => <PositionsTooltip {...props} lines={lines} />}
            cursor={{ stroke: "var(--muted-foreground)", strokeDasharray: "3 3" }}
            isAnimationActive={false}
          />
          {lines.map(({ result, driverNumber, dashed }) => {
            const key = driverKey(driverNumber);
            const lastIndex = rows.findLastIndex((row) => typeof row[key] === "number");
            return (
              <Line
                key={key}
                dataKey={key}
                name={driverCode(result.Driver)}
                type="linear"
                stroke={teamColor(result.Constructor.constructorId)}
                strokeWidth={2.5}
                strokeDasharray={dashed ? "6 5" : undefined}
                strokeLinejoin="round"
                strokeLinecap="round"
                dot={false}
                activeDot={false}
                isAnimationActive={false}
                connectNulls={false}
                label={desktop ? endLabel(driverCode(result.Driver), lastIndex) : false}
              />
            );
          })}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
