import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Image } from "@/components/ui/image";
import SectionLabel from "@/components/site/SectionLabel";
import ProductCard from "@/components/site/ProductCard";
import { getSolutionBySlug } from "@/lib/server-fns";
import { useSiteSettings } from "@/lib/use-site-settings";
import { whatsappLink } from "@/lib/site-defaults";

export const Route = createFileRoute("/_site/solutions/$slug")({
  loader: async ({ params }) => {
    const result = await getSolutionBySlug({ data: { slug: params.slug } });
    if (!result) throw notFound();
    return result;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.solution?.name || "Solar solution"} | Solar & Renewable Energy Company Example` },
      { name: "description", content: loaderData?.solution?.summary || "Solar and renewable energy solutions in Zimbabwe." },
    ],
  }),
  component: SolutionDetail,
});

function SolutionDetail() {
  const { solution, relatedProducts } = Route.useLoaderData();
  const s = useSiteSettings();
  const configurations = (solution.configurations || "").split("\n").filter(Boolean);

  return (
    <>
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-[1400px] items-stretch lg:grid-cols-12">
          <div className="px-5 py-12 lg:col-span-6 lg:px-10 lg:py-16">
            <Link to="/solutions" className="label-caps text-[9.5px] text-muted-foreground hover:text-accent">
              ← All solutions
            </Link>
            <SectionLabel className="mt-5">[ {solution.category} ]</SectionLabel>
            <h1 className="mt-4 font-heading text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-[1.05]">{solution.name}</h1>
            <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-muted-foreground">{solution.summary}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/request-quote"
                search={{ solution: solution.name }}
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-sm bg-primary px-6 text-[11.5px] font-bold uppercase tracking-[0.16em] text-primary-foreground"
              >
                Enquire about this solution <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={whatsappLink(s.whatsapp_number, `Hello, I would like to enquire about ${solution.name}.`)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-sm border border-foreground/25 px-6 text-[11.5px] font-bold uppercase tracking-[0.16em] hover:border-foreground"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </div>
          <div className="relative min-h-[280px] border-t border-border lg:col-span-6 lg:border-l lg:border-t-0">
            <Image src={solution.image_url} alt={solution.name} className="h-full w-full object-cover lg:absolute lg:inset-0" fittingType="fill" />
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-background">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-14 lg:grid-cols-12 lg:px-10 lg:py-20">
          <div className="lg:col-span-7">
            <SectionLabel>[ Overview ]</SectionLabel>
            <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-foreground/85">
              {(solution.description || "").split("\n").filter(Boolean).map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
            {solution.technical_info && (
              <>
                <h2 className="mt-9 font-heading text-[17px] font-semibold">Technical information</h2>
                <p className="mt-2 whitespace-pre-line text-[14px] leading-relaxed text-muted-foreground">{solution.technical_info}</p>
              </>
            )}
          </div>
          <aside className="lg:col-span-5">
            <div className="rounded-sm border border-border bg-card p-6">
              <h2 className="label-caps text-[9.5px] text-muted-foreground">Intended application</h2>
              <p className="mt-2 text-[14px] leading-relaxed">{solution.application || "Confirmed during assessment."}</p>
              {configurations.length > 0 && (
                <>
                  <h3 className="label-caps mt-6 text-[9.5px] text-muted-foreground">Available configurations</h3>
                  <ul className="mt-2 space-y-2 text-[14px]">
                    {configurations.map((c) => (
                      <li key={c} className="flex gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent" aria-hidden="true" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </>
              )}
              <p className="mt-6 border-t border-border pt-4 text-[12px] leading-relaxed text-muted-foreground">
                Final equipment selection and system sizing are confirmed by a technician after assessing your property. Nothing on
                this page is a certified design.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="border-b border-border bg-secondary/40">
          <div className="mx-auto max-w-[1400px] px-5 py-14 lg:px-10 lg:py-20">
            <SectionLabel>[ Equipment ]</SectionLabel>
            <h2 className="mt-4 font-heading text-[clamp(1.5rem,2.4vw,2rem)] font-semibold">Related products</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}