type ChartTableProps = {
  caption: string;
  headers: string[];
  rows: string[][];
};

export function ChartTable({ caption, headers, rows }: ChartTableProps) {
  return (
    <details className="text-sm">
      <summary className="w-fit cursor-pointer rounded text-[13px] text-muted-foreground hover:text-foreground">
        Show the data as a table
      </summary>
      <div
        role="region"
        aria-label={caption}
        tabIndex={0}
        className="mt-3 max-h-80 overflow-auto rounded-lg border border-border"
      >
        <table className="w-full text-left tabular-nums">
          <caption className="sr-only">{caption}</caption>
          <thead className="sticky top-0 bg-card">
            <tr>
              {headers.map((header, index) => (
                <th
                  key={header}
                  scope="col"
                  className={index === 0 ? "sticky left-0 bg-card px-3 py-2 font-semibold" : "px-3 py-2 text-right font-semibold"}
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([first, ...cells]) => (
              <tr key={first} className="border-t border-border">
                <th scope="row" className="sticky left-0 bg-card px-3 py-1.5 font-normal text-muted-foreground">
                  {first}
                </th>
                {cells.map((cell, index) => (
                  <td key={headers[index + 1]} className="px-3 py-1.5 text-right">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}
