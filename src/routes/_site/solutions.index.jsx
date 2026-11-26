import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import PageHeader from "@/components/site/PageHeader";
import ContactSection from "@/components/site/home/ContactSection";
import { listPublicSolutions } from "@/lib/server-fns";
import { SAMPLE_SOLUTIONS } from "@/lib/sample-data";

export const Route = createFileRoute("/_site/solutions/")({
  head: () => ({
    meta: [
      { title: "Solar Solutions | Solar & Renewable Energy Company Example" },
      {
        name: "description",
        content:
          "Residential, commercial and agricultural solar solutions in Zimbabwe: hybrid and off-grid systems, battery storage, backup power and solar water pumping.",
      },
    ],
  }),
  loader: () => listPublicSolutions(),
  component: SolutionsPage,
});

const GROUP_ORDER = ["Residential", "Commercial", "Agricultural", "Specialized"];

function SolutionsPage() {
  const data = Route.useLoaderData();
  const solutions = data?.length ? data : SAMPLE_SOLUTIONS;
  const groups = GROUP_ORDER.map((category) => ({
    category,
    items: solutions.filter((s) => s.category === category),
  })).filter((g) => g.items.length > 0);

  return (
    <>
      <PageHeader
        label="[ Solar solutions ]"
        title="Solar solutions for homes, businesses and farms"
        intro="Every solution below is delivered as a designed system — assessed, specified and supported. Where a solution is not offered, it is not listed."
      />

      <div className="border-b border-border">
        <div className="mx-auto max-w-[1400px] px-5 py-14 lg:px-10 lg:py-20">
          {groups.map((group) => (
            <section key={group.category} className="mb-14 last:mb-0">
              <div className="flex items-baseline justify-between gap-4 border-b border-border pb-3">
                <h2 className="font-heading text-[19px] font-semibold">{group.category}</h2>
                <span className="label-caps text-[9px] text-muted-foreground">{group.items.length} solutions</span>
              </div>
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((solution) => (
                  <Link
                    key={solution.id}
                    to="/solutions/$slug"
                    params={{ slug: solution.slug }}
                    className="group flex flex-col overflow-hidden rounded-sm border border-border bg-card transition-colors hover:border-foreground/30"
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-muted">
                      <Image
                        src={solution.image_url}
                        alt={solution.name}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                        fittingType="fill"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="font-heading text-[16.5px] font-semibold leading-snug">{solution.name}</h3>
                      <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-muted-foreground">{solution.summary}</p>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] group-hover:text-accent">
                        View solution <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>

      <ContactSection />
    </>
  );
}