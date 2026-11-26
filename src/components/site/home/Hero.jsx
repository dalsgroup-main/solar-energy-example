import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import SectionLabel from "@/components/site/SectionLabel";
import { useSiteSettings } from "@/lib/use-site-settings";

export default function Hero() {
  const s = useSiteSettings();
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="mx-auto grid max-w-[1400px] items-stretch lg:grid-cols-12">
        <div className="relative z-10 px-5 pb-14 pt-14 sm:px-8 lg:col-span-6 lg:px-10 lg:pb-24 lg:pt-24">
          <SectionLabel>[ Renewable energy · Zimbabwe ]</SectionLabel>
          <h1 className="display-xl mt-6 text-[clamp(2.5rem,5.6vw,4.5rem)]">{s.hero_headline}</h1>
          <p className="mt-6 max-w-xl text-[16.5px] leading-relaxed text-muted-foreground">{s.hero_subtext}</p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/request-quote"
              className="group inline-flex min-h-[54px] items-center justify-center gap-2 rounded-sm bg-primary px-7 text-[12px] font-bold uppercase tracking-[0.16em] text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Request a solar assessment
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/solutions"
              className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-sm border border-foreground/25 px-7 text-[12px] font-bold uppercase tracking-[0.16em] text-foreground transition-colors hover:border-foreground hover:bg-secondary"
            >
              Explore solar solutions
            </Link>
          </div>

          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-border pt-6">
            {[
              ["Assessment", "Load study first"],
              ["Design", "Documented specs"],
              ["Support", "Long-term care"],
            ].map(([term, detail]) => (
              <div key={term}>
                <dt className="label-caps text-[9.5px] text-muted-foreground">{term}</dt>
                <dd className="mt-1.5 font-heading text-[13px] font-semibold">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative min-h-[320px] border-t border-border lg:col-span-6 lg:border-l lg:border-t-0">
          <Image
            src={s.hero_image}
            alt="Solar panel array installed on a residential rooftop in Zimbabwe at golden hour"
            className="h-full w-full object-cover lg:absolute lg:inset-0"
            fittingType="fill"
          />
          <div className="absolute inset-x-0 bottom-0 hidden items-end justify-between gap-4 bg-gradient-to-t from-primary/85 to-transparent p-6 text-primary-foreground lg:flex">
            <p className="max-w-[15rem] text-[12px] leading-relaxed text-primary-foreground/80">
              Every system starts with a site assessment and a written equipment specification.
            </p>
            <span className="label-caps text-[9px] text-accent">[ System status: monitored ]</span>
          </div>
        </div>
      </div>
    </section>
  );
}