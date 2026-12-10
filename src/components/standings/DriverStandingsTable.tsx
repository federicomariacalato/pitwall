import type { DriverStanding } from "@/api/jolpica/types/standings.types";
import { driverCode, driverName } from "@/api/jolpica/utils/driverName";
import { driverTeamNames, latestTeam } from "@/api/jolpica/utils/driverTeams";
import { gapLabel, gapToLeader } from "@/api/jolpica/utils/gapToLeader";
import { standingBar } from "@/api/jolpica/utils/standingBar";
import { teamColor } from "@/lib/teamColors";
import { StandingBar } from "../championship/StandingBar";

type DriverStandingsTableProps = {
  standings: DriverStanding[];
};

export function DriverStandingsTable({ standings }: DriverStandingsTableProps) {
  const leaderPoints = standings[0]?.points ?? "0";

  return (
    <table className="w-full">
      <caption className="sr-only">Drivers' championship</caption>
      <thead>
        <tr>
          <th scope="col">Pos</th>
          <th scope="col">Driver</th>
          <th scope="col">Team</th>
          <th scope="col">Wins</th>
          <th scope="col">Points</th>
          <th scope="col">Gap</th>
        </tr>
      </thead>
      <tbody>
        {standings.map((standing) => (
          <tr key={standing.Driver.driverId}>
            <td>{standing.position ?? "–"}</td>
            <th scope="row">
              {driverName(standing.Driver)} {driverCode(standing.Driver)}
            </th>
            <td>{driverTeamNames(standing.Constructors)}</td>
            <td>{standing.wins}</td>
            <td>
              <StandingBar
                percent={standingBar(standing.points, leaderPoints)}
                color={teamColor(latestTeam(standing.Constructors)?.constructorId)}
              />
              {standing.points}
            </td>
            <td>{gapLabel(gapToLeader(standing.points, leaderPoints))}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
