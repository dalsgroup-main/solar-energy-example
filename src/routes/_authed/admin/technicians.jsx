import { createFileRoute } from "@tanstack/react-router";
import EntityManager from "@/components/admin/EntityManager";

export const Route = createFileRoute("/_authed/admin/technicians")({
  component: () => (
    <EntityManager
      entity="Technician"
      title="Technicians"
      description="The team available for installations, servicing and fault call-outs."
      searchKeys={["name", "phone", "email", "specialities"]}
      defaults={{ status: "Available" }}
      columns={[
        { key: "name", label: "Technician" },
        { key: "phone", label: "Phone" },
        { key: "specialities", label: "Specialities" },
        { key: "status", label: "Status", badge: true },
      ]}
      fields={[
        { key: "name", label: "Full name", type: "text", required: true },
        { key: "phone", label: "Phone", type: "text" },
        { key: "email", label: "Email", type: "text" },
        { key: "specialities", label: "Specialities", type: "textarea", full: true },
        { key: "status", label: "Availability", type: "select", options: ["Available", "On site", "Unavailable"] },
      ]}
    />
  ),
});