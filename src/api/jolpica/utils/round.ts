export const LAST_ROUND = "last";

export function parseRound(value: string | undefined): string | undefined {
  if (value === LAST_ROUND) return value;
  if (value && /^[1-9]\d*$/.test(value)) return value;
  return undefined;
}
