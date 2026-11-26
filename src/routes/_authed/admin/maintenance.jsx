import { createFileRoute } from "@tanstack/react-router";
import EntityManager from "@/components/admin/EntityManager";

export const Route = createFileRoute("/_authed/admin/maintenance")({
  component: () => (
    <EntityManager
      entity="MaintenanceJob"
      title="Maintenance jobs"
      description="Servicing, inspections and repairs, including the fault reported and the work performed."
      searchKeys={["reference", "customer_name", "service_type", "technician"]}
      defaults={{ status: "Open" }}
      columns={[
        { key: "reference", label: "Reference" },
        { key: "customer_name", label: "Customer" },
        { key: "service_type", label: "Service" },
        { key: "technician", label: "Technician" },
        { key: "scheduled_date", label: "Visit" },
        { key: "status", label: "Status", badge: true },
      ]}
      fields={[
        { key: "reference", label: "Job reference", type: "text" },
        { key: "customer_name", label: "Customer", type: "text", required: true },
        { key: "customer_email", label: "Customer email", type: "text" },
        { key: "system_reference", label: "Installed system / serial", type: "text" },
        { key: "service_type", label: "Service type", type: "select", options: ["Routine servicing", "Battery inspection", "Inverter troubleshooting", "Panel cleaning", "Wiring inspection", "System upgrade", "Fault diagnosis", "Repair"] },
        { key: "reported_fault", label: "Reported fault", type: "textarea", full: true },
        { key: "technician", label: "Assigned technician", type: "text" },
        { key: "scheduled_date", label: "Scheduled visit", type: "date" },
        { key: "status", label: "Status", type: "select", options: ["Open", "Scheduled", "In progress", "Completed", "Cancelled"] },
        { key: "work_performed", label: "Work performed", type: "textarea", full: true },
      ]}
    />
  ),
});