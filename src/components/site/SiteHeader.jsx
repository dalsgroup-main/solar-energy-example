import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Mail, Menu, Phone, X } from "lucide-react";
import Logo from "@/components/site/Logo";
import { DESKTOP_LINKS, NAV_LINKS } from "@/lib/nav";
import { useSiteSettings } from "@/lib/use-site-settings";
import { mailLink, telLink, whatsappLink } from "@/lib/site-defaults";

export default function SiteHeader() {
  const s = useSiteSettings();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <div className="hidden bg-primary text-primary-foreground/80 md:block">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-2 text-[12px] lg:px-10">
          <p className="tracking-wide">
            {s.city}, {s.country} · {s.hours}
          </p>
          <div className="flex items-center gap-6">
            <a href={telLink(s.phone_primary)} className="flex items-center gap-2 transition-colors hover:text-accent">
              <Phone className="h-3.5 w-3.5" /> {s.phone_primary}
            </a>
            <a href={mailLink(s.email_primary)} className="flex items-center gap-2 transition-colors hover:text-accent">
              <Mail className="h-3.5 w-3.5" /> {s.email_primary}
            </a>
            <Link to="/portal" className="label-caps text-accent hover:underline">
              Client portal
            </Link>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-border frost">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-5 py-3.5 lg:px-10">
          <Logo />

          <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
            {DESKTOP_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                activeOptions={{ exact: link.to === "/" }}
                activeProps={{ "data-active": "true" }}
                className={`text-[13.5px] font-medium text-foreground/75 transition-colors hover:text-foreground data-[active=true]:text-foreground data-[active=true]:underline data-[active=true]:decoration-accent data-[active=true]:decoration-2 data-[active=true]:underline-offset-8 ${
                  link.wide ? "hidden xl:inline-block" : ""
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              to="/request-quote"
              className="hidden items-center gap-2 rounded-sm bg-primary px-5 py-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-primary-foreground transition-colors hover:bg-primary/90 sm:flex"
            >
              Request a quote <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="flex h-12 w-12 items-center justify-center rounded-sm border border-border text-foreground transition-colors hover:border-foreground/40 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              aria-label="Close menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-50 bg-foreground/45 backdrop-blur-[2px] lg:hidden"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              className="fixed inset-y-0 right-0 z-50 flex w-[82%] max-w-[380px] flex-col border-l border-primary-foreground/10 bg-primary text-primary-foreground shadow-2xl lg:hidden"
              aria-label="Mobile navigation"
            >
              <div className="flex items-center justify-between border-b border-primary-foreground/10 px-5 py-4">
                <Logo tone="light" compact />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="flex h-11 w-11 items-center justify-center rounded-sm border border-primary-foreground/20 transition-colors hover:border-accent hover:text-accent"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto px-5 py-6">
                {NAV_LINKS.map((link, i) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setOpen(false)}
                    className="flex min-h-[52px] items-center justify-between border-b border-primary-foreground/10 font-heading text-[17px] font-medium tracking-tight text-primary-foreground/90 transition-colors hover:text-accent"
                  >
                    <span>{link.label}</span>
                    <span className="text-[10px] tracking-[0.2em] text-primary-foreground/35">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </Link>
                ))}
              </nav>

              <div className="space-y-3 border-t border-primary-foreground/10 px-5 py-5">
                <Link
                  to="/request-quote"
                  onClick={() => setOpen(false)}
                  className="flex min-h-[52px] items-center justify-center gap-2 rounded-sm bg-accent px-5 text-[12px] font-bold uppercase tracking-[0.16em] text-accent-foreground"
                >
                  Request a solar assessment <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={whatsappLink(s.whatsapp_number)}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-[48px] items-center justify-center rounded-sm border border-primary-foreground/25 px-5 text-[12px] font-semibold uppercase tracking-[0.16em]"
                >
                  WhatsApp us
                </a>
                <p className="pt-1 text-[12px] text-primary-foreground/55">
                  {s.phone_primary} · {s.email_primary}
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}