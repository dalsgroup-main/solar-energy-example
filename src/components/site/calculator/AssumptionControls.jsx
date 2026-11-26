import { fmt } from "@/lib/solar-calc";

const CONTROLS = [
  { key: "backup_hours", label: "Backup duration", unit: "hours", min: 1, max: 48, step: 1 },
  { key: "usable_capacity_pct", label: "Usable battery capacity", unit: "%", min: 40, max: 100, step: 5 },
  { key: "system_efficiency_pct", label: "System efficiency", unit: "%", min: 50, max: 100, step: 1 },
  { key: "peak_sun_hours", label: "Peak sun hours", unit: "h/day", min: 2, max: 8, step: 0.5 },
  { key: "design_margin_pct", label: "Design margin", unit: "%", min: 0, max: 60, step: 5 },
  { key: "power_factor", label: "Inverter power factor", unit: "", min: 0.6, max: 1, step: 0.05 },
];

export default function AssumptionControls({ assumptions, onChange }) {
  return (
    <div className="rounded-sm border border-border bg-card p-5">
      <h3 className="label-caps text-[9.5px] text-muted-foreground">Assumptions — adjust to suit your site</h3>
      <div className="mt-4 space-y-4">
        {CONTROLS.map((control) => (
          <div key={control.key}>
            <div className="flex items-baseline justify-between gap-3">
              <label htmlFor={control.key} className="text-[13px] font-medium">
                {control.label}
              </label>
              <span className="text-[12.5px] tabular-nums text-muted-foreground">
                {fmt(assumptions[control.key], control.step < 1 ? 2 : 0)} {control.unit}
              </span>
            </div>
            <input
              id={control.key}
              type="range"
              min={control.min}
              max={control.max}
              step={control.step}
              value={assumptions[control.key]}
              onChange={(e) => onChange({ ...assumptions, [control.key]: Number(e.target.value) })}
              className="mt-2 w-full accent-[hsl(var(--gold))]"
            />
          </div>
        ))}
      </div>
      <p className="mt-4 border-t border-border pt-3 text-[11.5px] leading-relaxed text-muted-foreground">
        Defaults are general estimates only. Peak sun hours vary by location and season in Zimbabwe — confirm them for your site.
      </p>
    </div>
  );
}