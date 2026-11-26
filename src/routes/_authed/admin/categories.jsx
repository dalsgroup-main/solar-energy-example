import { createFileRoute } from "@tanstack/react-router";
import EntityManager from "@/components/admin/EntityManager";

export const Route = createFileRoute("/_authed/admin/categories")({
  component: () => (
    <EntityManager
      entity="ProductCategory"
      title="Product categories"
      description="Categories used to filter the public catalogue and to group products."
      sort="sort_order"
      searchKeys={["name", "slug"]}
      defaults={{ sort_order: 10 }}
      columns={[
        { key: "name", label: "Category" },
        { key: "slug", label: "Slug" },
        { key: "sort_order", label: "Order" },
        { key: "description", label: "Description" },
      ]}
      fields={[
        { key: "name", label: "Name", type: "text", required: true },
        { key: "slug", label: "Slug", type: "text" },
        { key: "sort_order", label: "Sort order", type: "number" },
        { key: "description", label: "Description", type: "textarea", full: true },
      ]}
    />
  ),
});