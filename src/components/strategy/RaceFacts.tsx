import type { RaceResult } from "@/api/jolpica/types/results.types";
import type { Climb } from "@/api/jolpica/utils/biggestClimbs";
import type { LapsLed } from "@/api/openf1/utils/lapsLed";

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col rounded-[10px] bg-secondary px-4 py-3">
      <dt className="text-[13px] text-muted-foreground">{label}</dt>
      <dd className="font-semibold">{value}</dd>
    </div>
  );
}

function climbText(climb: Climb): string {
  return `${climb.result.Driver.familyName} · P${climb.result.grid} to P${climb.result.position}`;
}

type RaceFactsProps = {
  climbs: Climb[];
  leader: LapsLed | undefined;
  results: RaceResult[];
  totalLaps: number;
};

export function RaceFacts({ climbs, leader, results, totalLaps }: RaceFactsProps) {
  const leaderResult = results.find((result) => Number(result.number) === leader?.driverNumber);
  const ledAll = leader !== undefined && leader.laps >= totalLaps;
  const [first, second] = climbs;

  return (
    <dl className="grid gap-2.5 md:grid-cols-[repeat(auto-fit,minmax(220px,1fr))] md:gap-3">
      <Fact label="Biggest climb" value={first ? climbText(first) : "No driver gained places"} />
      {first && (
        <Fact
          label="Second biggest climb"
          value={second ? climbText(second) : "No other driver gained places"}
        />
      )}
      <Fact
        label={ledAll ? "Led every lap" : "Most laps led"}
        value={
          leader && leaderResult
            ? `${leaderResult.Driver.familyName} · ${leader.laps} of ${totalLaps}`
            : "Not recorded"
        }
      />
    </dl>
  );
}
