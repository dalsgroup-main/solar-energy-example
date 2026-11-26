import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import StatusBadge from "@/components/admin/StatusBadge";
import { fmt } from "@/lib/solar-calc";

export const Route = createFileRoute("/_authed/admin/enquiries")({
  component: EnquiriesPage,
});

const STATUSES = ["New", "Assessment required", "Assessment completed", "Quotation prepared", "Awaiting approval", "Won", "Lost"];

function EnquiriesPage() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [active, setActive] = useState(null);
  const [status, setStatus] = useState("");
  const [notes, setNotes] = useState("");

  const { data: rows = [], isLoading } = useQuery({
    queryKey: ["admin", "enquiries"],
    queryFn: async () => {
      const result = await base44.entities.QuoteRequest.list({ sort: "-created_date", limit: 200 });
      return Array.isArray(result) ? result : result.items || [];
    },
  });

  const save = useMutation({
    mutationFn: (payload) => base44.entities.QuoteRequest.update(active.id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "enquiries"] });
      toast.success("Enquiry updated");
      setActive(null);
    },
    onError: () => toast.error("Could not update this enquiry."),
  });

  function open(row) {
    setActive(row);
    setStatus(row.status || "New");
    setNotes(row.internal_notes || "");
  }

  return (
    <div>
      <h1 className="font-heading text-[24px] font-semibold tracking-tight">Quote requests</h1>
      <p className="mt-1 text-[13.5px] text-muted-foreground">
        Every website enquiry, with the exact products and calculator results the customer supplied.
      </p>

      <div className="mt-5 overflow-x-auto rounded-sm border border-border bg-card">
        <table className="w-full min-w-[820px] border-collapse text-left text-[13.5px]">
          <thead>
            <tr className="border-b border-border bg-secondary/60">
              {["Reference", "Customer", "Service", "Location", "Received", "Status", ""].map((h) => (
                <th key={h} scope="col" className="label-caps px-3 py-2.5 text-[9px] font-semibold text-muted-foreground">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {isLoading && (
              <tr>
                <td colSpan={7} className="px-3 py-10 text-center text-[13px] text-muted-foreground">Loading enquiries…</td>
              </tr>
            )}
            {!isLoading && rows.length === 0 && (
              <tr>
                <td colSpan={7} className="px-3 py-10 text-center text-[13px] text-muted-foreground">
                  No enquiries yet. Submissions from the website appear here automatically.
                </td>
              </tr>
            )}
            {rows.map((row) => (
              <tr key={row.id} className="border-b border-border/70 last:border-0 hover:bg-secondary/30">
                <td className="px-3 py-2.5 font-medium tabular-nums">{row.reference || "—"}</td>
                <td className="px-3 py-2.5">
                  <p>{row.full_name}</p>
                  <p className="text-[11.5px] text-muted-foreground">{row.email}</p>
                </td>
                <td className="px-3 py-2.5">{row.service_type || "—"}</td>
                <td className="px-3 py-2.5">{row.location || "—"}</td>
                <td className="px-3 py-2.5 text-[12px] text-muted-foreground">
                  {row.created_date ? new Date(row.created_date).toLocaleDateString("en-GB", { timeZone: "Africa/Johannesburg" }) : "—"}
                </td>
                <td className="px-3 py-2.5"><StatusBadge value={row.status} /></td>
                <td className="px-3 py-2.5 text-right">
                  <Button variant="outline" className="h-9 rounded-sm text-[11px] font-bold uppercase tracking-[0.1em]" onClick={() => open(row)}>
                    Open
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Dialog open={Boolean(active)} onOpenChange={(v) => !v && setActive(null)}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle className="font-heading">Enquiry {active?.reference}</DialogTitle>
          </DialogHeader>
          {active && (
            <div className="max-h-[68vh] space-y-5 overflow-y-auto pr-1 text-[13.5px]">
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  ["Customer", active.full_name],
                  ["Company", active.company_name || "—"],
                  ["Email", active.email],
                  ["Phone", active.phone],
                  ["Location", active.location],
                  ["Property type", active.property_type || "—"],
                  ["Service", active.service_type || "—"],
                  ["Power arrangement", active.power_arrangement || "—"],
                  ["Grid availability", active.grid_availability || "—"],
                  ["Existing equipment", active.existing_equipment || "—"],
                  ["Required capacity", active.required_capacity || "—"],
                  ["Timeframe", active.timeframe || "—"],
                ].map(([label, value]) => (
                  <div key={label}>
                    <p className="label-caps text-[9px] text-muted-foreground">{label}</p>
                    <p className="mt-0.5 break-words">{value}</p>
                  </div>
                ))}
              </div>

              {active.notes && (
                <div>
                  <p className="label-caps text-[9px] text-muted-foreground">Customer requirements</p>
                  <p className="mt-1 whitespace-pre-line rounded-sm border border-border bg-secondary/40 p-3">{active.notes}</p>
                </div>
              )}

              {Array.isArray(active.items) && active.items.length > 0 && (
                <div>
                  <p className="label-caps text-[9px] text-muted-foreground">Selected equipment (exact)</p>
                  <ul className="mt-1 divide-y divide-border rounded-sm border border-border">
                    {active.items.map((item, i) => (
                      <li key={i} className="px-3 py-2">
                        <p className="font-medium">{item.name}</p>
                        <p className="text-[11.5px] text-muted-foreground">
                          {[item.brand, item.model].filter(Boolean).join(" · ")} · Qty {item.quantity}
                          {item.product_id ? ` · ID ${item.product_id}` : ""}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {active.calculator?.totals && (
                <div>
                  <p className="label-caps text-[9px] text-muted-foreground">Calculator snapshot</p>
                  <p className="mt-1 rounded-sm border border-border bg-secondary/40 p-3">
                    Connected {fmt(active.calculator.totals.connected_w)} W · Daily {fmt(active.calculator.totals.daily_kwh, 2)} kWh ·
                    Monthly {fmt(active.calculator.totals.monthly_kwh, 1)} kWh · Inverter {fmt(active.calculator.totals.inverter_va)} VA ·
                    Battery {fmt((active.calculator.totals.battery_wh || 0) / 1000, 1)} kWh · Array{" "}
                    {fmt((active.calculator.totals.array_w || 0) / 1000, 1)} kWp
                  </p>
                  {Array.isArray(active.calculator.appliances) && (
                    <p className="mt-2 text-[11.5px] text-muted-foreground">
                      {active.calculator.appliances.map((a) => `${a.name} (${a.qty}×${a.watts}W, ${a.hours}h)`).join(" · ")}
                    </p>
                  )}
                </div>
              )}

              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="label-caps mb-1.5 block text-[9px] text-muted-foreground">Status</span>
                  <select value={status} onChange={(e) => setStatus(e.target.value)} className="h-11 w-full rounded-sm border border-input bg-background px-3 text-[13.5px]">
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </label>
                <div className="flex items-end">
                  <Button
                    variant="outline"
                    className="h-11 w-full rounded-sm text-[11px] font-bold uppercase tracking-[0.1em]"
                    onClick={() => {
                      setActive(null);
                      navigate({ to: "/admin/quotations", search: { from: active.id } });
                    }}
                  >
                    Prepare quotation
                  </Button>
                </div>
              </div>

              <label className="block">
                <span className="label-caps mb-1.5 block text-[9px] text-muted-foreground">Internal notes</span>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full rounded-sm border border-input bg-background px-3 py-2 text-[13.5px]"
                />
              </label>

              <div className="flex justify-end gap-2 border-t border-border pt-4">
                <Button variant="outline" className="rounded-sm" onClick={() => setActive(null)}>Close</Button>
                <Button className="rounded-sm" disabled={save.isPending} onClick={() => save.mutate({ status, internal_notes: notes })}>
                  {save.isPending ? "Saving…" : "Save changes"}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}