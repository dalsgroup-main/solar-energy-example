import { Link } from "@tanstack/react-router";
import { ArrowRight, Wrench } from "lucide-react";
import { Image } from "@/components/ui/image";
import SectionLabel from "@/components/site/SectionLabel";
import { useSiteSettings } from "@/lib/use-site-settings";
import { whatsappLink } from "@/lib/site-defaults";

export default function SupportSection() {
  const s = useSiteSettings();
  return (
    <section className="border-b border-border bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-[1400px] items-stretch lg:grid-cols-12">
        <div className="relative min-h-[300px] lg:col-span-5">
          <Image
            src={s.about_image}
            alt="Solar technician testing a labelled wiring harness with a multimeter"
            className="h-full w-full object-cover"
            fittingType="fill"
          />
        </div>
        <div className="px-5 py-14 sm:px-8 lg:col-span-7 lg:px-14 lg:py-20">
          <SectionLabel tone="light">[ After-sales support ]</SectionLabel>
          <h2 className="mt-5 max-w-xl font-heading text-[clamp(1.7rem,3vw,2.5rem)] font-semibold leading-[1.1]">
            A solar system is a long-term relationship, not a once-off sale.
          </h2>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-primary-foreground/70">
            {s.maintenance_intro}
          </p>

          <div className="mt-9 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {[
              "Scheduled servicing and panel cleaning",
              "Battery and inverter health checks",
              "Fault diagnosis and repairs",
              "System upgrades and expansion",
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 border-t border-primary-foreground/15 pt-3">
                <Wrench className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <p className="text-[13.5px] leading-relaxed text-primary-foreground/80">{item}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/maintenance"
              className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-sm bg-accent px-6 text-[12px] font-bold uppercase tracking-[0.16em] text-accent-foreground"
            >
              Maintenance &amp; support <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={whatsappLink(s.whatsapp_number, "Hello, I would like to ask about servicing my solar system.")}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[50px] items-center justify-center rounded-sm border border-primary-foreground/25 px-6 text-[12px] font-bold uppercase tracking-[0.16em] transition-colors hover:border-accent hover:text-accent"
            >
              WhatsApp support
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}