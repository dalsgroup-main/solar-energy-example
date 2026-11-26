import { Outlet, createFileRoute } from "@tanstack/react-router";
import SiteLayout from "@/components/site/SiteLayout";
import { getSiteSettings } from "@/lib/server-fns";

export const Route = createFileRoute("/_site")({
  loader: () => getSiteSettings(),
  component: SiteShell,
});

function SiteShell() {
  const settings = Route.useLoaderData();
  return (
    <SiteLayout settings={settings}>
      <Outlet />
    </SiteLayout>
  );
}