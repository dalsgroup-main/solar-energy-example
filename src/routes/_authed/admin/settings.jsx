import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { DEFAULT_SETTINGS } from "@/lib/site-defaults";

export const Route = createFileRoute("/_authed/admin/settings")({
  component: SettingsPage,
});

const SECTIONS = [
  {
    title: "Company",
    fields: [
      { key: "company_name", label: "Company name (full)" },
      { key: "short_name", label: "Short name" },
      { key: "tagline", label: "Tagline" },
      { key: "address_line", label: "Physical address" },
      { key: "city", label: "City" },
      { key: "country", label: "Country" },
      { key: "hours", label: "Opening hours" },
    ],
  },
  {
    title: "Contact channels",
    fields: [
      { key: "phone_primary", label: "Primary phone" },
      { key: "phone_secondary", label: "Secondary phone" },
      { key: "whatsapp_number", label: "WhatsApp number (digits with country code)" },
      { key: "email_primary", label: "Primary email" },
      { key: "email_sales", label: "Sales email" },
    ],
  },
  {
    title: "Social links",
    fields: [
      { key: "facebook_url", label: "Facebook URL" },
      { key: "instagram_url", label: "Instagram URL" },
      { key: "linkedin_url", label: "LinkedIn URL" },
      { key: "x_url", label: "X URL" },
    ],
  },
  {
    title: "Homepage copy",
    textareas: [
      { key: "hero_headline", label: "Hero headline", rows: 2 },
      { key: "hero_subtext", label: "Hero supporting text", rows: 3 },
      { key: "intro_heading", label: "Introduction heading", rows: 2 },
      { key: "intro_body", label: "Introduction body", rows: 3 },
    ],
    fields: [{ key: "hero_image", label: "Hero image URL" }],
  },
  {
    title: "Page copy",
    textareas: [
      { key: "about_heading", label: "About page heading", rows: 2 },
      { key: "about_body", label: "About page body", rows: 4 },
      { key: "maintenance_intro", label: "Maintenance page intro", rows: 3 },
      { key: "quote_intro", label: "Quote page intro", rows: 2 },
      { key: "calculator_intro", label: "Calculator page intro", rows: 3 },
    ],
    fields: [{ key: "about_image", label: "About image URL" }],
  },
];

const NUMBER_FIELDS = [
  { key: "backup_hours", label: "Default backup duration (hours)" },
  { key: "usable_capacity_pct", label: "Default usable battery capacity (%)" },
  { key: "system_efficiency_pct", label: "Default system efficiency (%)" },
  { key: "peak_sun_hours", label: "Default peak sun hours" },
  { key: "design_margin_pct", label: "Default design margin (%)" },
];

const input = "h-11 w-full rounded-sm border border-input bg-background px-3 text-[13.5px] outline-none focus:ring-2 focus:ring-ring";

function SettingsPage() {
  const queryClient = useQueryClient();
  const [values, setValues] = useState(null);

  const { data, isLoading } = useQuery({
    queryKey: ["admin", "settings"],
    queryFn: async () => {
      const result = await base44.entities.SiteSettings.list({ sort: "-updated_date", limit: 1 });
      const rows = Array.isArray(result) ? result : result.items || [];
      return rows[0] || null;
    },
  });

  useEffect(() => {
    if (values === null && !isLoading) setValues({ ...DEFAULT_SETTINGS, ...(data || {}) });
  }, [data, isLoading, values]);

  const save = useMutation({
    mutationFn: async (payload) => {
      const clean = { ...payload };
      delete clean.id;
      delete clean.created_date;
      delete clean.updated_date;
      delete clean.created_by_id;
      return data ? base44.entities.SiteSettings.update(data.id, clean) : base44.entities.SiteSettings.create(clean);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin", "settings"] });
      toast.success("Website settings saved");
    },
    onError: () => toast.error("Settings could not be saved."),
  });

  if (!values) {
    return <p className="text-[13.5px] text-muted-foreground">Loading settings…</p>;
  }

  const set = (key, value) => setValues((v) => ({ ...v, [key]: value }));

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        save.mutate(values);
      }}
      className="space-y-6"
    >
      <div>
        <h1 className="font-heading text-[24px] font-semibold tracking-tight">Website settings</h1>
        <p className="mt-1 max-w-2xl text-[13.5px] text-muted-foreground">
          Company details, contact channels and page copy used across the public website.
        </p>
      </div>

      {SECTIONS.map((section) => (
        <fieldset key={section.title} className="rounded-sm border border-border bg-card p-4">
          <legend className="label-caps px-1 text-[9px] text-accent">{section.title}</legend>
          <div className="mt-2 grid gap-3 sm:grid-cols-2">
            {(section.fields || []).map((field) => (
              <label key={field.key} className="block">
                <span className="label-caps mb-1.5 block text-[9px] text-muted-foreground">{field.label}</span>
                <input value={values[field.key] ?? ""} onChange={(e) => set(field.key, e.target.value)} className={input} />
              </label>
            ))}
            {(section.textareas || []).map((field) => (
              <label key={field.key} className="block sm:col-span-2">
                <span className="label-caps mb-1.5 block text-[9px] text-muted-foreground">{field.label}</span>
                <textarea
                  rows={field.rows || 3}
                  value={values[field.key] ?? ""}
                  onChange={(e) => set(field.key, e.target.value)}
                  className={`${input} h-auto py-2`}
                />
              </label>
            ))}
          </div>
        </fieldset>
      ))}

      <fieldset className="rounded-sm border border-border bg-card p-4">
        <legend className="label-caps px-1 text-[9px] text-accent">Calculator defaults</legend>
        <div className="mt-2 grid gap-3 sm:grid-cols-3">
          {NUMBER_FIELDS.map((field) => (
            <label key={field.key} className="block">
              <span className="label-caps mb-1.5 block text-[9px] text-muted-foreground">{field.label}</span>
              <input
                type="number"
                step="0.5"
                value={values[field.key] ?? ""}
                onChange={(e) => set(field.key, e.target.value === "" ? "" : Number(e.target.value))}
                className={input}
              />
            </label>
          ))}
          <label className="block">
            <span className="label-caps mb-1.5 block text-[9px] text-muted-foreground">Currency code</span>
            <input value={values.currency ?? ""} onChange={(e) => set("currency", e.target.value)} className={input} />
          </label>
          <label className="block">
            <span className="label-caps mb-1.5 block text-[9px] text-muted-foreground">Currency symbol</span>
            <input value={values.currency_symbol ?? ""} onChange={(e) => set("currency_symbol", e.target.value)} className={input} />
          </label>
        </div>
      </fieldset>

      <div className="sticky bottom-0 flex justify-end border-t border-border bg-background/90 py-3 backdrop-blur">
        <Button type="submit" disabled={save.isPending} className="rounded-sm px-6 text-[11.5px] font-bold uppercase tracking-[0.14em]">
          {save.isPending ? "Saving…" : "Save website settings"}
        </Button>
      </div>
    </form>
  );
}