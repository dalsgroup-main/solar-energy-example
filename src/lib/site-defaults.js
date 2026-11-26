import { IMAGES } from "@/lib/images";

// Editable placeholders — everything here can be changed from the admin dashboard.
export const DEFAULT_SETTINGS = {
  company_name: "Solar & Renewable Energy Company Example",
  short_name: "Solar & Renewable Energy Company",
  tagline: "Smarter solar energy for Zimbabwe",
  phone_primary: "+263 00 000 0000",
  phone_secondary: "",
  whatsapp_number: "263000000000",
  email_primary: "info@example.co.zw",
  email_sales: "",
  address_line: "Physical address to be confirmed",
  city: "Harare",
  country: "Zimbabwe",
  hours: "Monday – Friday, 08:00 – 17:00",
  facebook_url: "",
  instagram_url: "",
  linkedin_url: "",
  x_url: "",
  hero_headline: "Power Your Future With Smarter Solar Energy.",
  hero_subtext:
    "We design, supply and install solar and renewable energy systems for homes, businesses and farms across Zimbabwe — starting with an honest assessment of what your property actually needs.",
  hero_image: IMAGES.heroHome,
  intro_heading: "Renewable energy, engineered for Zimbabwean conditions.",
  intro_body:
    "From a single rooftop array to a fully integrated hybrid system with battery storage, every project begins with load calculations, a site assessment and documented equipment specifications — not guesswork.",
  about_heading: "An engineering-led solar company.",
  about_body:
    "We work with property owners, businesses and farmers to replace unreliable grid supply and rising energy costs with well-specified solar systems. Our team handles assessment, system design, supply, installation and after-sales support under one roof.",
  about_image: IMAGES.technician,
  maintenance_intro:
    "Solar systems reward the properties that look after them. We offer scheduled servicing, fault diagnosis and repairs for systems we installed and for systems installed by others.",
  quote_intro:
    "Tell us about the property and what you need the system to do. A technician reviews every request before any pricing is prepared.",
  calculator_intro:
    "Estimate your daily energy use, the inverter size your loads imply and the storage you would need for a chosen backup duration. All assumptions are shown and adjustable.",
  backup_hours: 6,
  usable_capacity_pct: 80,
  system_efficiency_pct: 85,
  peak_sun_hours: 5,
  design_margin_pct: 25,
  currency: "USD",
  currency_symbol: "$",
  show_demo_content: true,
};

export function whatsappLink(number, message) {
  const digits = String(number || "").replace(/[^\d]/g, "");
  const text = encodeURIComponent(message || "Hello, I would like to request a solar assessment for my property.");
  return `https://wa.me/${digits}?text=${text}`;
}

export function telLink(number) {
  return `tel:${String(number || "").replace(/\s+/g, "")}`;
}

export function mailLink(email) {
  return `mailto:${email}`;
}