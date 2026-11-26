import SiteFooter from "@/components/site/SiteFooter";
import SiteHeader from "@/components/site/SiteHeader";
import WhatsAppFab from "@/components/site/WhatsAppFab";
import { SiteSettingsProvider } from "@/lib/use-site-settings";

export default function SiteLayout({ settings, children }) {
  return (
    <SiteSettingsProvider value={settings}>
      <div className="flex min-h-screen flex-col bg-background">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <WhatsAppFab />
      </div>
    </SiteSettingsProvider>
  );
}