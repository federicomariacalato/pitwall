import type { TyreCompound } from "@/api/openf1/utils/stints";

export const tyres: Record<TyreCompound, { label: string; className: string }> = {
  SOFT: { label: "Soft", className: "bg-tyre-soft" },
  MEDIUM: { label: "Medium", className: "bg-tyre-medium" },
  HARD: { label: "Hard", className: "bg-tyre-hard" },
  INTERMEDIATE: { label: "Intermediate", className: "bg-tyre-intermediate" },
  WET: { label: "Wet", className: "bg-tyre-wet" },
  UNKNOWN: { label: "Unknown", className: "bg-muted-foreground" },
};

export const tyreOrder = Object.keys(tyres) as TyreCompound[];
