import { useOutletContext } from "react-router-dom";
import { RaceClassification } from "@/components/race/RaceClassification";
import { RacePodium } from "@/components/race/RacePodium";
import { RaceSummary } from "@/components/race/RaceSummary";
import type { RaceOutletContext } from "./Race";

export function RaceResults() {
  const { race } = useOutletContext<RaceOutletContext>();

  return (
    <div className="flex flex-col gap-7 md:gap-8">
      <RaceSummary results={race.Results} />
      <RacePodium results={race.Results} />
      <RaceClassification results={race.Results} />
    </div>
  );
}
