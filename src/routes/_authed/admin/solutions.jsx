import { createFileRoute } from "@tanstack/react-router";
import EntityManager from "@/components/admin/EntityManager";

export const Route = createFileRoute("/_authed/admin/solutions")({
  component: () => (
    <EntityManager
      entity="SolarSolution"
      title="Solar solutions"
      description="The solutions listed on the public site. Set a record to draft to hide it from visitors."
      sort="sort_order"
      searchKeys={["name", "category", "summary"]}
      defaults={{ status: "published", category: "Residential", sort_order: 10 }}
      columns={[
        { key: "name", label: "Solution" },
        { key: "category", label: "Category" },
        { key: "slug", label: "Slug" },
        { key: "status", label: "Status", badge: true },
        { key: "featured", label: "Featured", render: (row) => (row.featured ? "Yes" : "—") },
      ]}
      fields={[
        { key: "name", label: "Solution name", type: "text", required: true },
        { key: "slug", label: "URL slug", type: "text", required: true, hint: "e.g. residential-solar-systems" },
        { key: "category", label: "Category", type: "select", options: ["Residential", "Commercial", "Agricultural", "Specialized"] },
        { key: "summary", label: "Summary", type: "textarea", full: true },
        { key: "description", label: "Full description", type: "textarea", full: true, rows: 5 },
        { key: "application", label: "Intended application", type: "textarea", full: true },
        { key: "configurations", label: "Available configurations (one per line)", type: "textarea", full: true },
        { key: "technical_info", label: "Technical information", type: "textarea", full: true },
        { key: "image_url", label: "Image URL", type: "text", full: true },
        { key: "status", label: "Status", type: "select", options: ["published", "draft"] },
        { key: "featured", label: "Featured", type: "boolean" },
        { key: "sort_order", label: "Sort order", type: "number" },
      ]}
    />
  ),
});