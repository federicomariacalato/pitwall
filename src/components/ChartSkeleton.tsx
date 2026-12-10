import { cn } from "@/lib/utils";

type ChartSkeletonProps = {
  className?: string;
};

export function ChartSkeleton({ className }: ChartSkeletonProps) {
  return (
    <div role="status" aria-label="Loading chart" className={cn("w-full animate-pulse rounded-lg bg-secondary", className)} />
  );
}
