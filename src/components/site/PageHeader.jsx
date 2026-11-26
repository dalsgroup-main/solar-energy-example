import SectionLabel from "@/components/site/SectionLabel";
import { cn } from "@/lib/utils";

export default function PageHeader({ label, title, intro, children, className }) {
  return (
    <header className={cn("relative overflow-hidden border-b border-border bg-secondary/40", className)}>
      <div className="absolute inset-0 grid-cells opacity-60" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1400px] px-5 pb-12 pt-12 lg:px-10 lg:pb-16 lg:pt-16">
        <SectionLabel>{label}</SectionLabel>
        <div className="mt-5 grid gap-8 lg:grid-cols-12 lg:items-end">
          <h1 className="display-xl text-[clamp(2.1rem,4.4vw,3.6rem)] lg:col-span-7">{title}</h1>
          {intro && (
            <p className="max-w-xl text-[15px] leading-relaxed text-muted-foreground lg:col-span-5">{intro}</p>
          )}
        </div>
        {children}
      </div>
    </header>
  );
}