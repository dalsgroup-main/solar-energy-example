import { cn } from "@/lib/utils";

export default function SectionLabel({ children, tone = "dark", className }) {
  return (
    <p
      className={cn(
        "label-caps flex items-center gap-2.5",
        tone === "light" ? "text-accent" : "text-muted-foreground",
        className,
      )}
    >
      <span className="h-px w-7 bg-accent" aria-hidden="true" />
      {children}
    </p>
  );
}