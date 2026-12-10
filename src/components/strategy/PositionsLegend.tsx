import { driverCode } from "@/api/jolpica/utils/driverName";
import { teamColor } from "@/lib/teamColors";
import type { PositionLine } from "./PositionsChart";

type PositionsLegendProps = {
  lines: PositionLine[];
};

export function PositionsLegend({ lines }: PositionsLegendProps) {
  return (
    <ul aria-label="Drivers" className="flex flex-wrap gap-x-3 gap-y-1.5 md:hidden">
      {lines.map(({ result, dashed }) => (
        <li
          key={result.Driver.driverId}
          className="flex items-center gap-1.5 font-heading text-[15px] font-bold tracking-[0.04em]"
        >
          <span
            aria-hidden="true"
            className="h-0 w-4.5 border-t-3"
            style={{
              borderTopColor: teamColor(result.Constructor.constructorId),
              borderTopStyle: dashed ? "dashed" : "solid",
            }}
          />
          {driverCode(result.Driver)}
        </li>
      ))}
    </ul>
  );
}
