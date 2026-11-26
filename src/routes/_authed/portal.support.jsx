import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import StatusBadge from "@/components/admin/StatusBadge";
import SupportRequestForm from "@/components/site/SupportRequestForm";
import { getMyPortalData } from "@/lib/server-fns";

export const Route = createFileRoute("/_authed/portal/support")({
  component: PortalSupport,
});

function PortalSupport() {
  const fetchPortal = useServerFn(getMyPortalData);
  const { data, isLoading } = useQuery({ queryKey: ["portal"], queryFn: () => fetchPortal() });
  const tickets = data?.tickets || [];

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <h2 className="font-heading text-[18px] font-semibold">My support requests</h2>
        <div className="mt-3 rounded-sm border border-border bg-card">
          {isLoading && <p className="px-4 py-6 text-[13px] text-muted-foreground">Loading…</p>}
          {!isLoading && tickets.length === 0 && (
            <p className="px-4 py-6 text-[13px] text-muted-foreground">
              No support requests yet. Use the form to log a fault, maintenance request or warranty enquiry.
            </p>
          )}
          <ul className="divide-y divide-border">
            {tickets.map((ticket) => (
              <li key={ticket.id} className="px-4 py-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-[13.5px] font-medium">{ticket.reference || "Request"}</p>
                  <div className="flex items-center gap-2">
                    <StatusBadge value={ticket.priority} />
                    <StatusBadge value={ticket.status} />
                  </div>
                </div>
                <p className="mt-1 text-[11.5px] text-muted-foreground">{ticket.category}</p>
                <p className="mt-1.5 line-clamp-2 text-[12.5px] text-foreground/80">{ticket.description}</p>
                {ticket.resolution && (
                  <p className="mt-1.5 rounded-sm border-l-2 border-accent bg-secondary/60 px-2 py-1 text-[12px] text-muted-foreground">
                    Resolution: {ticket.resolution}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="lg:col-span-5">
        <h2 className="font-heading text-[18px] font-semibold">Log a new request</h2>
        <div className="mt-3">
          <SupportRequestForm compact />
        </div>
      </div>
    </div>
  );
}