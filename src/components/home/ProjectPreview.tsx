import { projects } from "@/data/projects";
import { SqueezeCarousel, type SqueezeSlide } from "@/components/ui/carousel-squeeze";
import Link from "next/link";

export function Projects() {
  const slides: SqueezeSlide[] = projects.slice(0, 6).map((project) => ({
    id: project.slug,
    title: project.title,
    description: project.summary,
    image: project.image,
    imageAlt: `${project.title} preview`,
    imageFit: project.imageFit,
    action: "View project",
    href: `/projects/${project.slug}`,
  }));

  return (
    <section id="projects" aria-labelledby="projects-heading" className="mx-auto mt-16 max-w-4xl px-6 pb-12 pt-20 lg:mt-24 lg:pb-16 lg:pt-24">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="font-pixel text-sm font-bold tracking-tight text-foreground">01 — Projects</p>
          <h2 id="projects-heading" className="mt-3 font-mono text-3xl font-semibold tracking-tight">Selected work</h2>
        </div>
        <Link href="/projects" className="shrink-0 font-pixel text-xs font-semibold text-muted transition-[color,transform] duration-300 ease-out hover:translate-x-0.5 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-background">
          View all projects →
        </Link>
      </div>

      <div className="mt-10">
        <SqueezeCarousel slides={slides} label="Selected projects" controls={false} />
      </div>
    </section>
  );
}
