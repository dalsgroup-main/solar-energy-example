import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Clock, PhoneCall, ShieldCheck } from "lucide-react";
import PageHeader from "@/components/site/PageHeader";
import SectionLabel from "@/components/site/SectionLabel";
import QuoteRequestForm from "@/components/site/QuoteRequestForm";
import { getProductById } from "@/lib/server-fns";
import { useSiteSettings } from "@/lib/use-site-settings";

export const Route = createFileRoute("/_site/request-quote")({
  validateSearch: (search) => ({
    product: typeof search.product === "string" && search.product ? search.product : undefined,
    qty: search.qty ? Number(search.qty) || undefined : undefined,
    solution: typeof search.solution === "string" && search.solution ? search.solution : undefined,
    calc: typeof search.calc === "string" ? search.calc : undefined,
  }),
  loaderDeps: ({ search }) => ({ product: search.product }),
  loader: async ({ deps }) => {
    if (!deps.product) return { product: null };
    const result = await getProductById({ data: { id: deps.product } });
    return { product: result?.product || null };
  },
  head: () => ({
    meta: [
      { title: "Request a Quote | Solar & Renewable Energy Company Example" },
      {
        name: "description",
        content: "Request a solar assessment and quotation for residential, commercial or agricultural solar in Zimbabwe.",
      },
    ],
  }),
  component: QuotePage,
});

function QuotePage() {
  const { product } = Route.useLoaderData();
  const search = Route.useSearch();
  const s = useSiteSettings();
  const [calculator, setCalculator] = useState(null);

  useEffect(() => {
    if (search.calc !== "1") return;
    try {
      const raw = sessionStorage.getItem("solarCalculatorResult");
      if (raw) setCalculator(JSON.parse(raw));
    } catch {
      setCalculator(null);
    }
  }, [search.calc]);

  const initialItems = product
    ? [
        {
          product_id: product.id,
          name: product.name,
          brand: product.brand || "",
          model: product.model || "",
          quantity: search.qty || 1,
          configuration: "",
        },
      ]
    : [];

  return (
    <>
      <PageHeader
        label="[ Request a quote ]"
        title="Request a solar assessment"
        intro={s.quote_intro}
      />

      <section className="border-b border-border">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-12 lg:grid-cols-12 lg:px-10 lg:py-16">
          <div className="lg:col-span-8">
            <QuoteRequestForm
              key={`${product?.id || "none"}-${search.qty || 1}-${calculator ? "calc" : "plain"}`}
              initialItems={initialItems}
              initialSolution={search.solution || ""}
              calculator={calculator}
            />
          </div>
          <aside className="lg:col-span-4">
            <div className="space-y-4 lg:sticky lg:top-24">
              <div className="rounded-sm border border-border bg-card p-5">
                <SectionLabel>[ What happens next ]</SectionLabel>
                <ol className="mt-4 space-y-3 text-[13px] leading-relaxed text-foreground/80">
                  {[
                    "Your enquiry is saved and given a reference.",
                    "A technician reviews the loads and property details.",
                    "We contact you to arrange an assessment where needed.",
                    "You receive a written specification and quotation.",
                  ].map((step, i) => (
                    <li key={step} className="flex gap-3">
                      <span className="font-heading text-[11px] font-semibold text-accent">{String(i + 1).padStart(2, "0")}</span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
              <div className="rounded-sm border border-border bg-secondary/60 p-5 text-[12.5px] leading-relaxed text-muted-foreground">
                <p className="flex items-start gap-2">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" /> No pricing is confirmed until a technician has
                  reviewed the property.
                </p>
                <p className="mt-3 flex items-start gap-2">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" /> {s.hours}
                </p>
                <p className="mt-3 flex items-start gap-2">
                  <PhoneCall className="mt-0.5 h-4 w-4 shrink-0 text-accent" /> {s.phone_primary}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}