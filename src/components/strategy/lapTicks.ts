export function lapTicks(totalLaps: number, step: number): number[] {
  if (totalLaps < 1) return [];
  const ticks = [1];
  for (let lap = step; lap < totalLaps; lap += step) {
    if (totalLaps - lap >= step / 2) ticks.push(lap);
  }
  if (totalLaps > 1) ticks.push(totalLaps);
  return ticks;
}
