import SectionLabel from "@/components/site/SectionLabel";

const REASONS = [
  { title: "Support that answers", body: "A real number and a real person when something needs attention — not a call centre queue." },
  { title: "Documented systems", body: "You receive the equipment list, ratings and commissioning details for your own records." },
  { title: "Zimbabwe-based service", body: "Local technicians, local spares and site visits that actually happen." },
  { title: "Honest sizing", body: "We tell you what your loads need, including when a smaller system is the right answer." },
];

export default function WhySection() {
  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto max-w-[1400px] px-5 py-16 lg:px-10 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionLabel>[ Why work with us ]</SectionLabel>
            <h2 className="mt-5 font-heading text-[clamp(1.7rem,3vw,2.5rem)] font-semibold leading-[1.1]">
              Dependable long-term support, from the first visit onward.
            </h2>
          </div>
          <div className="grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:col-span-8">
            {REASONS.map((r, i) => (
              <div key={r.title} className="bg-card p-6 lg:p-8">
                <span className="font-heading text-[11px] font-semibold tracking-[0.2em] text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-heading text-[17px] font-semibold">{r.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{r.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}