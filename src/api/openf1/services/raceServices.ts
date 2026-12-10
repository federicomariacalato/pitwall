import { openF1Rows } from "../client";
import type { Lap, PitStop, Position, Session, Stint, Weather } from "../types/openf1.types";

export function fetchRaceSessions(year: string, signal?: AbortSignal): Promise<Session[]> {
  return openF1Rows<Session>(`/sessions?year=${year}&session_name=Race`, signal);
}

export function fetchStints(sessionKey: number, signal?: AbortSignal): Promise<Stint[]> {
  return openF1Rows<Stint>(`/stints?session_key=${sessionKey}`, signal);
}

export function fetchPositions(sessionKey: number, signal?: AbortSignal): Promise<Position[]> {
  return openF1Rows<Position>(`/position?session_key=${sessionKey}`, signal);
}

export function fetchLaps(sessionKey: number, signal?: AbortSignal): Promise<Lap[]> {
  return openF1Rows<Lap>(`/laps?session_key=${sessionKey}`, signal);
}

export function fetchPitStops(sessionKey: number, signal?: AbortSignal): Promise<PitStop[]> {
  return openF1Rows<PitStop>(`/pit?session_key=${sessionKey}`, signal);
}

export function fetchWeather(sessionKey: number, signal?: AbortSignal): Promise<Weather[]> {
  return openF1Rows<Weather>(`/weather?session_key=${sessionKey}`, signal);
}
