import { createFileRoute } from "@tanstack/react-router";
import EntityManager from "@/components/admin/EntityManager";

export const Route = createFileRoute("/_authed/admin/installations")({
  component: () => (
    <EntityManager
      entity="InstallationJob"
      title="Installation jobs"
      description="Private operational records for every installation, from assessment through to completion."
      searchKeys={["reference", "customer_name", "address", "technicians"]}
      defaults={{ status: "New request" }}
      columns={[
        { key: "reference", label: "Reference" },
        { key: "customer_name", label: "Customer" },
        { key: "system_type", label: "System" },
        { key: "technicians", label: "Technicians" },
        { key: "scheduled_date", label: "Scheduled" },
        { key: "status", label: "Status", badge: true },
      ]}
      fields={[
        { key: "reference", label: "Job reference", type: "text" },
        { key: "customer_name", label: "Customer", type: "text", required: true },
        { key: "customer_email", label: "Customer email", type: "text" },
        { key: "address", label: "Installation address", type: "text", full: true },
        { key: "system_type", label: "Selected system", type: "text" },
        { key: "equipment", label: "Equipment", type: "textarea", full: true },
        { key: "technicians", label: "Assigned technicians", type: "text" },
        { key: "scheduled_date", label: "Scheduled date", type: "date" },
        {
          key: "status",
          label: "Status",
          type: "select",
          options: ["New request", "Assessment required", "Assessment completed", "Quotation prepared", "Awaiting approval", "Scheduled", "In progress", "Completed", "Cancelled"],
        },
        { key: "notes", label: "Installation notes", type: "textarea", full: true },
        { key: "completion_notes", label: "Completion details", type: "textarea", full: true },
      ]}
    />
  ),
});