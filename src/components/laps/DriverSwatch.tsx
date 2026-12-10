type DriverSwatchProps = {
  color: string;
  dashed: boolean;
};

export function DriverSwatch({ color, dashed }: DriverSwatchProps) {
  return (
    <span
      aria-hidden="true"
      className="size-2.5 shrink-0 rounded-full border-2"
      style={{ borderColor: color, backgroundColor: dashed ? "transparent" : color }}
    />
  );
}
