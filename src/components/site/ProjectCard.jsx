import { Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { Image } from "@/components/ui/image";

export default function ProjectCard({ project }) {
  return (
    <Link
      to="/projects"
      className="group relative block overflow-hidden rounded-sm border border-border bg-primary"
    >
      <div className="aspect-[4/3] overflow-hidden">
        <Image
          src={project.image_url}
          alt={project.title}
          className="h-full w-full object-cover opacity-95 transition-all duration-700 group-hover:scale-[1.03] group-hover:opacity-75"
          fittingType="fill"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/25 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-5 text-primary-foreground">
        <div className="flex items-center gap-2">
          <span className="label-caps text-[9px] text-accent">{project.category}</span>
          {project.is_demo && (
            <span className="rounded-sm bg-primary-foreground/15 px-1.5 py-0.5 text-[8.5px] font-bold uppercase tracking-[0.12em]">
              Demo
            </span>
          )}
        </div>
        <h3 className="mt-1.5 font-heading text-[16px] font-semibold leading-snug">{project.title}</h3>
        <div className="mt-1.5 flex items-center gap-3 text-[12px] text-primary-foreground/70">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3 w-3" /> {project.location}
          </span>
          {project.capacity_kwp && <span>{project.capacity_kwp}</span>}
        </div>
      </div>
    </Link>
  );
}