import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

function SunMark() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className="h-5 w-5">
      <circle cx="16" cy="16" r="5.4" fill="currentColor" />
      <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <path d="M16 2.5v4M16 25.5v4M2.5 16h4M25.5 16h4M6.6 6.6l2.8 2.8M22.6 22.6l2.8 2.8M25.4 6.6l-2.8 2.8M9.4 22.6l-2.8 2.8" />
      </g>
    </svg>
  );
}

export default function Logo({ tone = "dark", compact = false, className }) {
  const ink = tone === "light" ? "text-primary-foreground" : "text-foreground";
  return (
    <Link to="/" className={cn("group flex items-center gap-3", className)} aria-label="Solar & Renewable Energy Company Example — home">
      <span
        className={cn(
          "flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border transition-colors",
          tone === "light" ? "border-accent/50 text-accent" : "border-foreground/20 text-accent group-hover:border-accent",
        )}
      >
        <SunMark />
      </span>
      <span className="leading-none">
        <span className={cn("block font-heading text-[12px] font-bold uppercase tracking-[0.14em]", ink)}>
          Solar &amp; Renewable Energy
        </span>
        <span className="mt-1 flex items-baseline gap-2">
          <span className={cn("block font-heading text-[12px] font-bold uppercase tracking-[0.14em]", ink)}>Company</span>
          <span className="label-caps text-[9px] tracking-[0.34em] text-accent">Example</span>
        </span>
        {!compact && (
          <span className={cn("mt-1.5 block text-[10px] tracking-[0.16em]", tone === "light" ? "text-primary-foreground/60" : "text-muted-foreground")}>
            Zimbabwe
          </span>
        )}
      </span>
    </Link>
  );
}