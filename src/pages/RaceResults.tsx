import { useOutletContext } from "react-router-dom";
import type { RaceOutletContext } from "./Race";

export function RaceResults() {
  const { race } = useOutletContext<RaceOutletContext>();

  return <p className="text-muted-foreground">{race.Results.length} drivers classified.</p>;
}
