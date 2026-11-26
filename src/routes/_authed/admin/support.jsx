import { createFileRoute } from "@tanstack/react-router";
import EntityManager from "@/components/admin/EntityManager";

export const Route = createFileRoute("/_authed/admin/support")({
  component: () => (
    <EntityManager
      entity="SupportTicket"
      title="Support tickets"
      description="Customer faults, maintenance requests, warranty enquiries and website contact messages."
      searchKeys={["reference", "customer_name", "customer_email", "category"]}
      defaults={{ status: "Open", priority: "Normal" }}
      columns={[
        { key: "reference", label: "Reference" },
        { key: "customer_name", label: "Customer" },
        { key: "category", label: "Category" },
        { key: "priority", label: "Priority", badge: true },
        { key: "assigned_to", label: "Assigned" },
        { key: "status", label: "Status", badge: true },
      ]}
      fields={[
        { key: "reference", label: "Reference", type: "text" },
        { key: "customer_name", label: "Customer", type: "text", required: true },
        { key: "customer_email", label: "Customer email", type: "text" },
        { key: "phone", label: "Phone", type: "text" },
        { key: "related_product", label: "Related product", type: "text" },
        { key: "related_installation", label: "Related installation", type: "text" },
        {
          key: "category",
          label: "Issue category",
          type: "select",
          options: ["Equipment fault", "Inverter problem", "Battery concern", "Performance concern", "Installation issue", "Maintenance request", "Warranty enquiry", "General enquiry"],
        },
        { key: "priority", label: "Priority", type: "select", options: ["Low", "Normal", "High", "Urgent"] },
        { key: "description", label: "Description", type: "textarea", full: true, rows: 4 },
        {
          key: "status",
          label: "Status",
          type: "select",
          options: ["Open", "Under review", "Awaiting customer", "Technician assigned", "In progress", "Resolved", "Closed"],
        },
        { key: "assigned_to", label: "Assigned staff member", type: "text" },
        { key: "internal_notes", label: "Internal notes", type: "textarea", full: true },
        { key: "resolution", label: "Resolution details", type: "textarea", full: true },
      ]}
    />
  ),
});