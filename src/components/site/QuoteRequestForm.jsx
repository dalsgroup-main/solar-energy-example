import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { CheckCircle2, Loader2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { submitQuoteRequest } from "@/lib/server-fns";
import { useAuth } from "@/lib/AuthContext";
import { fmt } from "@/lib/solar-calc";

const input = "h-12 w-full rounded-sm border border-input bg-background px-3 text-[14px] outline-none focus:ring-2 focus:ring-ring";

const OPTIONS = {
  property_type: ["Residential home", "Commercial premises", "Industrial / warehouse", "Farm / plot", "Institution", "Other"],
  service_type: [
    "Residential solar installation",
    "Commercial solar installation",
    "Agricultural solar solution",
    "Solar water pumping",
    "Solar equipment supply",
    "System upgrade",
    "Repairs and maintenance",
    "Custom renewable energy project",
  ],
  power_arrangement: ["Grid only", "Grid with generator", "Generator only", "No grid supply", "Existing solar system"],
  grid_availability: ["Reliable grid", "Unreliable grid / load shedding", "No grid connection"],
  timeframe: ["As soon as possible", "Within 1 month", "1–3 months", "3–6 months", "Just researching"],
};

export default function QuoteRequestForm({ initialItems = [], initialSolution = "", calculator = null }) {
  const submit = useServerFn(submitQuoteRequest);
  const { user } = useAuth();
  const [busy, setBusy] = useState(false);
  const [reference, setReference] = useState("");
  const [items, setItems] = useState(initialItems);
  const [form, setForm] = useState({
    full_name: "",
    company_name: "",
    email: "",
    phone: "",
    location: "",
    property_type: "Residential home",
    service_type: "Residential solar installation",
    power_arrangement: "Grid only",
    grid_availability: "Unreliable grid / load shedding",
    existing_equipment: "",
    required_capacity: "",
    preferred_equipment: initialSolution,
    timeframe: "Within 1 month",
    notes: "",
  });

  useEffect(() => {
    if (user) {
      setForm((f) => ({ ...f, full_name: f.full_name || user.full_name || "", email: f.email || user.email || "" }));
    }
  }, [user]);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  const setQty = (id, qty) => setItems((list) => list.map((i) => (i.product_id === id ? { ...i, quantity: Math.max(1, Number(qty) || 1) } : i)));
  const removeItem = (id) => setItems((list) => list.filter((i) => i.product_id !== id));

  async function onSubmit(e) {
    e.preventDefault();
    setBusy(true);
    try {
      const result = await submit({
        data: {
          ...form,
          items,
          calculator: calculator
            ? { appliances: calculator.appliances, totals: calculator.totals, assumptions: calculator.assumptions }
            : undefined,
          source: "website",
        },
      });
      setReference(result.reference);
      toast.success(`Enquiry saved — ${result.reference}`);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      toast.error("Your request was not saved. Please check the required fields and try again.");
    } finally {
      setBusy(false);
    }
  }

  if (reference) {
    return (
      <div className="rounded-sm border border-accent/60 bg-card p-6 lg:p-8">
        <CheckCircle2 className="h-7 w-7 text-accent" />
        <h2 className="mt-4 font-heading text-[24px] font-semibold">Enquiry received</h2>
        <p className="mt-2 text-[14.5px] text-muted-foreground">
          Your reference is{" "}
          <span className="font-semibold text-foreground tabular-nums">{reference}</span>. It is saved in our system and visible to
          the team.
        </p>
        <div className="mt-6 space-y-2.5 border-t border-border pt-4 text-[13.5px] text-foreground/80">
          <p>1. A technician reviews your loads and property details.</p>
          <p>2. We may contact you to arrange a site assessment.</p>
          <p>3. You receive a written specification and itemised quotation.</p>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild variant="outline" className="rounded-sm">
            <Link to="/products">Browse equipment</Link>
          </Button>
          <Button asChild className="rounded-sm">
            <Link to="/">Back to home</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-8">
      <fieldset className="space-y-4">
        <legend className="label-caps mb-3 text-[9.5px] text-muted-foreground">Your details</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Full name" required>
            <input required value={form.full_name} onChange={set("full_name")} className={input} />
          </Field>
          <Field label="Company name">
            <input value={form.company_name} onChange={set("company_name")} className={input} />
          </Field>
          <Field label="Email address" required>
            <input required type="email" value={form.email} onChange={set("email")} className={input} />
          </Field>
          <Field label="Phone number" required>
            <input required value={form.phone} onChange={set("phone")} className={input} placeholder="+263 …" />
          </Field>
          <Field label="Installation location" required className="sm:col-span-2">
            <input required value={form.location} onChange={set("location")} className={input} placeholder="Suburb, city or farm address" />
          </Field>
        </div>
      </fieldset>

      <fieldset className="space-y-4">
        <legend className="label-caps mb-3 text-[9.5px] text-muted-foreground">The property and system</legend>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Property type">
            <Select value={form.property_type} onChange={set("property_type")} options={OPTIONS.property_type} />
          </Field>
          <Field label="Service required">
            <Select value={form.service_type} onChange={set("service_type")} options={OPTIONS.service_type} />
          </Field>
          <Field label="Current power arrangement">
            <Select value={form.power_arrangement} onChange={set("power_arrangement")} options={OPTIONS.power_arrangement} />
          </Field>
          <Field label="Grid availability">
            <Select value={form.grid_availability} onChange={set("grid_availability")} options={OPTIONS.grid_availability} />
          </Field>
          <Field label="Existing solar equipment">
            <input value={form.existing_equipment} onChange={set("existing_equipment")} className={input} placeholder="None, or describe what is installed" />
          </Field>
          <Field label="Required capacity, if known">
            <input value={form.required_capacity} onChange={set("required_capacity")} className={input} placeholder="e.g. 5 kWp / 10 kWh" />
          </Field>
          <Field label="Preferred equipment">
            <input value={form.preferred_equipment} onChange={set("preferred_equipment")} className={input} />
          </Field>
          <Field label="Installation timeframe">
            <Select value={form.timeframe} onChange={set("timeframe")} options={OPTIONS.timeframe} />
          </Field>
        </div>
        <Field label="Additional requirements">
          <textarea rows={4} value={form.notes} onChange={set("notes")} className={`${input} h-auto py-3`} placeholder="Critical loads, backup expectations, access constraints…" />
        </Field>
      </fieldset>

      {items.length > 0 && (
        <fieldset>
          <legend className="label-caps mb-3 text-[9.5px] text-muted-foreground">Selected equipment</legend>
          <div className="divide-y divide-border rounded-sm border border-border bg-card">
            {items.map((item) => (
              <div key={item.product_id} className="flex flex-wrap items-center gap-3 p-3">
                <div className="min-w-0 flex-1">
                  <p className="text-[14px] font-medium">{item.name}</p>
                  <p className="text-[12px] text-muted-foreground">
                    {[item.brand, item.model].filter(Boolean).join(" · ") || "Specification confirmed on quotation"}
                  </p>
                </div>
                <label className="flex items-center gap-2 text-[12px] text-muted-foreground">
                  Qty
                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) => setQty(item.product_id, e.target.value)}
                    className="h-9 w-16 rounded-sm border border-input bg-background px-2 text-[13px]"
                  />
                </label>
                <button type="button" onClick={() => removeItem(item.product_id)} aria-label={`Remove ${item.name}`} className="text-muted-foreground hover:text-destructive">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </fieldset>
      )}

      {calculator && (
        <fieldset>
          <legend className="label-caps mb-3 text-[9.5px] text-muted-foreground">Attached calculator results</legend>
          <div className="rounded-sm border border-border bg-secondary/60 p-4 text-[13px]">
            <p className="text-foreground/80">
              Connected load {fmt(calculator.totals.connected_w)} W · Daily {fmt(calculator.totals.daily_kwh, 2)} kWh · Monthly{" "}
              {fmt(calculator.totals.monthly_kwh, 1)} kWh · Inverter {fmt(calculator.totals.inverter_va)} VA · Battery{" "}
              {fmt(calculator.totals.battery_wh / 1000, 1)} kWh · Array {fmt(calculator.totals.array_w / 1000, 1)} kWp
            </p>
            <p className="mt-2 text-[11.5px] text-muted-foreground">
              Assumptions: {calculator.assumptions.backup_hours} h backup, {calculator.assumptions.usable_capacity_pct}% usable battery,{" "}
              {calculator.assumptions.peak_sun_hours} peak sun hours, {calculator.assumptions.system_efficiency_pct}% efficiency,{" "}
              {calculator.assumptions.design_margin_pct}% margin. Appliance list is saved with this enquiry.
            </p>
          </div>
        </fieldset>
      )}

      <div>
        <Button type="submit" disabled={busy} className="min-h-[54px] w-full rounded-sm text-[11.5px] font-bold uppercase tracking-[0.16em] sm:w-auto sm:px-10">
          {busy ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
          {busy ? "Saving enquiry" : "Submit quote request"}
        </Button>
        <p className="mt-3 max-w-xl text-[11.5px] leading-relaxed text-muted-foreground">
          Submitting saves your enquiry to our system and generates a reference. It does not commit you to any purchase, and no
          pricing is promised until a technician has reviewed the property.
        </p>
      </div>
    </form>
  );
}

function Field({ label, required, className = "", children }) {
  return (
    <label className={`block ${className}`}>
      <span className="label-caps mb-1.5 block text-[9px] text-muted-foreground">
        {label}
        {required && <span className="text-accent"> *</span>}
      </span>
      {children}
    </label>
  );
}

function Select({ value, onChange, options }) {
  return (
    <select value={value} onChange={onChange} className={input}>
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}