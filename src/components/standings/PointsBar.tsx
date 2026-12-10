import { StandingBar } from "../championship/StandingBar";

type PointsBarProps = {
  percent: number;
  color: string;
  points: string;
};

export function PointsBar({ percent, color, points }: PointsBarProps) {
  return (
    <span className="flex items-center gap-2.5">
      <span className="flex-1 max-md:hidden">
        <StandingBar percent={percent} color={color} />
      </span>
      <span className="ml-auto min-w-9 text-right font-semibold tabular-nums">{points}</span>
    </span>
  );
}
