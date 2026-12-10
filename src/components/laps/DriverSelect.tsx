import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { teamColor } from "@/lib/teamColors";
import { DriverSwatch } from "./DriverSwatch";
import type { LapDriver } from "./lapDrivers";
import type { LapLine } from "./lapLines";

type DriverSelectProps = {
  label: string;
  drivers: LapDriver[];
  line: LapLine;
  onChange: (driverNumber: number) => void;
};

export function DriverSelect({ label, drivers, line, onChange }: DriverSelectProps) {
  return (
    <Select
      value={String(line.driver.driverNumber)}
      onValueChange={(next) => next && onChange(Number(next))}
    >
      <SelectTrigger
        aria-label={label}
        className="h-11 min-w-0 gap-2 border-0 bg-secondary px-3 font-semibold hover:bg-secondary/80 md:h-9 dark:bg-secondary dark:hover:bg-secondary/80"
      >
        <DriverSwatch color={line.color} dashed={line.dashed} />
        <SelectValue>{() => line.driver.result.Driver.familyName}</SelectValue>
      </SelectTrigger>
      <SelectContent className="max-h-[min(var(--available-height),20rem)] min-w-44">
        {drivers.map(({ result, driverNumber }) => (
          <SelectItem key={driverNumber} value={String(driverNumber)} className="min-h-11 md:min-h-8">
            <DriverSwatch color={teamColor(result.Constructor.constructorId)} dashed={false} />
            {result.Driver.familyName}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
