import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import StatusBadge from "@/components/admin/StatusBadge";
import QuotationForm from "@/components/admin/QuotationForm";
import { fmt } from "@/lib/solar-calc";

export const Route = createFileRoute("/_authed/admin/quotations")({
  validateSearch: (search) => ({ from: typeof search.from === "string" && search.from ? search.from : undefined }),
  component: QuotationsPage,
});

function QuotationsPage() {
  const { from } = Route.useSearch();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [prefill, setPrefill] = useState(null);

  const { data: quotations = [], isLoading } = useQuery({
    queryKey: ["admin", "quotations"],
    queryFn: async () => {
      const result = await base44.entities.Quotation.list({ sort: "-created_date", limit: 200 });
      return Array.isArray(result) ? result : result.items || [];
    },
  });

  const { data: sourceRequest } = useQuery({
    queryKey: ["admin", "quote-request", from],
    enabled: Boolean(from),
    queryFn: async () => {
      const result = await base44.entities.QuoteRequest.list({ sort: "-created_date", limit: 200 });
      const rows = Array.isArray(result) ? result : result.items || [];
      return rows.find((r) => r.id === from) || null;
    },
  });

  useEffect(() => {
    if (!sourceRequest) return;
    setPrefill({
      quote_request_id: sourceRequest.id,
      customer_name: sourceRequest.full_name,
      customer_email: sourceRequest.email,
      customer_phone: sourceRequest.phone,
      site_address: sourceRequest.location,
      items: (sourceRequest.items || []).map((item) => ({
        description: `${item.name}${item.model ? ` (${item.model})` : ""}`,
        quantity: item.quantity || 1,
        unit_price: 0,
      })),
      status: "Draft",
    });
    setEditing(null);
    setOpen(true);
  }, [sourceRequest]);

  const save = useMutation({
    mutationFn: (values) => {
      const payload = {
        ...values,
        reference: values.reference || `QTN-${Date.now().toString(36).toUpperCase().slice(-6)}`,
      };
      return editing ? base44.entities.Quotation.update(editing.id, payload) : base44.entities.Quotation.create(payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "quotations"] });
      setOpen(false);
      setEditing(null);
      setPrefill(null);
      toast.success("Quotation saved");
    },
    onError: () => toast.error("That quotation could not be saved."),
  });

  const remove = useMutation({
    mutationFn: (id) => base44.entities.Quotation.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "quotations"] });
      toast.success("Quotation deleted");
    },
    onError: () => toast.error("That quotation could not be deleted."),
  });

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-heading text-[24px] font-semibold tracking-tight">Quotations</h1>
          <p className="mt-1 max-w-2xl text-[13.5px] text-muted-foreground">
            Prepare itemised quotations. Totals are calculated from the lines, labour and tax rate you enter.
          </p>
        </div>
        <Button
          className="rounded-sm text-[11.5px] font-bold uppercase tracking-[0.14em]"
          onClick={() => { setEditing(null); setPrefill(null); setOpen(true); }}
        >
          <Plus className="mr-2 h-4 w-4" /> New quotation
        </Button>
      </div>

      <div className="mt-5 overflow-x-auto rounded-sm border border-border bg-card">
        <table className="w-full min-w-[820px] text-left text-[13.5px]">
          <thead>
            <tr className="border-b border-border bg-secondary/60">
              {["Reference", "Customer", "Items", "Total", "Valid until", "Status", ""].map((h) => (
                <th key={h} scope="col" className="label-caps px-3 py-2.5 text-[9px] font-semibold text-muted-foreground">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {isLoading && <tr><td colSpan={7} className="px-3 py-10 text-center text-[13px] text-muted-foreground">Loading quotations…</td></tr>}
            {!isLoading && quotations.length === 0 && (
              <tr><td colSpan={7} className="px-3 py-10 text-center text-[13px] text-muted-foreground">No quotations yet. Prepare one from an enquiry, or create a blank quotation.</td></tr>
            )}
            {quotations.map((q) => (
              <tr key={q.id} className="border-b border-border/70 last:border-0 hover:bg-secondary/30">
                <td className="px-3 py-2.5 font-medium tabular-nums">{q.reference || "—"}</td>
                <td className="px-3 py-2.5">
                  <p>{q.customer_name}</p>
                  <p className="text-[11.5px] text-muted-foreground">{q.customer_email || "—"}</p>
                </td>
                <td className="px-3 py-2.5">{(q.items || []).length}</td>
                <td className="px-3 py-2.5 tabular-nums">{q.currency || "USD"} {fmt(q.total, 2)}</td>
                <td className="px-3 py-2.5 text-[12px] text-muted-foreground">{q.valid_until || "—"}</td>
                <td className="px-3 py-2.5"><StatusBadge value={q.status} /></td>
                <td className="px-3 py-2.5 text-right">
                  <div className="inline-flex gap-1">
                    <button type="button" onClick={() => { setEditing(q); setPrefill(null); setOpen(true); }} aria-label="Edit quotation" className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-border text-muted-foreground hover:text-foreground">
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button type="button" onClick={() => window.confirm("Delete this quotation?") && remove.mutate(q.id)} aria-label="Delete quotation" className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-border text-muted-foreground hover:text-destructive">
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Dialog open={open} onOpenChange={(v) => { setOpen(v); if (!v) { setEditing(null); setPrefill(null); } }}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle className="font-heading">{editing ? "Edit quotation" : "New quotation"}</DialogTitle>
          </DialogHeader>
          <QuotationForm
            initial={editing || prefill || {}}
            busy={save.isPending}
            onCancel={() => { setOpen(false); setEditing(null); setPrefill(null); }}
            onSubmit={(values) => save.mutate(values)}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}