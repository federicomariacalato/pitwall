import type { TyreCompound } from "@/api/openf1/utils/stints";
import { cn } from "@/lib/utils";
import { tyreOrder, tyres } from "./tyres";

type TyreLegendProps = {
  compounds: Set<TyreCompound>;
};

export function TyreLegend({ compounds }: TyreLegendProps) {
  return (
    <ul aria-label="Tyre compounds" className="flex flex-wrap gap-x-4 gap-y-1 text-[13px] md:text-sm">
      {tyreOrder
        .filter((compound) => compounds.has(compound))
        .map((compound) => (
          <li key={compound} className="flex items-center gap-2">
            <span aria-hidden="true" className={cn("size-3 rounded-[3px] md:size-3.5 md:rounded", tyres[compound].className)} />
            {tyres[compound].label}
          </li>
        ))}
    </ul>
  );
}
