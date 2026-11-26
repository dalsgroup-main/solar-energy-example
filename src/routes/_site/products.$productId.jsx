import { useState } from "react";
import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowRight, MessageCircle, ShieldCheck } from "lucide-react";
import { Image } from "@/components/ui/image";
import SectionLabel from "@/components/site/SectionLabel";
import ProductCard from "@/components/site/ProductCard";
import { getProductById } from "@/lib/server-fns";
import { useSiteSettings } from "@/lib/use-site-settings";
import { whatsappLink } from "@/lib/site-defaults";

export const Route = createFileRoute("/_site/products/$productId")({
  loader: async ({ params }) => {
    const result = await getProductById({ data: { id: params.productId } });
    if (!result) throw notFound();
    return result;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.product?.name || "Product"} | Solar & Renewable Energy Company Example` },
      { name: "description", content: loaderData?.product?.description?.slice(0, 155) || "Solar equipment from our catalogue." },
    ],
  }),
  component: ProductDetail,
});

function parseSpecs(text) {
  return (text || "")
    .split("\n")
    .map((line) => line.split(":"))
    .filter((parts) => parts.length >= 2)
    .map(([label, ...rest]) => ({ label: label.trim(), value: rest.join(":").trim() }));
}

function ProductDetail() {
  const { product, related } = Route.useLoaderData();
  const s = useSiteSettings();
  const [qty, setQty] = useState(1);
  const specs = parseSpecs(product.specs_text);
  const price =
    product.price === null || product.price === undefined
      ? "Price on request"
      : `${product.currency || s.currency_symbol}${Number(product.price).toLocaleString("en-US")}`;

  return (
    <>
      <section className="border-b border-border">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-10 lg:grid-cols-12 lg:px-10 lg:py-16">
          <div className="lg:col-span-6">
            <div className="relative aspect-square overflow-hidden rounded-sm border border-border bg-secondary">
              {product.image_url ? (
                <Image src={product.image_url} alt={product.name} className="h-full w-full object-contain p-6" fittingType="fit" />
              ) : (
                <div className="grid h-full place-items-center grid-cells text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  Image to be added
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-6">
            <Link to="/products" className="label-caps text-[9.5px] text-muted-foreground hover:text-accent">
              ← Back to catalogue
            </Link>
            <div className="mt-4 flex items-center gap-2">
              <SectionLabel>[ {product.category} ]</SectionLabel>
              {product.is_demo && (
                <span className="rounded-sm bg-foreground/85 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.14em] text-primary-foreground">
                  Demo record
                </span>
              )}
            </div>
            <h1 className="mt-3 font-heading text-[clamp(1.8rem,3.4vw,2.6rem)] font-semibold leading-[1.06]">{product.name}</h1>
            <p className="mt-2 text-[14px] text-muted-foreground">
              {product.brand || "Brand confirmed on quotation"}
              {product.model ? ` · ${product.model}` : ""}
            </p>

            <div className="mt-6 flex flex-wrap items-baseline gap-4 border-y border-border py-4">
              <span className="font-heading text-[22px] font-semibold">{price}</span>
              <span className="rounded-sm border border-border px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                {product.availability || "Enquire"}
              </span>
            </div>

            <p className="mt-5 whitespace-pre-line text-[14.5px] leading-relaxed text-foreground/85">{product.description}</p>

            <div className="mt-6 flex items-center gap-3">
              <label htmlFor="qty" className="label-caps text-[9.5px] text-muted-foreground">
                Quantity
              </label>
              <input
                id="qty"
                type="number"
                min={1}
                max={999}
                value={qty}
                onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
                className="h-11 w-20 rounded-sm border border-input bg-card px-3 text-[14px] outline-none focus:ring-2 focus:ring-ring"
              />
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/request-quote"
                search={{ product: product.id, qty }}
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-sm bg-primary px-6 text-[11.5px] font-bold uppercase tracking-[0.16em] text-primary-foreground"
              >
                Add to quote request <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={whatsappLink(
                  s.whatsapp_number,
                  `Hello, I would like to enquire about ${product.name}${product.model ? ` (${product.model})` : ""} — quantity ${qty}.`,
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-sm border border-foreground/25 px-6 text-[11.5px] font-bold uppercase tracking-[0.16em] hover:border-foreground"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </div>

            <div className="mt-6 space-y-2 text-[12.5px] text-muted-foreground">
              {product.warranty && (
                <p className="flex items-start gap-2">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" /> Warranty: {product.warranty}
                </p>
              )}
              {product.compatibility && <p>Compatibility: {product.compatibility}</p>}
              <p>Your selected product, model and quantity are carried into the quote request automatically.</p>
            </div>
          </div>
        </div>
      </section>

      {(specs.length > 0 || product.rated_capacity) && (
        <section className="border-b border-border bg-secondary/40">
          <div className="mx-auto max-w-[1400px] px-5 py-12 lg:px-10 lg:py-16">
            <SectionLabel>[ Technical specification ]</SectionLabel>
            <div className="mt-6 max-w-3xl overflow-hidden rounded-sm border border-border bg-card">
              <table className="w-full text-left text-[14px]">
                <tbody className="divide-y divide-border">
                  {product.rated_capacity && (
                    <tr>
                      <th scope="row" className="w-1/2 px-4 py-3 font-medium text-muted-foreground">
                        Rated capacity
                      </th>
                      <td className="px-4 py-3">{product.rated_capacity}</td>
                    </tr>
                  )}
                  {specs.map((spec) => (
                    <tr key={spec.label}>
                      <th scope="row" className="w-1/2 px-4 py-3 font-medium text-muted-foreground">
                        {spec.label}
                      </th>
                      <td className="px-4 py-3">{spec.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 max-w-3xl text-[12px] leading-relaxed text-muted-foreground">
              Specifications are shown as supplied by the manufacturer and confirmed on the quotation. Compatibility with an
              existing system is verified by a technician before supply.
            </p>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="border-b border-border">
          <div className="mx-auto max-w-[1400px] px-5 py-12 lg:px-10 lg:py-16">
            <h2 className="font-heading text-[19px] font-semibold">More in {product.category}</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}