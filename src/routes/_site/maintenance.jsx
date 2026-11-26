import { createFileRoute } from "@tanstack/react-router";
import { BatteryCharging, Gauge, ShieldCheck, Wrench } from "lucide-react";
import PageHeader from "@/components/site/PageHeader";
import SectionLabel from "@/components/site/SectionLabel";
import SupportRequestForm from "@/components/site/SupportRequestForm";
import ContactSection from "@/components/site/home/ContactSection";
import { useSiteSettings } from "@/lib/use-site-settings";

export const Route = createFileRoute("/_site/maintenance")({
  head: () => ({
    meta: [
      { title: "Maintenance & Support | Solar & Renewable Energy Company Example" },
      {
        name: "description",
        content:
          "Solar system servicing, battery and inverter checks, panel cleaning, fault diagnosis and repairs across Zimbabwe.",
      },
    ],
  }),
  component: MaintenancePage,
});

const SERVICES = [
  { icon: Wrench, title: "Routine servicing", body: "Scheduled inspection of panels, mounting, wiring, protection devices and terminations." },
  { icon: BatteryCharging, title: "Battery inspections", body: "Capacity checks, terminal and balancing checks, and honest advice on replacement timing." },
  { icon: Gauge, title: "Inverter troubleshooting", body: "Fault code diagnosis, configuration review and firmware or setting corrections." },
  { icon: ShieldCheck, title: "System upgrades", body: "Adding panels, storage or backup circuits to an existing installation." },
];

function MaintenancePage() {
  const s = useSiteSettings();
  return (
    <>
      <PageHeader
        label="[ Maintenance & support ]"
        title="Keep the system performing, year after year"
        intro={s.maintenance_intro}
      />

      <section className="border-b border-border">
        <div className="mx-auto max-w-[1400px] px-5 py-14 lg:px-10 lg:py-20">
          <div className="grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2">
            {SERVICES.map((service) => (
              <div key={service.title} className="bg-card p-6 lg:p-8">
                <service.icon className="h-5 w-5 text-accent" />
                <h2 className="mt-4 font-heading text-[17px] font-semibold">{service.title}</h2>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">{service.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-secondary/40">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-14 lg:grid-cols-12 lg:px-10 lg:py-20">
          <div className="lg:col-span-5">
            <SectionLabel>[ Log a request ]</SectionLabel>
            <h2 className="mt-4 font-heading text-[clamp(1.6rem,2.8vw,2.3rem)] font-semibold leading-[1.12]">
              Tell us what the system is doing
            </h2>
            <p className="mt-4 text-[14.5px] leading-relaxed text-muted-foreground">
              Describe the fault or the service you need. Every request is saved with a reference so it can be tracked through to
              completion.
            </p>
            <ul className="mt-6 space-y-2.5 text-[13.5px] text-foreground/80">
              {["Faults, performance concerns and warranty enquiries", "Scheduled servicing and panel cleaning", "Repairs and system upgrades"].map((i) => (
                <li key={i} className="flex gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent" aria-hidden="true" />
                  {i}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <SupportRequestForm />
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}