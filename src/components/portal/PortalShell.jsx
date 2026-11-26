import { Link, useRouterState } from "@tanstack/react-router";
import { LogOut } from "lucide-react";
import Logo from "@/components/site/Logo";
import { useAuth } from "@/lib/AuthContext";

const TABS = [
  { label: "My systems", to: "/portal" },
  { label: "Support", to: "/portal/support" },
];

export default function PortalShell({ children }) {
  const { user, logout } = useAuth();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border frost">
        <div className="mx-auto flex max-w-[1100px] flex-wrap items-center justify-between gap-4 px-5 py-3.5">
          <Logo compact />
          <div className="flex items-center gap-4">
            <Link to="/" className="text-[12px] font-semibold uppercase tracking-[0.12em] text-muted-foreground hover:text-foreground">
              Website
            </Link>
            <button
              type="button"
              onClick={() => logout()}
              className="flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-muted-foreground hover:text-foreground"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign out
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1100px] px-5 py-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
          <div>
            <p className="label-caps text-[9.5px] text-accent">Client portal</p>
            <h1 className="mt-1.5 font-heading text-[24px] font-semibold tracking-tight">
              {user?.full_name || "Your account"}
            </h1>
            <p className="text-[12.5px] text-muted-foreground">{user?.email}</p>
          </div>
          <nav className="flex gap-2">
            {TABS.map((tab) => (
              <Link
                key={tab.to}
                to={tab.to}
                activeOptions={{ exact: true }}
                activeProps={{ "data-active": "true" }}
                className="rounded-sm border border-border px-4 py-2.5 text-[11.5px] font-bold uppercase tracking-[0.12em] text-muted-foreground data-[active=true]:border-foreground data-[active=true]:bg-primary data-[active=true]:text-primary-foreground"
              >
                {tab.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="py-6">{children}</div>
      </div>
    </div>
  );
}