import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import { Search, SlidersHorizontal } from "lucide-react";
import PageHeader from "@/components/site/PageHeader";
import ProductCard from "@/components/site/ProductCard";
import { listPublicProducts } from "@/lib/server-fns";
import { SAMPLE_PRODUCTS } from "@/lib/sample-data";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_site/products/")({
  validateSearch: (search) => ({
    q: typeof search.q === "string" && search.q ? search.q : undefined,
    category: typeof search.category === "string" && search.category ? search.category : undefined,
    sort: typeof search.sort === "string" && search.sort ? search.sort : undefined,
  }),
  loaderDeps: ({ search }) => ({ q: search.q, category: search.category, sort: search.sort }),
  loader: ({ deps }) => listPublicProducts({ data: deps }),
  head: () => ({
    meta: [
      { title: "Solar Products | Solar & Renewable Energy Company Example" },
      {
        name: "description",
        content:
          "Solar panels, hybrid and off-grid inverters, lithium and gel batteries, mounting structures, cables, charge controllers, pumps and complete solar kits.",
      },
    ],
  }),
  component: ProductsPage,
});

const SORTS = [
  { value: "newest", label: "Newest first" },
  { value: "name", label: "Name A–Z" },
  { value: "price-low", label: "Price: low to high" },
  { value: "price-high", label: "Price: high to low" },
];

function ProductsPage() {
  const data = Route.useLoaderData();
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/products" });

  const products = data?.products?.length ? data.products : SAMPLE_PRODUCTS;
  const categories = data?.categories?.length
    ? data.categories.map((c) => c.name)
    : [...new Set(SAMPLE_PRODUCTS.map((p) => p.category))];

  const update = (patch) => navigate({ search: (prev) => ({ ...prev, ...patch }) });

  return (
    <>
      <PageHeader
        label="[ Equipment catalogue ]"
        title="Solar equipment, specified properly"
        intro="Browse the equipment we supply. Every enquiry keeps the exact product, model and quantity you selected."
      />

      <section className="border-b border-border">
        <div className="mx-auto max-w-[1400px] px-5 py-10 lg:px-10 lg:py-14">
          <div className="flex flex-col gap-4 border-b border-border pb-6 lg:flex-row lg:items-center lg:justify-between">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const value = new FormData(e.currentTarget).get("q");
                update({ q: value ? String(value) : undefined });
              }}
              className="relative w-full lg:max-w-sm"
            >
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                name="q"
                defaultValue={search.q || ""}
                placeholder="Search equipment"
                aria-label="Search equipment"
                className="h-12 w-full rounded-sm border border-input bg-card pl-9 pr-3 text-[14px] outline-none focus:ring-2 focus:ring-ring"
              />
            </form>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 text-[12px] text-muted-foreground">
                <SlidersHorizontal className="h-4 w-4" /> Sort
              </div>
              <select
                value={search.sort || "newest"}
                onChange={(e) => update({ sort: e.target.value })}
                aria-label="Sort products"
                className="h-12 rounded-sm border border-input bg-card px-3 text-[13.5px] outline-none focus:ring-2 focus:ring-ring"
              >
                {SORTS.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => update({ category: undefined })}
              className={`rounded-sm border px-3.5 py-2 text-[11.5px] font-semibold uppercase tracking-[0.1em] transition-colors ${
                !search.category ? "border-foreground bg-primary text-primary-foreground" : "border-border bg-card hover:border-foreground/40"
              }`}
            >
              All
            </button>
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => update({ category: c })}
                className={`rounded-sm border px-3.5 py-2 text-[11.5px] font-semibold uppercase tracking-[0.1em] transition-colors ${
                  search.category === c ? "border-foreground bg-primary text-primary-foreground" : "border-border bg-card hover:border-foreground/40"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="mt-8">
            {products.length === 0 ? (
              <div className="rounded-sm border border-dashed border-border bg-card px-6 py-16 text-center">
                <p className="font-heading text-[17px] font-semibold">No equipment matches that search.</p>
                <p className="mt-2 text-[13.5px] text-muted-foreground">Try a different term, or clear the filters.</p>
                <Button variant="outline" className="mt-5 rounded-sm" onClick={() => navigate({ search: {} })}>
                  Clear filters
                </Button>
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>

          <p className="mt-10 text-[12px] leading-relaxed text-muted-foreground">
            Prices and availability are shown only where confirmed.{" "}
            <Link to="/request-quote" className="underline decoration-accent decoration-2 underline-offset-4">
              Request a quote
            </Link>{" "}
            for current pricing and lead times.
          </p>
        </div>
      </section>
    </>
  );
}