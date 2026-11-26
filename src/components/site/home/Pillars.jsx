import SectionLabel from "@/components/site/SectionLabel";
import { useSiteSettings } from "@/lib/use-site-settings";

const PILLARS = [
  { n: "01", title: "Assessment before quotation", body: "Load calculations and a site visit tell us what the property actually needs — before any equipment is proposed." },
  { n: "02", title: "Specified, not guessed", body: "Every inverter, battery and array is documented with model, rating and compatibility in your proposal." },
  { n: "03", title: "Support that continues", body: "Servicing, fault diagnosis and repairs after commissioning, for the life of the system." },
];

export default function Pillars() {
  const s = useSiteSettings();
  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto max-w-[1400px] px-5 py-16 lg:px-10 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionLabel>[ The company ]</SectionLabel>
            <h2 className="mt-5 font-heading text-[clamp(1.7rem,3vw,2.6rem)] font-semibold leading-[1.1]">
              {s.intro_heading}
            </h2>
            <p className="mt-5 text-[15.5px] leading-relaxed text-muted-foreground">{s.intro_body}</p>
          </div>
          <div className="lg:col-span-7">
            <div className="divide-y divide-border border-y border-border">
              {PILLARS.map((p) => (
                <div key={p.n} className="grid gap-3 py-6 sm:grid-cols-[auto_1fr] sm:gap-6">
                  <span className="font-heading text-[12px] font-semibold tracking-[0.18em] text-accent">{p.n}</span>
                  <div>
                    <h3 className="font-heading text-[17px] font-semibold">{p.title}</h3>
                    <p className="mt-1.5 max-w-lg text-[14.5px] leading-relaxed text-muted-foreground">{p.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}