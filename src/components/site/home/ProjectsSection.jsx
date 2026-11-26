import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import ProjectCard from "@/components/site/ProjectCard";
import SectionLabel from "@/components/site/SectionLabel";
import { DEMO_NOTICE } from "@/lib/sample-data";

export default function ProjectsSection({ projects = [] }) {
  const hasDemo = projects.some((p) => p.is_demo);
  return (
    <section className="border-b border-border bg-secondary/40">
      <div className="mx-auto max-w-[1400px] px-5 py-16 lg:px-10 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionLabel>[ Project portfolio ]</SectionLabel>
            <h2 className="mt-5 max-w-xl font-heading text-[clamp(1.7rem,3vw,2.6rem)] font-semibold leading-[1.1]">
              Installations across Zimbabwe
            </h2>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 border-b border-foreground/30 pb-1 text-[12px] font-bold uppercase tracking-[0.14em] transition-colors hover:border-accent hover:text-accent"
          >
            View all projects <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
        {hasDemo && <p className="mt-6 text-[11.5px] italic text-muted-foreground">{DEMO_NOTICE}</p>}
      </div>
    </section>
  );
}