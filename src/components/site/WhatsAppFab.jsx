import { MessageCircle } from "lucide-react";
import { useSiteSettings } from "@/lib/use-site-settings";
import { whatsappLink } from "@/lib/site-defaults";

export default function WhatsAppFab() {
  const s = useSiteSettings();
  return (
    <a
      href={whatsappLink(s.whatsapp_number, "Hello, I would like to request a solar assessment for my property.")}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-30 flex items-center gap-2 rounded-full bg-primary px-4 py-3 text-primary-foreground shadow-lg ring-1 ring-primary-foreground/15 transition-transform hover:-translate-y-0.5"
    >
      <MessageCircle className="h-5 w-5 text-accent" />
      <span className="hidden text-[12px] font-semibold uppercase tracking-[0.14em] sm:inline">WhatsApp</span>
    </a>
  );
}