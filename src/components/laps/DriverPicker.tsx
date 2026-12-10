import { choosePair, type DriverPair, type LapDriver } from "./lapDrivers";
import type { LapLine } from "./lapLines";
import { DriverSelect } from "./DriverSelect";

type DriverPickerProps = {
  drivers: LapDriver[];
  lines: LapLine[];
  pair: DriverPair;
  onChange: (pair: DriverPair) => void;
};

export function DriverPicker({ drivers, lines, pair, onChange }: DriverPickerProps) {
  const [first, second] = lines;
  if (!first || !second) return null;

  return (
    <div className="flex items-center gap-2.5">
      <DriverSelect
        label="First driver"
        drivers={drivers}
        line={first}
        onChange={(driverNumber) => onChange(choosePair(pair, 0, driverNumber))}
      />
      <span className="text-sm text-muted-foreground">vs</span>
      <DriverSelect
        label="Second driver"
        drivers={drivers}
        line={second}
        onChange={(driverNumber) => onChange(choosePair(pair, 1, driverNumber))}
      />
    </div>
  );
}
