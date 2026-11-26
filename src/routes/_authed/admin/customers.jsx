import { createFileRoute } from "@tanstack/react-router";
import EntityManager from "@/components/admin/EntityManager";

export const Route = createFileRoute("/_authed/admin/customers")({
  component: () => (
    <EntityManager
      entity="Customer"
      title="Customers"
      description="Every customer and prospect, with the contact details used for quotations and installations."
      searchKeys={["full_name", "company_name", "email", "phone"]}
      defaults={{ status: "Prospect" }}
      columns={[
        { key: "full_name", label: "Customer" },
        { key: "company_name", label: "Company" },
        { key: "phone", label: "Phone" },
        { key: "city", label: "City" },
        { key: "status", label: "Status", badge: true },
      ]}
      fields={[
        { key: "full_name", label: "Full name", type: "text", required: true },
        { key: "company_name", label: "Company", type: "text" },
        { key: "email", label: "Email", type: "text" },
        { key: "phone", label: "Phone", type: "text" },
        { key: "address", label: "Address", type: "text", full: true },
        { key: "city", label: "City / town", type: "text" },
        { key: "status", label: "Status", type: "select", options: ["Active", "Prospect", "Inactive"] },
        { key: "notes", label: "Notes", type: "textarea", full: true },
      ]}
    />
  ),
});