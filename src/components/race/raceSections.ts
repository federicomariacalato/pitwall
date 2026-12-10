export const raceSections = [
  { path: "", label: "Results" },
  { path: "/strategy", label: "Tyres and positions" },
  { path: "/laps", label: "Lap times and weather" },
];

export function raceSectionLabel(pathname: string): string {
  const section = raceSections.find(({ path }) => path !== "" && pathname.endsWith(path));
  return section?.label ?? raceSections[0].label;
}
