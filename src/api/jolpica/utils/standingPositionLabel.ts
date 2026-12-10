const specialPositions: Record<string, string> = {
  D: "DSQ",
  E: "EX",
  F: "DNQ",
  N: "NC",
  R: "DNF",
  W: "WD",
};

export function positionTextLabel(positionText: string): string {
  return specialPositions[positionText] ?? positionText;
}

export function standingPositionLabel(position: string | undefined, positionText: string): string {
  if (position) return position;
  return specialPositions[positionText] ?? "–";
}
