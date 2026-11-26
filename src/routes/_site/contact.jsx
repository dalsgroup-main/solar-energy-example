import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import PageHeader from "@/components/site/PageHeader";
import SectionLabel from "@/components/site/SectionLabel";
import SupportRequestForm from "@/components/site/SupportRequestForm";
import { useSiteSettings } from "@/lib/use-site-settings";
import { mailLink, telLink, whatsappLink } from "@/lib/site-defaults";

export const Route = createFileRoute("/_site/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Solar & Renewable Energy Company Example" },
      {
        name: "description",
        content: "Contact our team in Zimbabwe by phone, WhatsApp, email or the enquiry form for solar assessments and support.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const s = useSiteSettings();
  const rows = [
    { icon: Phone, label: "Telephone", value: s.phone_primary, href: telLink(s.phone_primary) },
    { icon: MessageCircle, label: "WhatsApp", value: s.whatsapp_number, href: whatsappLink(s.whatsapp_number) },
    { icon: Mail, label: "Email", value: s.email_primary, href: mailLink(s.email_primary) },
    { icon: MapPin, label: "Office", value: `${s.address_line}, ${s.city}, ${s.country}` },
    { icon: Clock, label: "Hours", value: s.hours },
  ];

  return (
    <>
      <PageHeader
        label="[ Contact ]"
        title="Talk to the team"
        intro="Send an enquiry below, or reach us directly on the numbers listed. Every form submission is saved to our system with a reference."
      />

      <section className="border-b border-border">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-5 py-14 lg:grid-cols-12 lg:px-10 lg:py-20">
          <div className="lg:col-span-5">
            <SectionLabel>[ Direct contact ]</SectionLabel>
            <div className="mt-5 divide-y divide-border border-y border-border">
              {rows.map((row) => (
                <div key={row.label} className="flex items-start gap-4 py-4">
                  <row.icon className="mt-1 h-4 w-4 shrink-0 text-accent" />
                  <div>
                    <p className="label-caps text-[9px] text-muted-foreground">{row.label}</p>
                    {row.href ? (
                      <a
                        href={row.href}
                        target={row.href.startsWith("http") ? "_blank" : undefined}
                        rel="noreferrer"
                        className="text-[14.5px] hover:text-accent"
                      >
                        {row.value}
                      </a>
                    ) : (
                      <p className="text-[14.5px]">{row.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <a
              href={whatsappLink(s.whatsapp_number, "Hello, I would like to request a solar assessment for my property.")}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex min-h-[50px] items-center gap-2 rounded-sm bg-primary px-6 text-[11.5px] font-bold uppercase tracking-[0.16em] text-primary-foreground"
            >
              <MessageCircle className="h-4 w-4 text-accent" /> Start a WhatsApp chat
            </a>
            <p className="mt-3 text-[11.5px] leading-relaxed text-muted-foreground">
              WhatsApp opens your own messaging app with a prefilled message — nothing is sent until you press send.
            </p>
          </div>

          <div className="lg:col-span-7">
            <SectionLabel>[ Send an enquiry ]</SectionLabel>
            <div className="mt-5">
              <SupportRequestForm defaultCategory="General enquiry" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}