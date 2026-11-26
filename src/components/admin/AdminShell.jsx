import { useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { LogOut, Menu, X } from "lucide-react";
import Logo from "@/components/site/Logo";
import { useAuth } from "@/lib/AuthContext";

const NAV = [
  { group: "Operations", items: [
    { label: "Overview", to: "/admin" },
    { label: "Enquiries", to: "/admin/enquiries" },
    { label: "Quotations", to: "/admin/quotations" },
    { label: "Customers", to: "/admin/customers" },
  ] },
  { group: "Delivery", items: [
    { label: "Installations", to: "/admin/installations" },
    { label: "Maintenance", to: "/admin/maintenance" },
    { label: "Support tickets", to: "/admin/support" },
    { label: "Technicians", to: "/admin/technicians" },
  ] },
  { group: "Website", items: [
    { label: "Product catalogue", to: "/admin/products" },
    { label: "Product categories", to: "/admin/categories" },
    { label: "Solar solutions", to: "/admin/solutions" },
    { label: "Projects", to: "/admin/projects" },
    { label: "Website settings", to: "/admin/settings" },
  ] },
];

export default function AdminShell({ children }) {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const nav = (
    <nav className="space-y-6 px-4 py-6">
      {NAV.map((group) => (
        <div key={group.group}>
          <p className="label-caps px-2 text-[9px] text-primary-foreground/40">{group.group}</p>
          <ul className="mt-2 space-y-0.5">
            {group.items.map((item) => {
              const active = pathname === item.to;
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className={`flex min-h-[42px] items-center rounded-sm px-2.5 text-[13.5px] transition-colors ${
                      active ? "bg-accent text-accent-foreground font-semibold" : "text-primary-foreground/75 hover:bg-primary-foreground/10 hover:text-primary-foreground"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );

  return (
    <div className="min-h-screen bg-secondary/40 lg:flex">
      <aside className="hidden w-[268px] shrink-0 border-r border-primary-foreground/10 bg-primary lg:block">
        <div className="sticky top-0 flex h-screen flex-col overflow-y-auto">
          <div className="border-b border-primary-foreground/10 px-4 py-4">
            <Logo tone="light" compact />
            <p className="label-caps mt-3 text-[9px] text-accent">Staff dashboard</p>
          </div>
          <div className="flex-1">{nav}</div>
          <div className="border-t border-primary-foreground/10 px-4 py-4">
            <p className="truncate text-[12px] text-primary-foreground/60">{user?.email}</p>
            <div className="mt-2 flex flex-col gap-1">
              <Link to="/" className="text-[12px] text-primary-foreground/75 hover:text-accent">
                View website
              </Link>
              <button type="button" onClick={() => logout()} className="flex items-center gap-1.5 text-left text-[12px] text-primary-foreground/75 hover:text-accent">
                <LogOut className="h-3.5 w-3.5" /> Sign out
              </button>
            </div>
          </div>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-border bg-background/90 px-4 py-3 backdrop-blur lg:hidden">
          <Logo compact />
          <button type="button" onClick={() => setOpen(true)} aria-label="Open dashboard menu" className="flex h-11 w-11 items-center justify-center rounded-sm border border-border">
            <Menu className="h-5 w-5" />
          </button>
        </header>

        {open && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <button type="button" aria-label="Close menu" onClick={() => setOpen(false)} className="absolute inset-0 bg-foreground/50" />
            <aside className="absolute inset-y-0 right-0 w-[82%] max-w-[340px] overflow-y-auto bg-primary text-primary-foreground">
              <div className="flex items-center justify-between border-b border-primary-foreground/10 px-4 py-4">
                <p className="label-caps text-accent">Menu</p>
                <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="flex h-11 w-11 items-center justify-center rounded-sm border border-primary-foreground/25">
                  <X className="h-5 w-5" />
                </button>
              </div>
              {nav}
            </aside>
          </div>
        )}

        <main className="px-4 py-6 lg:px-8 lg:py-8">{children}</main>
      </div>
    </div>
  );
}