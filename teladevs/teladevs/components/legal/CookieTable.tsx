import type { CookieTable as CookieTableData } from "@/data/legal/types";

// What is actually set, in a real table.
//
// A real <table> rather than a stack of styled divs: this is tabular
// data, a visitor may well be comparing it against what their browser
// shows them under Storage, and a screen reader should be able to say
// "row 3, Lasts, 2 years". The horizontal scroll on narrow screens is
// the honest trade — five columns cannot be made to fit 320px without
// either hiding one or splitting the markup in two, and both of those
// cost more than a scroll does.
export default function CookieTable({ table }: { table: CookieTableData }) {
  const { columns, rows } = table;

  const headClass =
    "px-3 py-2 text-left align-bottom text-xs font-medium tracking-wide text-muted uppercase";
  const cellClass = "px-3 py-3 align-top text-sm";

  return (
    <div className="mt-5 overflow-x-auto rounded-xl border border-border">
      <table className="w-full min-w-[36rem] border-collapse text-left">
        <thead className="bg-band">
          <tr>
            <th scope="col" className={headClass}>
              {columns.name}
            </th>
            <th scope="col" className={headClass}>
              {columns.purpose}
            </th>
            <th scope="col" className={headClass}>
              {columns.provider}
            </th>
            <th scope="col" className={headClass}>
              {columns.lifetime}
            </th>
            <th scope="col" className={headClass}>
              {columns.category}
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.name} className="border-t border-border">
              {/* The cookie name is the row's identity, so it is a
                  header cell: a screen reader then announces it with
                  every other cell in the row. */}
              <th
                scope="row"
                className={`${cellClass} font-mono text-xs font-medium whitespace-nowrap`}
              >
                {row.name}
              </th>
              <td className={`${cellClass} text-muted`}>{row.purpose}</td>
              <td className={`${cellClass} text-muted`}>{row.provider}</td>
              <td className={`${cellClass} text-muted`}>{row.lifetime}</td>
              <td className={`${cellClass} text-muted`}>{row.category}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
