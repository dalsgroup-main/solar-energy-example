import SectionLabel from "@/components/site/SectionLabel";

const STEPS = [
  { n: "01", title: "Assessment", body: "We review your loads, roof or ground space, grid supply and backup expectations — on site where needed." },
  { n: "02", title: "Design & quotation", body: "You receive a written specification and itemised quotation, with assumptions stated plainly." },
  { n: "03", title: "Installation", body: "Mounting, wiring, protection and commissioning, with the system documented for handover." },
  { n: "04", title: "Long-term support", body: "Servicing, monitoring advice, fault diagnosis and repairs whenever the system needs attention." },
];

export default function ProcessSection() {
  return (
    <section className="border-b border-border bg-secondary/40">
      <div className="mx-auto max-w-[1400px] px-5 py-16 lg:px-10 lg:py-24">
        <SectionLabel>[ How it works ]</SectionLabel>
        <h2 className="mt-5 max-w-2xl font-heading text-[clamp(1.7rem,3vw,2.5rem)] font-semibold leading-[1.1]">
          A clear path from enquiry to a working system
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <div key={step.n} className="relative border-t-2 border-foreground/15 pt-5">
              <span className="absolute -top-[2px] left-0 h-[2px] w-10 bg-accent" aria-hidden="true" />
              <span className="font-heading text-[11px] font-semibold tracking-[0.2em] text-muted-foreground">{step.n}</span>
              <h3 className="mt-2 font-heading text-[16px] font-semibold">{step.title}</h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{step.body}</p>
              {i < STEPS.length - 1 && <span className="sr-only">then</span>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}