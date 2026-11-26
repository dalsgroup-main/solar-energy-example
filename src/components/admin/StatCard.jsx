export default function StatCard({ label, value, hint, tone = "default" }) {
  return (
    <div className="rounded-sm border border-border bg-card p-4">
      <p className="label-caps text-[9px] text-muted-foreground">{label}</p>
      <p className={`mt-2 font-heading text-[26px] font-semibold leading-none tabular-nums ${tone === "accent" ? "text-accent" : ""}`}>
        {value}
      </p>
      {hint && <p className="mt-1.5 text-[11.5px] leading-snug text-muted-foreground">{hint}</p>}
    </div>
  );
}