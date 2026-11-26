import { createFileRoute } from "@tanstack/react-router";
import EntityManager from "@/components/admin/EntityManager";

export const Route = createFileRoute("/_authed/admin/projects")({
  component: () => (
    <EntityManager
      entity="SolarProject"
      title="Projects & portfolio"
      description="Only published projects appear on the website. Keep demonstration records marked as demo until verified installations replace them."
      sort="sort_order"
      searchKeys={["title", "location", "category"]}
      defaults={{ status: "published", category: "Residential", sort_order: 10 }}
      columns={[
        { key: "title", label: "Project" },
        { key: "location", label: "Location" },
        { key: "category", label: "Category" },
        { key: "capacity_kwp", label: "Capacity" },
        { key: "status", label: "Status", badge: true },
        { key: "is_demo", label: "Demo", render: (row) => (row.is_demo ? "Yes" : "—") },
      ]}
      fields={[
        { key: "title", label: "Project name", type: "text", required: true },
        { key: "location", label: "Location", type: "text" },
        { key: "category", label: "Category", type: "select", options: ["Residential", "Commercial", "Agricultural", "Specialized"] },
        { key: "system_type", label: "System type", type: "text" },
        { key: "capacity_kwp", label: "Installed capacity (if verified)", type: "text" },
        { key: "equipment", label: "Equipment used", type: "textarea", full: true },
        { key: "description", label: "Description", type: "textarea", full: true },
        { key: "image_url", label: "Image URL", type: "text", full: true },
        { key: "completion_date", label: "Completion date", type: "date" },
        { key: "status", label: "Status", type: "select", options: ["published", "draft"] },
        { key: "is_demo", label: "Demonstration record", type: "boolean" },
        { key: "sort_order", label: "Sort order", type: "number" },
      ]}
    />
  ),
});