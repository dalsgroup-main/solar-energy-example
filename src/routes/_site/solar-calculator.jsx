import { useMemo, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import PageHeader from "@/components/site/PageHeader";
import SectionLabel from "@/components/site/SectionLabel";
import ApplianceEditor from "@/components/site/calculator/ApplianceEditor";
import AssumptionControls from "@/components/site/calculator/AssumptionControls";
import ResultsPanel from "@/components/site/calculator/ResultsPanel";
import { compute, DEFAULT_ASSUMPTIONS, STARTER_APPLIANCES, fmt } from "@/lib/solar-calc";
import { useSiteSettings } from "@/lib/use-site-settings";

export const Route = createFileRoute("/_site/solar-calculator")({
  head: () => ({
    meta: [
      { title: "Solar Calculator | Solar & Renewable Energy Company Example" },
      {
        name: "description",
        content:
          "Estimate your daily energy use, inverter size, battery storage and solar array capacity, with every assumption shown and adjustable.",
      },
    ],
  }),
  component: CalculatorPage,
});

function CalculatorPage() {
  const s = useSiteSettings();
  const navigate = useNavigate();

  const [rows, setRows] = useState(STARTER_APPLIANCES);
  const [assumptions, setAssumptions] = useState({
    ...DEFAULT_ASSUMPTIONS,
    backup_hours: s.backup_hours ?? DEFAULT_ASSUMPTIONS.backup_hours,
    usable_capacity_pct: s.usable_capacity_pct ?? DEFAULT_ASSUMPTIONS.usable_capacity_pct,
    system_efficiency_pct: s.system_efficiency_pct ?? DEFAULT_ASSUMPTIONS.system_efficiency_pct,
    peak_sun_hours: s.peak_sun_hours ?? DEFAULT_ASSUMPTIONS.peak_sun_hours,
    design_margin_pct: s.design_margin_pct ?? DEFAULT_ASSUMPTIONS.design_margin_pct,
  });

  const result = useMemo(() => compute(rows, assumptions), [rows, assumptions]);

  function transfer() {
    const payload = {
      appliances: result.rows.map(({ name, qty, watts, hours, days }) => ({ name, qty, watts, hours, days })),
      totals: {
        connected_w: Math.round(result.connected_w),
        daily_wh: Math.round(result.daily_wh),
        daily_kwh: Number(result.daily_kwh.toFixed(2)),
        monthly_kwh: Number(result.monthly_kwh.toFixed(1)),
        inverter_va: Math.round(result.inverter_va),
        battery_wh: Math.round(result.battery_wh),
        array_w: Math.round(result.array_w),
      },
      assumptions: result.assumptions,
    };
    try {
      sessionStorage.setItem("solarCalculatorResult", JSON.stringify(payload));
    } catch {
      // storage unavailable — the quote page still works without the snapshot
    }
    navigate({ to: "/request-quote", search: { calc: "1" } });
  }

  return (
    <>
      <PageHeader
        label="[ Solar calculator ]"
        title="Work out what your property actually needs"
        intro={s.calculator_intro}
      />

      <section className="border-b border-border">
        <div className="mx-auto grid max-w-[1400px] gap-8 px-5 py-12 lg:grid-cols-12 lg:px-10 lg:py-16">
          <div className="lg:col-span-8">
            <SectionLabel>[ Step 1 — your loads ]</SectionLabel>
            <h2 className="mt-3 font-heading text-[20px] font-semibold">Appliances and equipment</h2>
            <p className="mt-2 max-w-2xl text-[13.5px] leading-relaxed text-muted-foreground">
              Add each appliance with its power rating in watts and how long it runs. Ratings are usually printed on the appliance
              label or in its manual.
            </p>
            <div className="mt-6">
              <ApplianceEditor rows={rows} onChange={setRows} />
            </div>

            <div className="mt-8 rounded-sm border border-border bg-secondary/60 p-4">
              <p className="text-[12.5px] leading-relaxed text-foreground/80">
                <strong className="font-semibold">Connected power:</strong> {fmt(result.connected_w)} W ·{" "}
                <strong className="font-semibold">Daily energy:</strong> {fmt(result.daily_wh)} Wh ({fmt(result.daily_kwh, 2)} kWh)
              </p>
            </div>

            <div className="mt-10">
              <SectionLabel>[ Step 2 — assumptions ]</SectionLabel>
              <div className="mt-4">
                <AssumptionControls assumptions={assumptions} onChange={setAssumptions} />
              </div>
            </div>
          </div>

          <div className="lg:col-span-4">
            <SectionLabel>[ Step 3 — results ]</SectionLabel>
            <div className="mt-4">
              <ResultsPanel result={result} onTransfer={transfer} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}