import type { ReactNode } from "react";

type StrategyMessageProps = {
  title: string;
  children: ReactNode;
};

export function StrategyMessage({ title, children }: StrategyMessageProps) {
  return (
    <div className="flex flex-col items-center gap-1 rounded-xl border border-dashed border-border px-5 py-8 text-center">
      <p className="font-heading text-xl leading-tight font-bold tracking-wide uppercase">{title}</p>
      <p className="text-sm text-muted-foreground">{children}</p>
    </div>
  );
}
