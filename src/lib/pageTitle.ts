export const SITE_NAME = "PITWALL";
export const SITE_TITLE = `${SITE_NAME} · Formula 1 dashboard`;

export function pageTitle(...parts: (string | undefined)[]): string {
  const shown = parts.filter((part): part is string => Boolean(part));
  return shown.length === 0 ? SITE_TITLE : [...shown, SITE_NAME].join(" · ");
}
