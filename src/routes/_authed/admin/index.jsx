import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { base44 } from "@/api/base44Client";
import StatCard from "@/components/admin/StatCard";
import StatusBadge from "@/components/admin/StatusBadge";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_authed/admin/")({
  component: OverviewPage,
});

const OPEN_TICKET_STATUSES = ["Open", "Under review", "Awaiting customer", "Technician assigned", "In progress"];
const OPEN_MAINTENANCE = ["Open", "Scheduled", "In progress"];

async function count(entity, query = {}) {
  try {
    return await base44.entities[entity].count(query);
  } catch {
    return 0;
  }
}

function OverviewPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["admin", "overview"],
    queryFn: async () => {
      const [
        enquiries,
        newEnquiries,
        customers,
        products,
        solutions,
        scheduled,
        ongoing,
        completed,
        maintenance,
        tickets,
        quotations,
        recentEnquiries,
        recentTickets,
      ] = await Promise.all([
        count("QuoteRequest"),
        count("QuoteRequest", { status: "New" }),
        count("Customer", { status: "Active" }),
        count("SolarProduct", { status: "active" }),
        count("SolarSolution", { status: "published" }),
        count("InstallationJob", { status: "Scheduled" }),
        count("InstallationJob", { status: "In progress" }),
        count("InstallationJob", { status: "Completed" }),
        count("MaintenanceJob", { status: { $in: OPEN_MAINTENANCE } }),
        count("SupportTicket", { status: { $in: OPEN_TICKET_STATUSES } }),
        count("Quotation"),
        base44.entities.QuoteRequest.list({ sort: "-created_date", limit: 6 }),
        base44.entities.SupportTicket.list({ sort: "-created_date", limit: 5 }),
      ]);

      return {
        stats: { enquiries, newEnquiries, customers, products, solutions, scheduled, ongoing, completed, maintenance, tickets, quotations },
        recentEnquiries: Array.isArray(recentEnquiries) ? recentEnquiries : recentEnquiries.items || [],
        recentTickets: Array.isArray(recentTickets) ? recentTickets : recentTickets.items || [],
      };
    },
  });

  const stats = data?.stats || {};
  const chart = [
    { name: "Enquiries", value: stats.enquiries || 0 },
    { name: "Quotations", value: stats.quotations || 0 },
    { name: "Installations", value: (stats.scheduled || 0) + (stats.ongoing || 0) + (stats.completed || 0) },
    { name: "Maintenance", value: stats.maintenance || 0 },
    { name: "Support", value: stats.tickets || 0 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-[24px] font-semibold tracking-tight">Operations overview</h1>
        <p className="mt-1 text-[13.5px] text-muted-foreground">
          Live counts from the database. {isLoading ? "Loading…" : "Updated just now."}
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total enquiries" value={stats.enquiries ?? "—"} hint="All quote and assessment requests" />
        <StatCard label="New quote requests" value={stats.newEnquiries ?? "—"} hint="Awaiting first review" tone="accent" />
        <StatCard label="Active customers" value={stats.customers ?? "—"} hint="Customer records marked active" />
        <StatCard label="Active products" value={stats.products ?? "—"} hint="Published catalogue items" />
        <StatCard label="Published solutions" value={stats.solutions ?? "—"} hint="Visible on the website" />
        <StatCard label="Scheduled installations" value={stats.scheduled ?? "—"} />
        <StatCard label="Installations in progress" value={stats.ongoing ?? "—"} />
        <StatCard label="Completed installations" value={stats.completed ?? "—"} />
        <StatCard label="Open maintenance jobs" value={stats.maintenance ?? "—"} />
        <StatCard label="Open support tickets" value={stats.tickets ?? "—"} />
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <div className="rounded-sm border border-border bg-card p-4 lg:col-span-5">
          <h2 className="font-heading text-[15px] font-semibold">Workload by area</h2>
          <div className="mt-4 h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chart}>
                <CartesianGrid strokeDasharray="2 4" stroke="hsl(var(--border))" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis allowDecimals={false} tick={{ fontSize: 11 }} stroke="hsl(var(--muted-foreground))" width={28} />
                <Tooltip contentStyle={{ fontSize: 12, borderRadius: 2 }} />
                <Bar dataKey="value" fill="hsl(var(--chart-1))" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-sm border border-border bg-card lg:col-span-7">
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <h2 className="font-heading text-[15px] font-semibold">Recent enquiries</h2>
            <Link to="/admin/enquiries" className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-muted-foreground hover:text-accent">
              View all
            </Link>
          </div>
          <ul className="divide-y divide-border">
            {(data?.recentEnquiries || []).map((row) => (
              <li key={row.id} className="flex items-center justify-between gap-3 px-4 py-3">
                <div className="min-w-0">
                  <p className="truncate text-[13.5px] font-medium">{row.full_name}</p>
                  <p className="truncate text-[11.5px] text-muted-foreground">
                    {row.reference} · {row.service_type || "Enquiry"} · {row.location || "—"}
                  </p>
                </div>
                <StatusBadge value={row.status} />
              </li>
            ))}
            {!isLoading && (data?.recentEnquiries || []).length === 0 && (
              <li className="px-4 py-8 text-center text-[13px] text-muted-foreground">No enquiries yet.</li>
            )}
          </ul>
        </div>
      </div>

      <div className="rounded-sm border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <h2 className="font-heading text-[15px] font-semibold">Latest support tickets</h2>
          <Link to="/admin/support" className="text-[11.5px] font-bold uppercase tracking-[0.12em] text-muted-foreground hover:text-accent">
            View all
          </Link>
        </div>
        <ul className="divide-y divide-border">
          {(data?.recentTickets || []).map((row) => (
            <li key={row.id} className="flex items-center justify-between gap-3 px-4 py-3">
              <div className="min-w-0">
                <p className="truncate text-[13.5px] font-medium">
                  {row.reference} · {row.customer_name}
                </p>
                <p className="truncate text-[11.5px] text-muted-foreground">{row.category}</p>
              </div>
              <div className="flex items-center gap-2">
                <StatusBadge value={row.priority} />
                <StatusBadge value={row.status} />
              </div>
            </li>
          ))}
          {!isLoading && (data?.recentTickets || []).length === 0 && (
            <li className="px-4 py-8 text-center text-[13px] text-muted-foreground">No support tickets yet.</li>
          )}
        </ul>
      </div>
    </div>
  );
}