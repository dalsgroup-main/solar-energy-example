import { useState } from "react";
import { Button } from "@/components/ui/button";

const input = "h-11 w-full rounded-sm border border-input bg-background px-3 text-[13.5px] outline-none focus:ring-2 focus:ring-ring";

export default function EntityForm({ fields, record, defaults = {}, onCancel, onSubmit, busy }) {
  const [values, setValues] = useState(() => {
    const base = { ...defaults, ...(record || {}) };
    const next = {};
    fields.forEach((f) => {
      next[f.key] = base[f.key] ?? (f.type === "boolean" ? false : f.type === "number" ? "" : "");
    });
    return next;
  });

  const set = (key, value) => setValues((v) => ({ ...v, [key]: value }));

  function submit(e) {
    e.preventDefault();
    const payload = {};
    fields.forEach((f) => {
      const value = values[f.key];
      if (f.type === "number") payload[f.key] = value === "" || value === null ? null : Number(value);
      else if (f.type === "boolean") payload[f.key] = Boolean(value);
      else payload[f.key] = value;
    });
    onSubmit(payload);
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid max-h-[62vh] gap-4 overflow-y-auto pr-1 sm:grid-cols-2">
        {fields.map((field) => (
          <label key={field.key} className={`block ${field.full ? "sm:col-span-2" : ""}`}>
            <span className="label-caps mb-1.5 block text-[9px] text-muted-foreground">
              {field.label}
              {field.required && <span className="text-accent"> *</span>}
            </span>
            {field.type === "textarea" ? (
              <textarea
                rows={field.rows || 4}
                required={field.required}
                value={values[field.key] ?? ""}
                onChange={(e) => set(field.key, e.target.value)}
                className={`${input} h-auto py-2.5`}
                placeholder={field.placeholder}
              />
            ) : field.type === "select" ? (
              <select
                required={field.required}
                value={values[field.key] ?? ""}
                onChange={(e) => set(field.key, e.target.value)}
                className={input}
              >
                <option value="">Select…</option>
                {(field.options || []).map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            ) : field.type === "boolean" ? (
              <span className="flex h-11 items-center gap-2 rounded-sm border border-input bg-background px-3">
                <input
                  type="checkbox"
                  checked={Boolean(values[field.key])}
                  onChange={(e) => set(field.key, e.target.checked)}
                  className="h-4 w-4 accent-[hsl(var(--forest))]"
                />
                <span className="text-[13px] text-muted-foreground">{field.hint || "Yes"}</span>
              </span>
            ) : (
              <input
                type={field.type === "number" ? "number" : field.type === "date" ? "date" : "text"}
                step={field.step}
                required={field.required}
                value={values[field.key] ?? ""}
                onChange={(e) => set(field.key, e.target.value)}
                className={input}
                placeholder={field.placeholder}
              />
            )}
          </label>
        ))}
      </div>
      <div className="flex justify-end gap-2 border-t border-border pt-4">
        <Button type="button" variant="outline" className="rounded-sm" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={busy} className="rounded-sm">
          {busy ? "Saving…" : record ? "Save changes" : "Create record"}
        </Button>
      </div>
    </form>
  );
}