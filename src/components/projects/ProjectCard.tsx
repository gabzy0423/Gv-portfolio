import { siAlpinedotjs, siLivewire } from "simple-icons";
import { technologies } from "@/data/technologies";
import type { Project } from "@/types/portfolio";
import { NotchedProjectCard } from "@/components/ui/notched-project-card";

const labels: Record<string, string[]> = {
  "devcore-digital-solutions-agency": ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui"],
  "balay-ni-isay-resort-website": ["React.js", "JavaScript", "Vite", "Tailwind CSS"],
  "the-learning-lab": ["Next.js", "React.js", "TypeScript", "Tailwind CSS"],
  "gopasig-fleet-transit-operations-platform": ["PHP", "Laravel", "MySQL", "Tailwind CSS"],
};

export function ProjectCard({ project }: { project: Project }) {
  const icons = technologies.filter(({ label }) => labels[project.slug]?.includes(label));
  return (
    <NotchedProjectCard href={`/projects/${project.slug}`} title={project.title} description={project.summary} image={project.image} imageAlt={`${project.title} preview`} imageFit={project.imageFit}>
      <div className="mt-4 flex flex-wrap items-center gap-3" aria-label="Technologies used">
        {icons.length ? <>
          {icons.map(({ label, icon }) => (
            <span key={label} title={label} aria-label={label}><svg aria-hidden="true" className="size-5" viewBox="0 0 24 24" style={{ fill: `#${icon.hex}` }}><path d={icon.path} /></svg></span>
          ))}
          {project.slug === "gopasig-fleet-transit-operations-platform" && [siLivewire, siAlpinedotjs].map((icon) => (
            <span key={icon.title} title={icon.title} aria-label={icon.title}><svg aria-hidden="true" className="size-5" viewBox="0 0 24 24" style={{ fill: `#${icon.hex}` }}><path d={icon.path} /></svg></span>
          ))}
        </> : project.technologies.map((technology) => (
          <span key={technology} className="rounded-md bg-surface px-2 py-1 font-pixel text-[10px] text-muted">{technology}</span>
        ))}
      </div>
    </NotchedProjectCard>
  );
}
