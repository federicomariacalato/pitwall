export type Session = {
  session_key: number;
  session_name: string;
  date_start: string;
  year: number;
  location: string;
  is_cancelled: boolean;
};

export type Compound = "SOFT" | "MEDIUM" | "HARD" | "INTERMEDIATE" | "WET";

export type Stint = {
  driver_number: number;
  stint_number: number;
  lap_start: number | null;
  lap_end: number | null;
  compound: string | null;
};

export type Position = {
  driver_number: number;
  date: string;
  position: number;
};

export type Lap = {
  driver_number: number;
  lap_number: number;
  date_start: string | null;
  lap_duration: number | null;
};

export type PitStop = {
  driver_number: number;
  lap_number: number;
};

export type Weather = {
  date: string;
  air_temperature: number | null;
  track_temperature: number | null;
  humidity: number | null;
  pressure: number | null;
  rainfall: number | null;
  wind_speed: number | null;
};
