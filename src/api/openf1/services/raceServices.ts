import { openF1Fetch } from "../client";
import type { Lap, Position, Session, Stint } from "../types/openf1.types";

export function fetchRaceSessions(year: string, signal?: AbortSignal): Promise<Session[]> {
  return openF1Fetch<Session[]>(`/sessions?year=${year}&session_name=Race`, signal);
}

export function fetchStints(sessionKey: number, signal?: AbortSignal): Promise<Stint[]> {
  return openF1Fetch<Stint[]>(`/stints?session_key=${sessionKey}`, signal);
}

export function fetchPositions(sessionKey: number, signal?: AbortSignal): Promise<Position[]> {
  return openF1Fetch<Position[]>(`/position?session_key=${sessionKey}`, signal);
}

export function fetchLaps(sessionKey: number, signal?: AbortSignal): Promise<Lap[]> {
  return openF1Fetch<Lap[]>(`/laps?session_key=${sessionKey}`, signal);
}
