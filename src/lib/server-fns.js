import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireUser } from "@/lib/auth-middleware";

const page = (result) => (Array.isArray(result) ? result : result?.items || []);

async function settingsRecord(base44) {
  try {
    const result = await base44.entities.SiteSettings.list({ limit: 1, sort: "-updated_date" });
    return page(result)[0] || null;
  } catch {
    return null;
  }
}

export const getSiteSettings = createServerFn({ method: "GET" }).handler(async ({ context }) => {
  return await settingsRecord(context.getBase44());
});

export const getHomeData = createServerFn({ method: "GET" }).handler(async ({ context }) => {
  const base44 = context.getBase44();
  const [settings, solutions, products, projects] = await Promise.all([
    settingsRecord(base44),
    base44.entities.SolarSolution.filter({ status: "published" }, { sort: "sort_order", limit: 8 }),
    base44.entities.SolarProduct.filter({ status: "active" }, { sort: "sort_order", limit: 4 }),
    base44.entities.SolarProject.filter({ status: "published" }, { sort: "sort_order", limit: 3 }),
  ]);
  return { settings, solutions: page(solutions), products: page(products), projects: page(projects) };
});

export const listPublicSolutions = createServerFn({ method: "GET" }).handler(async ({ context }) => {
  const base44 = context.getBase44();
  const result = await base44.entities.SolarSolution.filter({ status: "published" }, { sort: "sort_order", limit: 100 });
  return page(result);
});

export const getSolutionBySlug = createServerFn({ method: "GET" })
  .validator(z.object({ slug: z.string().min(1).max(160) }))
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();
    const result = await base44.entities.SolarSolution.filter({ slug: data.slug, status: "published" }, { limit: 1 });
    const solution = page(result)[0] || null;
    if (!solution) return null;
    const products = await base44.entities.SolarProduct.filter({ status: "active" }, { sort: "sort_order", limit: 100 });
    const relatedIds = Array.isArray(solution.related_products) ? solution.related_products : [];
    const related = page(products).filter((p) => relatedIds.includes(p.id));
    return { solution, relatedProducts: related };
  });

export const listPublicProducts = createServerFn({ method: "GET" })
  .validator(
    z.object({
      q: z.string().max(120).optional(),
      category: z.string().max(120).optional(),
      sort: z.enum(["newest", "name", "price-low", "price-high"]).optional(),
    }),
  )
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();
    const query = { status: "active" };
    if (data.category) query.category = data.category;
    if (data.q) query.name = { $regex: data.q };
    const sortMap = { newest: "-created_date", name: "name", "price-low": "price", "price-high": "-price" };
    const [products, categories] = await Promise.all([
      base44.entities.SolarProduct.filter(query, { sort: sortMap[data.sort] || "sort_order", limit: 200 }),
      base44.entities.ProductCategory.list({ sort: "sort_order", limit: 100 }),
    ]);
    return { products: page(products), categories: page(categories) };
  });

export const getProductById = createServerFn({ method: "GET" })
  .validator(z.object({ id: z.string().min(1).max(120) }))
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();
    try {
      const product = await base44.entities.SolarProduct.get(data.id);
      if (!product || product.status !== "active") return null;
      const sameCategory = await base44.entities.SolarProduct.filter(
        { status: "active", category: product.category },
        { limit: 5 },
      );
      return { product, related: page(sameCategory).filter((p) => p.id !== product.id).slice(0, 3) };
    } catch {
      return null;
    }
  });

export const listPublicProjects = createServerFn({ method: "GET" }).handler(async ({ context }) => {
  const base44 = context.getBase44();
  const result = await base44.entities.SolarProject.filter({ status: "published" }, { sort: "sort_order", limit: 100 });
  return page(result);
});

function makeReference(prefix) {
  const stamp = Date.now().toString(36).toUpperCase().slice(-4);
  const rand = crypto.randomUUID().replace(/-/g, "").slice(0, 4).toUpperCase();
  return `${prefix}-${stamp}${rand}`;
}

const quoteSchema = z.object({
  full_name: z.string().min(2).max(120),
  company_name: z.string().max(160).optional().default(""),
  email: z.string().email().max(160),
  phone: z.string().min(6).max(40),
  location: z.string().min(2).max(200),
  property_type: z.string().max(80).optional().default(""),
  service_type: z.string().max(120).optional().default(""),
  power_arrangement: z.string().max(120).optional().default(""),
  grid_availability: z.string().max(120).optional().default(""),
  existing_equipment: z.string().max(600).optional().default(""),
  required_capacity: z.string().max(120).optional().default(""),
  preferred_equipment: z.string().max(600).optional().default(""),
  timeframe: z.string().max(80).optional().default(""),
  notes: z.string().max(2000).optional().default(""),
  items: z
    .array(
      z.object({
        product_id: z.string().max(120).optional().default(""),
        name: z.string().max(200),
        brand: z.string().max(120).optional().default(""),
        model: z.string().max(120).optional().default(""),
        quantity: z.number().min(1).max(999).optional().default(1),
        configuration: z.string().max(200).optional().default(""),
      }),
    )
    .max(20)
    .optional()
    .default([]),
  calculator: z
    .object({
      appliances: z.array(z.object({ name: z.string().max(120), qty: z.number(), watts: z.number(), hours: z.number() })).max(60).optional(),
      totals: z.object({ connected_w: z.number(), daily_wh: z.number(), daily_kwh: z.number(), monthly_kwh: z.number(), inverter_va: z.number(), battery_wh: z.number(), array_w: z.number() }).partial().optional(),
      assumptions: z.object({ backup_hours: z.number(), usable_capacity_pct: z.number(), system_efficiency_pct: z.number(), peak_sun_hours: z.number(), design_margin_pct: z.number() }).partial().optional(),
    })
    .optional(),
  source: z.string().max(60).optional().default("website"),
});

export const submitQuoteRequest = createServerFn({ method: "POST" })
  .validator(quoteSchema)
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();
    const reference = makeReference("SRQ");
    const created = await base44.asServiceRole.entities.QuoteRequest.create({
      ...data,
      reference,
      status: "New",
    });
    return { reference: created?.reference || reference, id: created?.id };
  });

const ticketSchema = z.object({
  customer_name: z.string().min(2).max(120),
  customer_email: z.string().email().max(160),
  phone: z.string().max(40).optional().default(""),
  related_product: z.string().max(200).optional().default(""),
  related_installation: z.string().max(200).optional().default(""),
  category: z.string().max(80).optional().default("General enquiry"),
  description: z.string().min(10).max(2000),
  priority: z.string().max(20).optional().default("Normal"),
});

export const submitSupportTicket = createServerFn({ method: "POST" })
  .validator(ticketSchema)
  .handler(async ({ data, context }) => {
    const base44 = context.getBase44();
    const reference = makeReference("SUP");
    const created = await base44.asServiceRole.entities.SupportTicket.create({
      ...data,
      reference,
      status: "Open",
    });
    return { reference: created?.reference || reference, id: created?.id };
  });

export const getMyPortalData = createServerFn({ method: "GET" })
  .middleware([requireUser])
  .handler(async ({ context }) => {
    const email = context.user.email;
    const base44 = context.getBase44().asServiceRole;
    const [quotes, quotations, installs, tickets] = await Promise.all([
      base44.entities.QuoteRequest.filter({ email }, { sort: "-created_date", limit: 50 }),
      base44.entities.Quotation.filter({ customer_email: email }, { sort: "-created_date", limit: 50 }),
      base44.entities.InstallationJob.filter({ customer_email: email }, { sort: "-created_date", limit: 50 }),
      base44.entities.SupportTicket.filter({ customer_email: email }, { sort: "-created_date", limit: 50 }),
    ]);
    return {
      user: { full_name: context.user.full_name, email: context.user.email },
      quoteRequests: page(quotes),
      quotations: page(quotations),
      installations: page(installs),
      tickets: page(tickets),
    };
  });