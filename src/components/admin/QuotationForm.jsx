import { useMemo, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fmt } from "@/lib/solar-calc";

const input = "h-11 w-full rounded-sm border border-input bg-background px-3 text-[13.5px] outline-none focus:ring-2 focus:ring-ring";
const STATUSES = ["Draft", "Under review", "Prepared", "Sent", "Accepted", "Rejected", "Expired"];

export default function QuotationForm({ initial, onCancel, onSubmit, busy, currency = "$" }) {
  const [form, setForm] = useState({
    reference: initial?.reference || "",
    customer_name: initial?.customer_name || "",
    customer_email: initial?.customer_email || "",
    customer_phone: initial?.customer_phone || "",
    site_address: initial?.site_address || "",
    labour_total: initial?.labour_total ?? 0,
    tax_rate: initial?.tax_rate ?? 0,
    currency: initial?.currency || "USD",
    terms: initial?.terms || "",
    valid_until: initial?.valid_until || "",
    notes: initial?.notes || "",
    status: initial?.status || "Draft",
    quote_request_id: initial?.quote_request_id || "",
  });
  const [items, setItems] = useState(
    initial?.items?.length ? initial.items : [{ description: "", quantity: 1, unit_price: 0 }],
  );

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  const setItem = (index, key, value) =>
    setItems((list) => list.map((item, i) => (i === index ? { ...item, [key]: key === "description" ? value : Number(value) || 0 } : item)));

  const totals = useMemo(() => {
    const materials = items.reduce((sum, i) => sum + (Number(i.quantity) || 0) * (Number(i.unit_price) || 0), 0);
    const labour = Number(form.labour_total) || 0;
    const subtotal = materials + labour;
    const tax = subtotal * ((Number(form.tax_rate) || 0) / 100);
    return { materials, labour, subtotal, tax, total: subtotal + tax };
  }, [items, form.labour_total, form.tax_rate]);

  function submit(e) {
    e.preventDefault();
    onSubmit({
      ...form,
      labour_total: Number(form.labour_total) || 0,
      tax_rate: Number(form.tax_rate) || 0,
      items: items.filter((i) => i.description.trim()),
      subtotal: totals.subtotal,
      tax_total: totals.tax,
      total: totals.total,
    });
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      <div className="max-h-[64vh] space-y-5 overflow-y-auto pr-1">
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Quotation reference">
            <input value={form.reference} onChange={set("reference")} className={input} placeholder="Auto if left blank" />
          </Field>
          <Field label="Status">
            <select value={form.status} onChange={set("status")} className={input}>
              {STATUSES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </Field>
          <Field label="Customer name" required>
            <input required value={form.customer_name} onChange={set("customer_name")} className={input} />
          </Field>
          <Field label="Customer email">
            <input type="email" value={form.customer_email} onChange={set("customer_email")} className={input} />
          </Field>
          <Field label="Customer phone">
            <input value={form.customer_phone} onChange={set("customer_phone")} className={input} />
          </Field>
          <Field label="Site address">
            <input value={form.site_address} onChange={set("site_address")} className={input} />
          </Field>
          <Field label="Valid until">
            <input type="date" value={form.valid_until} onChange={set("valid_until")} className={input} />
          </Field>
          <Field label="Currency">
            <input value={form.currency} onChange={set("currency")} className={input} />
          </Field>
        </div>

        <div>
          <div className="flex items-center justify-between">
            <p className="label-caps text-[9px] text-muted-foreground">Line items</p>
            <Button type="button" variant="outline" className="h-8 rounded-sm text-[10.5px] font-bold uppercase tracking-[0.1em]" onClick={() => setItems((l) => [...l, { description: "", quantity: 1, unit_price: 0 }])}>
              <Plus className="mr-1.5 h-3.5 w-3.5" /> Add line
            </Button>
          </div>
          <div className="mt-2 overflow-x-auto rounded-sm border border-border">
            <table className="w-full min-w-[560px] text-left text-[13px]">
              <thead>
                <tr className="border-b border-border bg-secondary/60">
                  {["Description", "Qty", "Unit price", "Line total", ""].map((h) => (
                    <th key={h} scope="col" className="label-caps px-2 py-2 text-[9px] text-muted-foreground">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {items.map((item, index) => (
                  <tr key={index} className="border-b border-border/70 last:border-0">
                    <td className="px-1 py-1.5">
                      <input value={item.description} onChange={(e) => setItem(index, "description", e.target.value)} placeholder="Equipment or work" className="h-9 w-full rounded-sm border border-input bg-background px-2 text-[13px]" />
                    </td>
                    <td className="px-1 py-1.5">
                      <input type="number" min="0" value={item.quantity} onChange={(e) => setItem(index, "quantity", e.target.value)} className="h-9 w-16 rounded-sm border border-input bg-background px-2 text-[13px]" />
                    </td>
                    <td className="px-1 py-1.5">
                      <input type="number" min="0" step="0.01" value={item.unit_price} onChange={(e) => setItem(index, "unit_price", e.target.value)} className="h-9 w-24 rounded-sm border border-input bg-background px-2 text-[13px]" />
                    </td>
                    <td className="px-2 py-1.5 tabular-nums text-muted-foreground">
                      {fmt((Number(item.quantity) || 0) * (Number(item.unit_price) || 0), 2)}
                    </td>
                    <td className="px-1 py-1.5 text-right">
                      <button type="button" onClick={() => setItems((l) => l.filter((_, i) => i !== index))} aria-label="Remove line" className="text-muted-foreground hover:text-destructive">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <Field label="Labour & installation">
            <input type="number" min="0" step="0.01" value={form.labour_total} onChange={set("labour_total")} className={input} />
          </Field>
          <Field label="Tax rate %">
            <input type="number" min="0" step="0.01" value={form.tax_rate} onChange={set("tax_rate")} className={input} />
          </Field>
          <div className="rounded-sm border border-border bg-secondary/60 p-3 text-[13px]">
            <div className="flex justify-between"><span className="text-muted-foreground">Materials</span><span className="tabular-nums">{currency}{fmt(totals.materials, 2)}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Labour</span><span className="tabular-nums">{currency}{fmt(totals.labour, 2)}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Tax</span><span className="tabular-nums">{currency}{fmt(totals.tax, 2)}</span></div>
            <div className="mt-1.5 flex justify-between border-t border-border pt-1.5 font-semibold"><span>Total</span><span className="tabular-nums">{currency}{fmt(totals.total, 2)}</span></div>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Terms and conditions">
            <textarea rows={4} value={form.terms} onChange={set("terms")} className={`${input} h-auto py-2`} placeholder="Payment terms, lead times, exclusions…" />
          </Field>
          <Field label="Notes">
            <textarea rows={4} value={form.notes} onChange={set("notes")} className={`${input} h-auto py-2`} />
          </Field>
        </div>
      </div>

      <div className="flex justify-end gap-2 border-t border-border pt-4">
        <Button type="button" variant="outline" className="rounded-sm" onClick={onCancel}>Cancel</Button>
        <Button type="submit" disabled={busy} className="rounded-sm">{busy ? "Saving…" : "Save quotation"}</Button>
      </div>
    </form>
  );
}

function Field({ label, required, children }) {
  return (
    <label className="block">
      <span className="label-caps mb-1.5 block text-[9px] text-muted-foreground">
        {label}
        {required && <span className="text-accent"> *</span>}
      </span>
      {children}
    </label>
  );
}