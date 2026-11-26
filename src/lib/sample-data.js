import { IMAGES } from "@/lib/images";

// Clearly-labelled demonstration content. Replace from the admin dashboard.
export const SAMPLE_SOLUTIONS = [
  {
    id: "demo-solution-1",
    name: "Residential Solar Systems",
    slug: "residential-solar-systems",
    category: "Residential",
    summary: "Hybrid, backup and off-grid systems sized to your household loads and budget.",
    image_url: IMAGES.heroHome,
    featured: true,
  },
  {
    id: "demo-solution-2",
    name: "Commercial & Industrial Solar",
    slug: "commercial-industrial-solar",
    category: "Commercial",
    summary: "Rooftop and ground-mount systems for offices, retail, warehouses and industry.",
    image_url: IMAGES.commercial,
    featured: true,
  },
  {
    id: "demo-solution-3",
    name: "Solar Water Pumping",
    slug: "solar-water-pumping",
    category: "Agricultural",
    summary: "Borehole and irrigation pumping for farms, plots and rural water supply.",
    image_url: IMAGES.pumping,
    featured: true,
  },
  {
    id: "demo-solution-4",
    name: "Batteries & Backup Power",
    slug: "batteries-and-backup-power",
    category: "Residential",
    summary: "Lithium and gel storage paired with hybrid inverters for uninterrupted supply.",
    image_url: IMAGES.equipment,
    featured: true,
  },
];

export const SAMPLE_PRODUCTS = [
  { id: "demo-product-1", name: "Monocrystalline Solar Panel", category: "Solar Panels", brand: "To be confirmed", model: "Specification on request", price: null, image_url: IMAGES.equipment, availability: "Enquire", is_demo: true },
  { id: "demo-product-2", name: "Hybrid Inverter", category: "Hybrid Inverters", brand: "To be confirmed", model: "Specification on request", price: null, image_url: IMAGES.equipment, availability: "Enquire", is_demo: true },
  { id: "demo-product-3", name: "Lithium Battery Module", category: "Lithium Batteries", brand: "To be confirmed", model: "Specification on request", price: null, image_url: IMAGES.equipment, availability: "Enquire", is_demo: true },
  { id: "demo-product-4", name: "Solar Water Pump Kit", category: "Solar Pumps", brand: "To be confirmed", model: "Specification on request", price: null, image_url: IMAGES.pumping, availability: "Enquire", is_demo: true },
];

export const SAMPLE_PROJECTS = [
  { id: "demo-project-1", title: "Rooftop hybrid installation", location: "Harare", category: "Residential", capacity_kwp: "To be confirmed", image_url: IMAGES.heroHome, is_demo: true },
  { id: "demo-project-2", title: "Commercial warehouse array", location: "Bulawayo", category: "Commercial", capacity_kwp: "To be confirmed", image_url: IMAGES.commercial, is_demo: true },
  { id: "demo-project-3", title: "Farm borehole pumping system", location: "Mashonaland", category: "Agricultural", capacity_kwp: "To be confirmed", image_url: IMAGES.pumping, is_demo: true },
];

export const DEMO_NOTICE =
  "Demonstration content — replace with your own records from the admin dashboard.";