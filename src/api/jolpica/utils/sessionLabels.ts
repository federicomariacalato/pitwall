import { raceTimeFormat, startFormat } from "@/lib/dateFormat";
import type { SessionSlot } from "../types/common.types";
import { sessionStart } from "./sessionStart";

const dayStyles = {
  weekday: { weekday: "short", day: "numeric", month: "short" },
  short: { day: "numeric", month: "short" },
} as const;

export type DayStyle = keyof typeof dayStyles;

export function sessionDay(slot: SessionSlot, style: DayStyle = "weekday"): string {
  const timeZone = slot.time ? undefined : "UTC";
  return new Intl.DateTimeFormat("en-GB", { ...dayStyles[style], timeZone }).format(sessionStart(slot));
}

export function sessionTime(slot: SessionSlot): string | undefined {
  return slot.time ? raceTimeFormat.format(sessionStart(slot)) : undefined;
}

export function sessionStartLabel(slot: SessionSlot): string {
  return slot.time ? startFormat.format(sessionStart(slot)) : sessionDay(slot);
}

export function sessionDateTime(slot: SessionSlot): string {
  return slot.time ? sessionStart(slot).toISOString() : slot.date;
}
