function minutesAndSeconds(totalMilliseconds: number): [number, number] {
  return [Math.floor(totalMilliseconds / 60000), totalMilliseconds % 60000];
}

export function formatLapTime(seconds: number): string {
  const [minutes, rest] = minutesAndSeconds(Math.round(seconds * 1000));
  return `${minutes}:${(rest / 1000).toFixed(3).padStart(6, "0")}`;
}

export function formatLapSeconds(seconds: number): string {
  const [minutes, rest] = minutesAndSeconds(Math.round(seconds) * 1000);
  return `${minutes}:${String(rest / 1000).padStart(2, "0")}`;
}
