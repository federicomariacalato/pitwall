import type { ConstructorStanding } from "@/api/jolpica/types/standings.types";
import { standingBar } from "@/api/jolpica/utils/standingBar";
import { standingPositionLabel } from "@/api/jolpica/utils/standingPositionLabel";
import { teamColor } from "@/lib/teamColors";
import { cn } from "@/lib/utils";
import { PointsBar } from "./PointsBar";
import {
  cellClass,
  firstCellClass,
  headCellClass,
  headRowClass,
  lastCellClass,
  positionClass,
  rowClass,
  tableFrameClass,
  teamDotClass,
} from "./standingsTable";

type ConstructorStandingsTableProps = {
  standings: ConstructorStanding[];
};

export function ConstructorStandingsTable({ standings }: ConstructorStandingsTableProps) {
  const leaderPoints = standings[0]?.points ?? "0";

  return (
    <div className={tableFrameClass}>
      <table className="w-full table-fixed border-collapse">
        <caption className="sr-only">Constructors' championship</caption>
        <thead>
          <tr className={headRowClass}>
            <th scope="col" className={cn(headCellClass, firstCellClass, "w-12 md:w-14")}>
              Pos
            </th>
            <th scope="col" className={headCellClass}>
              Team
            </th>
            <th scope="col" className={cn(headCellClass, "w-14")}>
              Wins
            </th>
            <th
              scope="col"
              className={cn(headCellClass, lastCellClass, "w-20 max-md:text-right md:w-[140px]")}
            >
              Points
            </th>
          </tr>
        </thead>
        <tbody>
          {standings.map((standing, index) => (
            <tr key={standing.Constructor.constructorId} className={rowClass}>
              <td
                className={cn(
                  cellClass,
                  firstCellClass,
                  positionClass,
                  index === 0 && standing.position && "text-primary",
                  !standing.position && "text-sm text-muted-foreground",
                )}
              >
                {standingPositionLabel(standing.position, standing.positionText)}
              </td>
              <th scope="row" className={cn(cellClass, "py-3 text-left font-normal")}>
                <span className="flex min-w-0 items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className={teamDotClass}
                    style={{ backgroundColor: teamColor(standing.Constructor.constructorId) }}
                  />
                  <span className="truncate font-semibold">{standing.Constructor.name}</span>
                </span>
              </th>
              <td className={cn(cellClass, "text-muted-foreground tabular-nums")}>
                {standing.wins}
              </td>
              <td className={cn(cellClass, lastCellClass)}>
                <PointsBar
                  percent={standingBar(standing.points, leaderPoints)}
                  color={teamColor(standing.Constructor.constructorId)}
                  points={standing.points}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
