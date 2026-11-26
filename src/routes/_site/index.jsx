import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import Hero from "@/components/site/home/Hero";
import Pillars from "@/components/site/home/Pillars";
import SolutionsSection from "@/components/site/home/SolutionsSection";
import SupportSection from "@/components/site/home/SupportSection";
import ProjectsSection from "@/components/site/home/ProjectsSection";
import WhySection from "@/components/site/home/WhySection";
import ProcessSection from "@/components/site/home/ProcessSection";
import ContactSection from "@/components/site/home/ContactSection";
import FeatureSplit from "@/components/site/FeatureSplit";
import { ProductGrid } from "@/components/site/ProductCard";
import { IMAGES } from "@/lib/images";
import { SAMPLE_PRODUCTS, SAMPLE_PROJECTS, SAMPLE_SOLUTIONS } from "@/lib/sample-data";
import { getHomeData } from "@/lib/server-fns";

export const Route = createFileRoute("/_site/")({
  head: () => ({
    meta: [
      { title: "Solar & Renewable Energy Company Example | Solar in Zimbabwe" },
      {
        name: "description",
        content:
          "Solar and renewable energy solutions in Zimbabwe — residential and commercial solar systems, batteries, inverters, solar water pumping, maintenance and professional assessments.",
      },
    ],
  }),
  loader: () => getHomeData(),
  component: HomePage,
});

function HomePage() {
  const data = Route.useLoaderData();
  const solutions = data.solutions?.length ? data.solutions : SAMPLE_SOLUTIONS;
  const products = data.products?.length ? data.products : SAMPLE_PRODUCTS;
  const projects = data.projects?.length ? data.projects : SAMPLE_PROJECTS;

  return (
    <>
      <Hero />
      <Pillars />
      <SolutionsSection solutions={solutions} />
      <SupportSection />
      <ProductGrid
        heading="Equipment we supply and install"
        label="Panels, hybrid inverters, lithium storage, pumps and complete kits — each with documented specifications."
        products={products.slice(0, 4)}
        action={
          <Link
            to="/products"
            className="inline-flex items-center gap-2 border-b border-foreground/30 pb-1 text-[12px] font-bold uppercase tracking-[0.14em] transition-colors hover:border-accent hover:text-accent"
          >
            Browse catalogue <ArrowUpRight className="h-4 w-4" />
          </Link>
        }
      />
      <FeatureSplit
        label="[ Commercial & industrial ]"
        heading="Solar that keeps the business running"
        body="Rooftop and ground-mount systems for offices, retail, warehouses and light industry, designed around your operating hours and critical loads."
        points={["Load profiling for production and trading hours", "Backup for critical circuits", "Phased installation to limit downtime"]}
        image={IMAGES.commercial}
        alt="Rows of solar panels on a commercial warehouse roof"
        cta={{ to: "/solutions", label: "Commercial solutions" }}
      />
      <FeatureSplit
        label="[ Agricultural ]"
        heading="Solar water pumping for farms and plots"
        body="Borehole and irrigation pumping sized to your head, flow requirement and daily water demand — with the pump curve documented in the proposal."
        points={["Borehole and surface pumping", "Irrigation and livestock water supply", "Hybrid options for night-time pumping"]}
        image={IMAGES.agricultural}
        alt="Solar array powering irrigation on a Zimbabwean farm"
        cta={{ to: "/solutions", label: "Agricultural solutions" }}
        reverse
        tone="dark"
      />
      <ProjectsSection projects={projects.slice(0, 3)} />
      <WhySection />
      <ProcessSection />
      <ContactSection />
    </>
  );
}