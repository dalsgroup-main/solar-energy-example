import { useQuery } from "@tanstack/react-query";
import { Link, createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { FileText, Home, Wrench } from "lucide-react";
import StatusBadge from "@/components/admin/StatusBadge";
import { getMyPortalData } from "@/lib/server-fns";
import { fmt } from "@/lib/solar-calc";

export const Route = createFileRoute("/_authed/portal/")({
  component: PortalOverview,
});

function Section({ icon: Icon, title, children, count }) {
  return (
    <section className="rounded-sm border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <Icon className="h-4 w-4 text-accent" />
          <h2 className="font-heading text-[15px] font-semibold">{title}</h2>
        </div>
        <span className="text-[11.5px] text-muted-foreground">{count} record{count === 1 ? "" : "s"}</span>
      </div>
      <div className="px-4 py-3">{children}</div>
    </section>
  );
}

function Empty({ children }) {
  return <p className="py-4 text-[13px] text-muted-foreground">{children}</p>;
}

function PortalOverview() {
  const fetchPortal = useServerFn(getMyPortalData);
  const { data, isLoading } = useQuery({ queryKey: ["portal"], queryFn: () => fetchPortal() });

  if (isLoading) return <p className="text-[13.5px] text-muted-foreground">Loading your records…</p>;

  const quotations = data?.quotations || [];
  const quoteRequests = data?.quoteRequests || [];
  const installations = data?.installations || [];
  const visibleQuotes = quotations.filter((q) => q.status !== "Draft");

  return (
    <div className="space-y-4">
      <Section icon={FileText} title="Quotations" count={visibleQuotes.length}>
        {visibleQuotes.length === 0 ? (
          <Empty>
            No quotations have been issued to you yet.{" "}
            <Link to="/request-quote" className="underline decoration-accent decoration-2 underline-offset-4">
              Request an assessment
            </Link>
            .
          </Empty>
        ) : (
          <ul className="divide-y divide-border">
            {visibleQuotes.map((q) => (
              <li key={q.id} className="py-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-[13.5px] font-medium">{q.reference || "Quotation"}</p>
                    <p className="text-[11.5px] text-muted-foreground">
                      {(q.items || []).length} items · Valid until {q.valid_until || "—"}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[13.5px] font-semibold tabular-nums">
                      {q.currency || "USD"} {fmt(q.total, 2)}
                    </span>
                    <StatusBadge value={q.status} />
                  </div>
                </div>
                {(q.items || []).length > 0 && (
                  <ul className="mt-2 space-y-1 border-l-2 border-accent/40 pl-3 text-[12px] text-muted-foreground">
                    {q.items.map((item, i) => (
                      <li key={i}>
                        {item.quantity} × {item.description}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        )}
      </Section>

      <Section icon={Home} title="My installations" count={installations.length}>
        {installations.length === 0 ? (
          <Empty>No installation records are linked to your account yet.</Empty>
        ) : (
          <ul className="divide-y divide-border">
            {installations.map((job) => (
              <li key={job.id} className="py-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-[13.5px] font-medium">{job.reference || "Installation"}</p>
                    <p className="text-[11.5px] text-muted-foreground">
                      {job.system_type || "System"} · {job.address || "Address on file"}
                    </p>
                  </div>
                  <StatusBadge value={job.status} />
                </div>
                {job.equipment && <p className="mt-1.5 text-[12px] text-muted-foreground">Equipment: {job.equipment}</p>}
                {job.completion_notes && <p className="mt-1 text-[12px] text-muted-foreground">Notes: {job.completion_notes}</p>}
              </li>
            ))}
          </ul>
        )}
      </Section>

      <Section icon={Wrench} title="My enquiries" count={quoteRequests.length}>
        {quoteRequests.length === 0 ? (
          <Empty>You have not submitted an enquiry from this account.</Empty>
        ) : (
          <ul className="divide-y divide-border">
            {quoteRequests.map((row) => (
              <li key={row.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                <div>
                  <p className="text-[13.5px] font-medium">{row.reference || "Enquiry"}</p>
                  <p className="text-[11.5px] text-muted-foreground">
                    {row.service_type || "Enquiry"} · {row.location || "—"}
                  </p>
                </div>
                <StatusBadge value={row.status} />
              </li>
            ))}
          </ul>
        )}
      </Section>

      <p className="text-[11.5px] leading-relaxed text-muted-foreground">
        Records shown here are linked to the email address on your account. Contact us if something should appear and does not.
      </p>
    </div>
  );
}