import { bucketAverages, sparklinePoints } from "./weatherText";

const WIDTH = 300;
const HEIGHT = 60;
const POINTS = 24;

type SparklineProps = {
  values: number[];
  label: string;
};

export function Sparkline({ values, label }: SparklineProps) {
  const points = sparklinePoints(bucketAverages(values, POINTS), WIDTH, HEIGHT);
  if (!points) return null;

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="none"
      className="block h-10 w-full md:h-12"
      role="img"
      aria-label={label}
    >
      <polyline
        points={points}
        fill="none"
        stroke="var(--primary)"
        strokeWidth={2.5}
        strokeLinejoin="round"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
