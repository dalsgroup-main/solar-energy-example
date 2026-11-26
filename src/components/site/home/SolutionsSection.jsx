import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import SectionLabel from "@/components/site/SectionLabel";

export default function SolutionsSection({ solutions = [] }) {
  return (
    <section className="border-b border-border bg-secondary/40">
      <div className="mx-auto max-w-[1400px] px-5 py-16 lg:px-10 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionLabel>[ Solar solutions ]</SectionLabel>
            <h2 className="mt-5 max-w-xl font-heading text-[clamp(1.7rem,3vw,2.6rem)] font-semibold leading-[1.1]">
              Systems for homes, businesses and farms
            </h2>
          </div>
          <Link
            to="/solutions"
            className="inline-flex items-center gap-2 border-b border-foreground/30 pb-1 text-[12px] font-bold uppercase tracking-[0.14em] transition-colors hover:border-accent hover:text-accent"
          >
            All solutions <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {solutions.map((solution) => (
            <Link
              key={solution.id}
              to="/solutions/$slug"
              params={{ slug: solution.slug }}
              className="group flex flex-col overflow-hidden rounded-sm border border-border bg-card transition-colors hover:border-foreground/30"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                <Image
                  src={solution.image_url}
                  alt={solution.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  fittingType="fill"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <span className="label-caps text-[9px] text-muted-foreground">{solution.category}</span>
                <h3 className="mt-2 font-heading text-[16px] font-semibold leading-snug">{solution.name}</h3>
                <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-muted-foreground">{solution.summary}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-foreground group-hover:text-accent">
                  View solution <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}