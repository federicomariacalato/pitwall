export function gapToLeader(points: string, leaderPoints: string): number {
  const gap = Number(leaderPoints) - Number(points);
  return Math.round(gap * 100) / 100;
}

export function gapLabel(gap: number): string {
  return gap > 0 ? `−${gap}` : "";
}
