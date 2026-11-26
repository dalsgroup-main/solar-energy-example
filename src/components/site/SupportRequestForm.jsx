import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { submitSupportTicket } from "@/lib/server-fns";

const CATEGORIES = [
  "Maintenance request",
  "Equipment fault",
  "Inverter problem",
  "Battery concern",
  "Performance concern",
  "Installation issue",
  "Warranty enquiry",
  "General enquiry",
];

export default function SupportRequestForm({ defaultCategory = "Maintenance request", compact = false }) {
  const submit = useServerFn(submitSupportTicket);
  const [busy, setBusy] = useState(false);
  const [reference, setReference] = useState("");
  const [form, setForm] = useState({
    customer_name: "",
    customer_email: "",
    phone: "",
    related_product: "",
    related_installation: "",
    category: defaultCategory,
    description: "",
    priority: "Normal",
  });

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  async function onSubmit(e) {
    e.preventDefault();
    setBusy(true);
    try {
      const result = await submit({ data: form });
      setReference(result.reference);
      toast.success(`Request received — ${result.reference}`);
    } catch (error) {
      toast.error("We could not save your request. Please check the fields and try again.");
    } finally {
      setBusy(false);
    }
  }

  if (reference) {
    return (
      <div className="rounded-sm border border-accent/50 bg-card p-6">
        <p className="label-caps text-[9.5px] text-accent">Request received</p>
        <h3 className="mt-2 font-heading text-[19px] font-semibold">Reference {reference}</h3>
        <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
          Your request has been saved and is visible to our support team. Keep this reference for follow-up — we will contact you
          on the number you provided.
        </p>
        <Button variant="outline" className="mt-5 rounded-sm" onClick={() => setReference("")}>
          Submit another request
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-sm border border-border bg-card p-5 lg:p-6">
      <div className={compact ? "space-y-4" : "grid gap-4 sm:grid-cols-2"}>
        <Field label="Full name" required>
          <input required value={form.customer_name} onChange={set("customer_name")} className={inputClass} />
        </Field>
        <Field label="Email address" required>
          <input required type="email" value={form.customer_email} onChange={set("customer_email")} className={inputClass} />
        </Field>
        <Field label="Phone number">
          <input value={form.phone} onChange={set("phone")} className={inputClass} />
        </Field>
        <Field label="Request type">
          <select value={form.category} onChange={set("category")} className={inputClass}>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Related product or system">
          <input value={form.related_product} onChange={set("related_product")} className={inputClass} placeholder="e.g. 5 kVA hybrid inverter" />
        </Field>
        <Field label="Priority">
          <select value={form.priority} onChange={set("priority")} className={inputClass}>
            {["Low", "Normal", "High", "Urgent"].map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </Field>
      </div>
      <Field label="Describe the issue or request" required>
        <textarea
          required
          minLength={10}
          rows={compact ? 3 : 4}
          value={form.description}
          onChange={set("description")}
          className={inputClass}
          placeholder="What is happening, and since when?"
        />
      </Field>
      <Button type="submit" disabled={busy} className="min-h-[50px] w-full rounded-sm text-[11.5px] font-bold uppercase tracking-[0.16em]">
        {busy ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
        {busy ? "Saving request" : "Submit request"}
      </Button>
      <p className="text-[11.5px] leading-relaxed text-muted-foreground">
        This form saves your request to our system — it does not send a WhatsApp message or email automatically.
      </p>
    </form>
  );
}

const inputClass =
  "h-12 w-full rounded-sm border border-input bg-background px-3 text-[14px] outline-none focus:ring-2 focus:ring-ring";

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