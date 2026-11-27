export type PriceRow = { service: string; price: string };

export default function PriceTable({ title, rows }: { title?: string; rows: PriceRow[] }) {
  return (
    <div className="overflow-hidden rounded-lg border border-teal-dark/15 bg-white shadow-sm">
      {title && (
        <div className="bg-teal-dark px-6 py-3 text-sm font-semibold tracking-wide text-white uppercase">
          {title}
        </div>
      )}
      <table className="w-full text-left text-sm">
        <tbody>
          {rows.map((row, i) => (
            <tr key={row.service} className={i % 2 === 0 ? "bg-paper" : "bg-white"}>
              <td className="px-6 py-3 text-ink">{row.service}</td>
              <td className="px-6 py-3 text-right font-semibold text-teal-dark">{row.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
