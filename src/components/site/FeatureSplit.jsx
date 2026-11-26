import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import SectionLabel from "@/components/site/SectionLabel";

export default function FeatureSplit({ label, heading, body, image, alt, points = [], cta, reverse = false, tone = "light" }) {
  const dark = tone === "dark";
  return (
    <section className={dark ? "border-b border-border bg-primary text-primary-foreground" : "border-b border-border bg-background"}>
      <div className={`mx-auto grid max-w-[1400px] items-stretch lg:grid-cols-12 ${reverse ? "lg:[&>*:first-child]:order-2" : ""}`}>
        <div className="relative min-h-[260px] lg:col-span-6">
          <Image src={image} alt={alt || heading} className="h-full w-full object-cover" fittingType="fill" />
        </div>
        <div className="px-5 py-12 sm:px-8 lg:col-span-6 lg:px-14 lg:py-16">
          <SectionLabel tone={dark ? "light" : "dark"}>{label}</SectionLabel>
          <h2 className="mt-4 max-w-md font-heading text-[clamp(1.6rem,2.6vw,2.25rem)] font-semibold leading-[1.12]">{heading}</h2>
          <p className={`mt-4 max-w-lg text-[15px] leading-relaxed ${dark ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
            {body}
          </p>
          {points.length > 0 && (
            <ul className={`mt-6 space-y-2.5 text-[14px] ${dark ? "text-primary-foreground/75" : "text-foreground/80"}`}>
              {points.map((p) => (
                <li key={p} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
          )}
          {cta && (
            <Link
              to={cta.to}
              className={`mt-8 inline-flex min-h-[48px] items-center gap-2 rounded-sm px-6 text-[11.5px] font-bold uppercase tracking-[0.16em] transition-colors ${
                dark
                  ? "bg-accent text-accent-foreground hover:bg-accent/90"
                  : "bg-primary text-primary-foreground hover:bg-primary/90"
              }`}
            >
              {cta.label} <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}