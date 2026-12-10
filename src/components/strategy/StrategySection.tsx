import type { ReactNode } from "react";
import { sectionTitleClass } from "@/components/race/raceText";

type StrategySectionProps = {
  title: string;
  description: string;
  aside?: ReactNode;
  children: ReactNode;
};

export function StrategySection({ title, description, aside, children }: StrategySectionProps) {
  return (
    <section className="flex min-w-0 flex-col gap-3 md:gap-5 md:rounded-xl md:border md:border-border md:bg-card md:p-6">
      <div className="flex flex-col gap-3 md:flex-row md:flex-wrap md:items-end md:justify-between md:gap-4">
        <div className="flex flex-col gap-1">
          <h2 className={sectionTitleClass}>{title}</h2>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        {aside}
      </div>
      <div className="flex min-w-0 flex-col gap-3 rounded-xl border border-border bg-card p-3.5 md:gap-5 md:border-0 md:bg-transparent md:p-0">
        {children}
      </div>
    </section>
  );
}
