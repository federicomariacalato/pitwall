import type { DriverStanding } from "@/api/jolpica/types/standings.types";
import { driverCode, driverName } from "@/api/jolpica/utils/driverName";
import { driverTeamNames, latestTeam } from "@/api/jolpica/utils/driverTeams";
import { gapLabel, gapToLeader } from "@/api/jolpica/utils/gapToLeader";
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

type DriverStandingsTableProps = {
  standings: DriverStanding[];
};

function winsLabel(wins: string) {
  return wins === "1" ? "1 win" : `${wins} wins`;
}

export function DriverStandingsTable({ standings }: DriverStandingsTableProps) {
  const leaderPoints = standings[0]?.points ?? "0";

  return (
    <div className={tableFrameClass}>
      <table className="w-full table-fixed border-collapse">
        <caption className="sr-only">Drivers' championship</caption>
        <thead>
          <tr className={headRowClass}>
            <th scope="col" className={cn(headCellClass, firstCellClass, "w-12 md:w-14")}>
              Pos
            </th>
            <th scope="col" className={headCellClass}>
              Driver
            </th>
            <th scope="col" className={cn(headCellClass, "w-[24%] max-md:hidden")}>
              Team
            </th>
            <th scope="col" className={cn(headCellClass, "w-14 max-md:hidden")}>
              Wins
            </th>
            <th
              scope="col"
              className={cn(headCellClass, "w-20 max-md:pr-4 max-md:text-right md:w-[140px]")}
            >
              Points
            </th>
            <th
              scope="col"
              className={cn(headCellClass, lastCellClass, "w-[76px] text-right max-md:hidden")}
            >
              Gap
            </th>
          </tr>
        </thead>
        <tbody>
          {standings.map((standing, index) => {
            const team = latestTeam(standing.Constructors);
            const teams = driverTeamNames(standing.Constructors);
            const gap = gapLabel(gapToLeader(standing.points, leaderPoints));

            return (
              <tr key={standing.Driver.driverId} className={rowClass}>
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
                <th scope="row" className={cn(cellClass, "text-left font-normal")}>
                  <span className="flex min-w-0 items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className={teamDotClass}
                      style={{ backgroundColor: teamColor(team?.constructorId) }}
                    />
                    <span className="min-w-0 font-semibold">{driverName(standing.Driver)}</span>
                    <span className="shrink-0 font-heading text-sm font-semibold tracking-[0.08em] text-muted-foreground">
                      {driverCode(standing.Driver)}
                    </span>
                  </span>
                  <span className="block truncate pl-5 text-[13px] text-muted-foreground md:hidden">
                    {teams}
                    {standing.wins !== "0" && ` · ${winsLabel(standing.wins)}`}
                  </span>
                </th>
                <td className={cn(cellClass, "max-md:hidden")}>
                  <span className="block truncate text-sm text-muted-foreground">{teams}</span>
                </td>
                <td className={cn(cellClass, "text-muted-foreground tabular-nums max-md:hidden")}>
                  {standing.wins}
                </td>
                <td className={cn(cellClass, "max-md:pr-4")}>
                  <PointsBar
                    percent={standingBar(standing.points, leaderPoints)}
                    color={teamColor(team?.constructorId)}
                    points={standing.points}
                  />
                  {gap && (
                    <span className="block text-right text-xs text-muted-foreground tabular-nums md:hidden">
                      {gap}
                    </span>
                  )}
                </td>
                <td
                  className={cn(
                    cellClass,
                    lastCellClass,
                    "text-right text-[13px] text-muted-foreground tabular-nums max-md:hidden",
                  )}
                >
                  {gap}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
