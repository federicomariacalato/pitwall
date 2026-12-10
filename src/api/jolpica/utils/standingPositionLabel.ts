const specialPositions: Record<string, string> = {
  D: "DSQ",
  E: "EX",
};

export function standingPositionLabel(position: string | undefined, positionText: string): string {
  if (position) return position;
  return specialPositions[positionText] ?? "–";
}
