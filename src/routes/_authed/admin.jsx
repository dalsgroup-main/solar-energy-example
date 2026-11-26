import { Link, Outlet, createFileRoute } from "@tanstack/react-router";
import { ShieldAlert } from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";
import { useAuth } from "@/lib/AuthContext";

export const Route = createFileRoute("/_authed/admin")({
  component: AdminLayout,
});

function AdminLayout() {
  const { user, isLoadingAuth } = useAuth();

  if (isLoadingAuth) {
    return <div className="grid min-h-screen place-items-center bg-secondary/40 text-[13px] text-muted-foreground">Checking access…</div>;
  }

  if (user?.role !== "admin") {
    return (
      <div className="grid min-h-screen place-items-center bg-secondary/40 px-5">
        <div className="max-w-md rounded-sm border border-border bg-card p-8 text-center">
          <ShieldAlert className="mx-auto h-7 w-7 text-accent" />
          <h1 className="mt-4 font-heading text-[21px] font-semibold">Staff access only</h1>
          <p className="mt-2 text-[13.5px] leading-relaxed text-muted-foreground">
            This dashboard is limited to staff accounts. Ask an administrator to upgrade your account, or use the client portal for
            your own records.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/portal" className="rounded-sm bg-primary px-5 py-2.5 text-[11.5px] font-bold uppercase tracking-[0.14em] text-primary-foreground">
              Client portal
            </Link>
            <Link to="/" className="rounded-sm border border-border px-5 py-2.5 text-[11.5px] font-bold uppercase tracking-[0.14em]">
              Back to website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <AdminShell>
      <Outlet />
    </AdminShell>
  );
}