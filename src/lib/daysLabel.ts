export function daysLabel(days: number): string {
  if (days === 0) return "in less than a day";
  if (days === 1) return "in 1 day";
  return `in ${days} days`;
}
