import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fmt } from "@/lib/solar-calc";

const cell = "h-10 w-full rounded-sm border border-input bg-background px-2 text-[13px] outline-none focus:ring-2 focus:ring-ring";

export default function ApplianceEditor({ rows, onChange }) {
  const update = (id, key, value) =>
    onChange(rows.map((row) => (row.id === id ? { ...row, [key]: key === "name" ? value : Number(value) } : row)));

  const add = () =>
    onChange([...rows, { id: crypto.randomUUID(), name: "", qty: 1, watts: 0, hours: 1, days: 7 }]);

  const remove = (id) => onChange(rows.filter((row) => row.id !== id));

  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <thead>
            <tr className="border-b border-border">
              {["Appliance", "Qty", "Watts", "Hours/day", "Days/week", "Connected W", ""].map((h) => (
                <th key={h} scope="col" className="label-caps px-2 py-2 text-[9px] font-semibold text-muted-foreground">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className="border-b border-border/70">
                <td className="px-1 py-1.5">
                  <input
                    value={row.name}
                    onChange={(e) => update(row.id, "name", e.target.value)}
                    placeholder="Appliance name"
                    aria-label="Appliance name"
                    className={cell}
                  />
                </td>
                <td className="px-1 py-1.5">
                  <input type="number" min="0" value={row.qty} onChange={(e) => update(row.id, "qty", e.target.value)} aria-label="Quantity" className={`${cell} w-16`} />
                </td>
                <td className="px-1 py-1.5">
                  <input type="number" min="0" value={row.watts} onChange={(e) => update(row.id, "watts", e.target.value)} aria-label="Power rating in watts" className={`${cell} w-20`} />
                </td>
                <td className="px-1 py-1.5">
                  <input type="number" min="0" max="24" value={row.hours} onChange={(e) => update(row.id, "hours", e.target.value)} aria-label="Hours per day" className={`${cell} w-16`} />
                </td>
                <td className="px-1 py-1.5">
                  <input type="number" min="0" max="7" value={row.days} onChange={(e) => update(row.id, "days", e.target.value)} aria-label="Days per week" className={`${cell} w-16`} />
                </td>
                <td className="px-2 py-1.5 text-[13px] tabular-nums text-muted-foreground">
                  {fmt(Number(row.qty || 0) * Number(row.watts || 0))}
                </td>
                <td className="px-1 py-1.5 text-right">
                  <button
                    type="button"
                    onClick={() => remove(row.id)}
                    aria-label={`Remove ${row.name || "appliance"}`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-border text-muted-foreground hover:border-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Button type="button" variant="outline" onClick={add} className="mt-4 rounded-sm text-[11.5px] font-bold uppercase tracking-[0.14em]">
        <Plus className="mr-2 h-4 w-4" /> Add appliance
      </Button>
    </div>
  );
}