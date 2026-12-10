import type { ReactNode } from "react";
import { labelClass } from "@/components/race/raceText";
import { cn } from "@/lib/utils";

type WeatherCardProps = {
  label: string;
  shortLabel?: string;
  value: string;
  className?: string;
  detail?: string;
  children?: ReactNode;
};

export function WeatherCard({ label, shortLabel, value, className, detail, children }: WeatherCardProps) {
  return (
    <div
      className={cn(
        "flex min-w-0 flex-col gap-1 rounded-xl border border-border bg-card px-3.5 py-3 md:px-5 md:py-4.5",
        className,
      )}
    >
      {shortLabel ? (
        <span className={labelClass}>
          <span className="md:hidden">{shortLabel}</span>
          <span className="max-md:hidden">{label}</span>
        </span>
      ) : (
        <span className={labelClass}>{label}</span>
      )}
      <span className="font-heading text-[32px] leading-none font-bold md:text-[44px]">{value}</span>
      {children}
      {detail && <span className="text-[13px] text-muted-foreground md:text-sm">{detail}</span>}
    </div>
  );
}
