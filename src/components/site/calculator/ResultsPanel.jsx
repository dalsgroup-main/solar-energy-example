import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { fmt } from "@/lib/solar-calc";

function Metric({ label, value, unit, note }) {
  return (
    <div className="border-t border-border pt-4">
      <p className="label-caps text-[9px] text-muted-foreground">{label}</p>
      <p className="mt-1.5 font-heading text-[22px] font-semibold leading-none tabular-nums">
        {value}
        <span className="ml-1 text-[13px] font-medium text-muted-foreground">{unit}</span>
      </p>
      {note && <p className="mt-1.5 text-[11.5px] leading-relaxed text-muted-foreground">{note}</p>}
    </div>
  );
}

export default function ResultsPanel({ result, onTransfer }) {
  const a = result.assumptions;
  return (
    <div className="rounded-sm border border-border bg-card p-5 lg:sticky lg:top-24">
      <p className="label-caps text-[9.5px] text-accent">Indicative results</p>
      <div className="mt-4 space-y-4">
        <Metric label="Total connected power" value={fmt(result.connected_w)} unit="W" note="Sum of every appliance's quantity × power rating." />
        <Metric label="Daily energy consumption" value={fmt(result.daily_wh)} unit="Wh" note="Each appliance's connected power × hours/day, weighted by days/week." />
        <Metric label="Daily energy" value={fmt(result.daily_kwh, 2)} unit="kWh" />
        <Metric label="Monthly energy" value={fmt(result.monthly_kwh, 1)} unit="kWh" note="Daily kWh × 30.44 days." />
        <Metric
          label="Inverter capacity"
          value={fmt(result.inverter_kva, 1)}
          unit="kVA"
          note={`Connected W ÷ ${a.power_factor} power factor × (1 + ${a.design_margin_pct}% margin).`}
        />
        <Metric
          label="Battery storage needed"
          value={fmt(result.battery_kwh, 1)}
          unit="kWh"
          note={`Daily kWh × ${a.backup_hours} h ÷ 24 ÷ ${a.usable_capacity_pct}% usable capacity.`}
        />
        <Metric
          label="Solar array capacity"
          value={fmt(result.array_kwp, 1)}
          unit="kWp"
          note={`Daily kWh ÷ (${a.peak_sun_hours} peak sun hours × ${a.system_efficiency_pct}% efficiency) × (1 + ${a.design_margin_pct}% margin).`}
        />
      </div>

      <Button onClick={onTransfer} className="mt-6 min-h-[50px] w-full rounded-sm text-[11.5px] font-bold uppercase tracking-[0.14em]">
        Send these results with a quote request <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
      <p className="mt-3 text-[11.5px] leading-relaxed text-muted-foreground">
        These are estimates, not a design. Battery, inverter and panel capacities are different measurements and are not
        interchangeable. A site assessment is required before any system is specified.
      </p>
    </div>
  );
}