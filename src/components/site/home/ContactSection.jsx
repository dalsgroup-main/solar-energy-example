import { Link } from "@tanstack/react-router";
import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import SectionLabel from "@/components/site/SectionLabel";
import { useSiteSettings } from "@/lib/use-site-settings";
import { mailLink, telLink, whatsappLink } from "@/lib/site-defaults";

export default function ContactSection() {
  const s = useSiteSettings();
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-16 lg:grid-cols-12 lg:px-10 lg:py-24">
        <div className="lg:col-span-6">
          <SectionLabel tone="light">[ Start a conversation ]</SectionLabel>
          <h2 className="mt-5 max-w-lg font-heading text-[clamp(1.8rem,3.2vw,2.7rem)] font-semibold leading-[1.08]">
            Tell us what you need your solar system to do.
          </h2>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-primary-foreground/70">
            Send an enquiry with your property details, or send us a WhatsApp message with the product or solution you are
            interested in — we will pick it up from there.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/request-quote"
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-sm bg-accent px-7 text-[12px] font-bold uppercase tracking-[0.16em] text-accent-foreground"
            >
              Request a solar assessment <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex min-h-[52px] items-center justify-center rounded-sm border border-primary-foreground/25 px-7 text-[12px] font-bold uppercase tracking-[0.16em] transition-colors hover:border-accent hover:text-accent"
            >
              Contact details
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6 lg:pl-10">
          <div className="divide-y divide-primary-foreground/15 border-y border-primary-foreground/15">
            {[
              { icon: Phone, label: "Telephone", value: s.phone_primary, href: telLink(s.phone_primary) },
              { icon: MessageCircle, label: "WhatsApp", value: s.whatsapp_number, href: whatsappLink(s.whatsapp_number) },
              { icon: Mail, label: "Email", value: s.email_primary, href: mailLink(s.email_primary) },
              { icon: MapPin, label: "Office", value: `${s.address_line}, ${s.city}` },
            ].map((row) => (
              <div key={row.label} className="flex items-start gap-4 py-4">
                <row.icon className="mt-1 h-4 w-4 shrink-0 text-accent" />
                <div>
                  <p className="label-caps text-[9px] text-primary-foreground/50">{row.label}</p>
                  {row.href ? (
                    <a href={row.href} target={row.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="text-[14.5px] hover:text-accent">
                      {row.value}
                    </a>
                  ) : (
                    <p className="text-[14.5px]">{row.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}