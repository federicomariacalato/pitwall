import type { ReactNode } from "react";
import { labelClass } from "@/components/race/raceText";

type WeatherCardProps = {
  label: string;
  value: string;
  detail?: string;
  children?: ReactNode;
};

export function WeatherCard({ label, value, detail, children }: WeatherCardProps) {
  return (
    <div className="flex min-w-0 flex-col gap-1 rounded-xl border border-border bg-card px-3.5 py-3 md:px-5 md:py-4.5">
      <span className={labelClass}>{label}</span>
      <span className="font-heading text-[32px] leading-none font-bold md:text-[44px]">{value}</span>
      {children}
      {detail && <span className="text-[13px] text-muted-foreground md:text-sm">{detail}</span>}
    </div>
  );
}
