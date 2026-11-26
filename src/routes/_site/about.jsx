import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import PageHeader from "@/components/site/PageHeader";
import SectionLabel from "@/components/site/SectionLabel";
import ProcessSection from "@/components/site/home/ProcessSection";
import ContactSection from "@/components/site/home/ContactSection";
import { useSiteSettings } from "@/lib/use-site-settings";

export const Route = createFileRoute("/_site/about")({
  head: () => ({
    meta: [
      { title: "About Us | Solar & Renewable Energy Company Example" },
      {
        name: "description",
        content:
          "An engineering-led solar and renewable energy company serving homes, businesses and farms across Zimbabwe.",
      },
    ],
  }),
  component: AboutPage,
});

const VALUES = [
  { title: "Assess before we sell", body: "Load calculations and site conditions come first. The recommendation follows the numbers, not the stock list." },
  { title: "Document everything", body: "Specifications, ratings, wiring and commissioning details are recorded and handed over." },
  { title: "Stay reachable", body: "Long-term support is the reason customers stay with us. Servicing and repairs are part of the service, not an afterthought." },
  { title: "Be straight about limits", body: "Where a configuration needs a professional assessment, we say so instead of guessing." },
];

function AboutPage() {
  const s = useSiteSettings();
  return (
    <>
      <PageHeader
        label="[ About the company ]"
        title={s.about_heading}
        intro="We work with property owners, businesses and farmers across Zimbabwe on solar systems that are properly sized, properly installed and properly supported."
      />

      <section className="border-b border-border">
        <div className="mx-auto grid max-w-[1400px] items-center gap-10 px-5 py-14 lg:grid-cols-12 lg:px-10 lg:py-20">
          <div className="lg:col-span-6">
            <Image
              src={s.about_image}
              alt="Solar technician working on a battery and inverter installation"
              className="aspect-[4/3] w-full rounded-sm object-cover"
              fittingType="fill"
            />
          </div>
          <div className="lg:col-span-6 lg:pl-6">
            <SectionLabel>[ Who we are ]</SectionLabel>
            <h2 className="mt-4 font-heading text-[clamp(1.6rem,2.6vw,2.2rem)] font-semibold leading-[1.15]">
              Renewable energy, engineered for Zimbabwean conditions.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{s.about_body}</p>
            <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
              We supply and install solar panels, hybrid and off-grid inverters, lithium and gel battery storage, solar water
              pumps, mounting structures and protection equipment — and we maintain what we install.
            </p>
            <Link
              to="/request-quote"
              className="mt-7 inline-flex min-h-[48px] items-center gap-2 rounded-sm bg-primary px-6 text-[11.5px] font-bold uppercase tracking-[0.16em] text-primary-foreground"
            >
              Request an assessment <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-secondary/40">
        <div className="mx-auto max-w-[1400px] px-5 py-14 lg:px-10 lg:py-20">
          <SectionLabel>[ How we work ]</SectionLabel>
          <h2 className="mt-4 max-w-2xl font-heading text-[clamp(1.6rem,2.6vw,2.2rem)] font-semibold leading-[1.15]">
            Four principles that shape every project
          </h2>
          <div className="mt-9 grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2">
            {VALUES.map((v, i) => (
              <div key={v.title} className="bg-card p-6 lg:p-8">
                <span className="font-heading text-[11px] font-semibold tracking-[0.2em] text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-heading text-[17px] font-semibold">{v.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{v.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 max-w-3xl border-l-2 border-accent pl-4 text-[12.5px] leading-relaxed text-muted-foreground">
            Company registrations, certifications, team profiles and years of experience can be added to this page from the
            admin dashboard once confirmed.
          </p>
        </div>
      </section>

      <ProcessSection />
      <ContactSection />
    </>
  );
}