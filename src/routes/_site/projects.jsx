import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import PageHeader from "@/components/site/PageHeader";
import ProjectCard from "@/components/site/ProjectCard";
import ContactSection from "@/components/site/home/ContactSection";
import { listPublicProjects } from "@/lib/server-fns";
import { DEMO_NOTICE, SAMPLE_PROJECTS } from "@/lib/sample-data";

export const Route = createFileRoute("/_site/projects")({
  head: () => ({
    meta: [
      { title: "Projects | Solar & Renewable Energy Company Example" },
      {
        name: "description",
        content: "Completed solar installations across Zimbabwe — residential rooftops, commercial arrays and agricultural solar pumping.",
      },
    ],
  }),
  loader: () => listPublicProjects(),
  component: ProjectsPage,
});

function ProjectsPage() {
  const data = Route.useLoaderData();
  const projects = data?.length ? data : SAMPLE_PROJECTS;
  const categories = ["All", ...new Set(projects.map((p) => p.category))];
  const [active, setActive] = useState("All");
  const visible = active === "All" ? projects : projects.filter((p) => p.category === active);
  const hasDemo = projects.some((p) => p.is_demo);

  return (
    <>
      <PageHeader
        label="[ Project portfolio ]"
        title="Installations we have delivered"
        intro="A portfolio only means something when the records are real. Projects below are published from the company's own installation records."
      />

      <section className="border-b border-border">
        <div className="mx-auto max-w-[1400px] px-5 py-10 lg:px-10 lg:py-16">
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setActive(c)}
                className={`rounded-sm border px-3.5 py-2 text-[11.5px] font-semibold uppercase tracking-[0.1em] transition-colors ${
                  active === c ? "border-foreground bg-primary text-primary-foreground" : "border-border bg-card hover:border-foreground/40"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          {visible.length === 0 && (
            <p className="mt-10 text-[14px] text-muted-foreground">No published projects in this category yet.</p>
          )}

          {hasDemo && (
            <p className="mt-8 border-l-2 border-accent pl-4 text-[12px] leading-relaxed text-muted-foreground">
              {DEMO_NOTICE} Demonstration records are marked “Demo” and should be replaced with verified installations.
            </p>
          )}
        </div>
      </section>

      <ContactSection />
    </>
  );
}