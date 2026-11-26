import { createFileRoute } from "@tanstack/react-router";
import EntityManager from "@/components/admin/EntityManager";

export const Route = createFileRoute("/_authed/admin/products")({
  component: () => (
    <EntityManager
      entity="SolarProduct"
      title="Product catalogue"
      description="Equipment shown on the website. Only records marked active appear publicly; leave price empty to show “Price on request”."
      searchKeys={["name", "brand", "model", "category"]}
      defaults={{ status: "active", availability: "Enquire", currency: "USD", sort_order: 10 }}
      columns={[
        { key: "name", label: "Product" },
        { key: "category", label: "Category" },
        { key: "brand", label: "Brand" },
        { key: "price", label: "Price", render: (row) => (row.price === null || row.price === undefined || row.price === "" ? "On request" : `${row.currency || "USD"} ${row.price}`) },
        { key: "availability", label: "Availability", badge: true },
        { key: "status", label: "Status", badge: true },
      ]}
      fields={[
        { key: "name", label: "Product name", type: "text", required: true },
        { key: "category", label: "Category", type: "text", required: true, hint: "Must match a product category" },
        { key: "brand", label: "Brand", type: "text" },
        { key: "model", label: "Model", type: "text" },
        { key: "image_url", label: "Image URL", type: "text", full: true },
        { key: "description", label: "Description", type: "textarea", full: true },
        { key: "specs_text", label: "Specifications (one “Label: value” per line)", type: "textarea", full: true, rows: 5 },
        { key: "rated_capacity", label: "Rated capacity", type: "text" },
        { key: "compatibility", label: "Compatibility", type: "text" },
        { key: "warranty", label: "Warranty (only if verified)", type: "text" },
        { key: "price", label: "Price", type: "number", step: "0.01" },
        { key: "currency", label: "Currency", type: "text" },
        { key: "availability", label: "Availability", type: "select", options: ["Available to order", "Enquire", "Out of stock"] },
        { key: "status", label: "Status", type: "select", options: ["active", "archived"] },
        { key: "featured", label: "Featured", type: "boolean", hint: "Highlight on the homepage" },
        { key: "is_demo", label: "Demonstration record", type: "boolean", hint: "Shows a Demo badge" },
        { key: "sort_order", label: "Sort order", type: "number" },
      ]}
    />
  ),
});