import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import SectionLabel from "@/components/site/SectionLabel";

export default function ProductCard({ product }) {
  const price =
    product.price === null || product.price === undefined || product.price === ""
      ? "Price on request"
      : `${product.currency_symbol || "$"}${Number(product.price).toLocaleString("en-US")}`;

  return (
    <article className="group flex flex-col overflow-hidden rounded-sm border border-border bg-card transition-colors hover:border-foreground/30">
      <Link to="/products/$productId" params={{ productId: product.id }} className="relative block aspect-square overflow-hidden bg-secondary">
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            fittingType="fit"
          />
        ) : (
          <div className="grid h-full w-full place-items-center grid-cells text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            Image to be added
          </div>
        )}
        {product.is_demo && (
          <span className="absolute left-3 top-3 rounded-sm bg-foreground/85 px-2 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-primary-foreground">
            Demo
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <span className="label-caps text-[9px] text-muted-foreground">{product.category}</span>
        <h3 className="mt-1.5 font-heading text-[15px] font-semibold leading-snug">
          <Link to="/products/$productId" params={{ productId: product.id }} className="hover:text-accent">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1 text-[12.5px] text-muted-foreground">
          {product.brand || "Brand on request"}
          {product.model ? ` · ${product.model}` : ""}
        </p>
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="font-heading text-[13px] font-semibold">{price}</span>
          <Link
            to="/request-quote"
            search={{ product: product.id }}
            className="inline-flex items-center gap-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-foreground hover:text-accent"
          >
            Enquire <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function ProductGrid({ products = [], label, heading, action }) {
  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto max-w-[1400px] px-5 py-16 lg:px-10 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionLabel>[ Equipment catalogue ]</SectionLabel>
            <h2 className="mt-5 max-w-xl font-heading text-[clamp(1.7rem,3vw,2.6rem)] font-semibold leading-[1.1]">{heading}</h2>
            <p className="mt-3 max-w-lg text-[14px] text-muted-foreground">{label}</p>
          </div>
          {action}
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}