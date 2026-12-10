import { driverCode } from "@/api/jolpica/utils/driverName";
import { teamColor } from "@/lib/teamColors";
import type { PositionLine } from "./PositionsChart";
import { driverKey, type PositionRow } from "./positionRows";

type PositionsTooltipProps = {
  active?: boolean;
  label?: number | string;
  payload?: readonly { payload?: PositionRow }[];
  lines: PositionLine[];
};

export function PositionsTooltip({ active, label, payload, lines }: PositionsTooltipProps) {
  const row = payload?.[0]?.payload;
  if (!active || !row) return null;

  const standing = lines
    .flatMap((line) => {
      const position = row[driverKey(line.driverNumber)];
      return typeof position === "number" ? [{ line, position }] : [];
    })
    .sort((a, b) => a.position - b.position);

  return (
    <div className="flex min-w-32 flex-col gap-1 rounded-lg border border-border bg-popover px-3 py-2 text-sm shadow-lg shadow-black/40">
      <span className="font-heading text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">
        Lap {label}
      </span>
      <ol className="flex flex-col gap-0.5">
        {standing.map(({ line, position }) => (
          <li key={line.driverNumber} className="flex items-center gap-2 tabular-nums">
            <span className="w-7 text-muted-foreground">P{position}</span>
            <span
              aria-hidden="true"
              className="size-2 rounded-full"
              style={{ backgroundColor: teamColor(line.result.Constructor.constructorId) }}
            />
            <span className="font-heading font-bold tracking-[0.04em]">{driverCode(line.result.Driver)}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
