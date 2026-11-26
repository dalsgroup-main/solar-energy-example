import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Logo from "@/components/site/Logo";
import { FOOTER_SERVICES } from "@/lib/nav";
import { useSiteSettings } from "@/lib/use-site-settings";
import { mailLink, telLink, whatsappLink } from "@/lib/site-defaults";

const SOCIALS = [
  { key: "facebook_url", label: "Facebook" },
  { key: "instagram_url", label: "Instagram" },
  { key: "linkedin_url", label: "LinkedIn" },
  { key: "x_url", label: "X" },
];

export default function SiteFooter() {
  const s = useSiteSettings();
  const socials = SOCIALS.filter((item) => s[item.key]);

  return (
    <footer className="border-t border-primary-foreground/10 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-[1400px] px-5 py-14 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo tone="light" />
            <p className="mt-6 max-w-xs text-[14px] leading-relaxed text-primary-foreground/65">
              {s.tagline}. Solar assessment, system design, supply, installation and after-sales support.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <a
                href={whatsappLink(s.whatsapp_number)}
                target="_blank"
                rel="noreferrer"
                className="rounded-sm bg-accent px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-accent-foreground"
              >
                WhatsApp
              </a>
              <Link
                to="/request-quote"
                className="rounded-sm border border-primary-foreground/25 px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] transition-colors hover:border-accent hover:text-accent"
              >
                Request a quote
              </Link>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="label-caps text-accent">Company</h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-primary-foreground/70">
              {[
                { label: "About us", to: "/about" },
                { label: "Solar solutions", to: "/solutions" },
                { label: "Products", to: "/products" },
                { label: "Projects", to: "/projects" },
                { label: "Contact", to: "/contact" },
              ].map((l) => (
                <li key={l.to + l.label}>
                  <Link to={l.to} className="transition-colors hover:text-accent">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="label-caps text-accent">Services</h3>
            <ul className="mt-4 space-y-2.5 text-[14px] text-primary-foreground/70">
              {FOOTER_SERVICES.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="transition-colors hover:text-accent">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="label-caps text-accent">Contact</h3>
            <ul className="mt-4 space-y-3 text-[14px] text-primary-foreground/70">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>
                  {s.address_line}
                  <br />
                  {s.city}, {s.country}
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <a href={telLink(s.phone_primary)} className="hover:text-accent">
                  {s.phone_primary}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <a href={mailLink(s.email_primary)} className="hover:text-accent">
                  {s.email_primary}
                </a>
              </li>
            </ul>
            {socials.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-3">
                {socials.map((item) => (
                  <a
                    key={item.key}
                    href={s[item.key]}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 text-[12px] text-primary-foreground/70 hover:text-accent"
                  >
                    {item.label} <ArrowUpRight className="h-3 w-3" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-primary-foreground/10 pt-6 text-[12px] text-primary-foreground/45 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {s.company_name}. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-5">
            <Link to="/maintenance" className="hover:text-accent">
              Maintenance &amp; support
            </Link>
            <Link to="/portal" className="hover:text-accent">
              Client portal
            </Link>
            <Link to="/admin" className="hover:text-accent">
              Staff sign in
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}