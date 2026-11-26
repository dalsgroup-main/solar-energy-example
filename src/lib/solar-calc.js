// Solar sizing estimates. Every formula is shown in the interface; nothing here is a certified design.
export const DEFAULT_ASSUMPTIONS = {
  backup_hours: 6,
  usable_capacity_pct: 80,
  system_efficiency_pct: 85,
  peak_sun_hours: 5,
  design_margin_pct: 25,
  power_factor: 0.8,
};

export const STARTER_APPLIANCES = [
  { id: "a1", name: "LED lights", qty: 12, watts: 9, hours: 5, days: 7 },
  { id: "a2", name: "Television", qty: 1, watts: 80, hours: 5, days: 7 },
  { id: "a3", name: "Refrigerator", qty: 1, watts: 150, hours: 24, days: 7 },
  { id: "a4", name: "Borehole pump", qty: 1, watts: 750, hours: 2, days: 4 },
];

const num = (value) => {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? n : 0;
};

export function compute(appliances, assumptions) {
  const a = { ...DEFAULT_ASSUMPTIONS, ...assumptions };
  const rows = appliances.map((item) => {
    const qty = num(item.qty);
    const watts = num(item.watts);
    const hours = num(item.hours);
    const days = Math.min(7, num(item.days) || 7);
    const connected = qty * watts;
    const daily = connected * hours * (days / 7);
    return { ...item, qty, watts, hours, days, connected, daily };
  });

  const connected_w = rows.reduce((sum, r) => sum + r.connected, 0);
  const daily_wh = rows.reduce((sum, r) => sum + r.daily, 0);
  const daily_kwh = daily_wh / 1000;
  const monthly_kwh = daily_kwh * 30.44;

  const inverter_va = connected_w > 0 ? (connected_w / a.power_factor) * (1 + a.design_margin_pct / 100) : 0;
  const battery_wh = daily_wh > 0 ? (daily_wh * (a.backup_hours / 24)) / (a.usable_capacity_pct / 100) : 0;
  const array_w =
    daily_wh > 0 ? (daily_wh / (a.peak_sun_hours * (a.system_efficiency_pct / 100))) * (1 + a.design_margin_pct / 100) : 0;

  return {
    rows,
    connected_w,
    daily_wh,
    daily_kwh,
    monthly_kwh,
    inverter_va,
    inverter_kva: inverter_va / 1000,
    battery_wh,
    battery_kwh: battery_wh / 1000,
    array_w,
    array_kwp: array_w / 1000,
    assumptions: a,
  };
}

export const fmt = (value, digits = 0) =>
  Number(value || 0).toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });