import type { ConstructorStanding } from "@/api/jolpica/types/standings.types";
import { standingBar } from "@/api/jolpica/utils/standingBar";
import { teamColor } from "@/lib/teamColors";
import { StandingBar } from "../championship/StandingBar";

type ConstructorStandingsTableProps = {
  standings: ConstructorStanding[];
};

export function ConstructorStandingsTable({ standings }: ConstructorStandingsTableProps) {
  const leaderPoints = standings[0]?.points ?? "0";

  return (
    <table className="w-full">
      <caption className="sr-only">Constructors' championship</caption>
      <thead>
        <tr>
          <th scope="col">Pos</th>
          <th scope="col">Team</th>
          <th scope="col">Wins</th>
          <th scope="col">Points</th>
        </tr>
      </thead>
      <tbody>
        {standings.map((standing) => (
          <tr key={standing.Constructor.constructorId}>
            <td>{standing.position}</td>
            <th scope="row">{standing.Constructor.name}</th>
            <td>{standing.wins}</td>
            <td>
              <StandingBar
                percent={standingBar(standing.points, leaderPoints)}
                color={teamColor(standing.Constructor.constructorId)}
              />
              {standing.points}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
