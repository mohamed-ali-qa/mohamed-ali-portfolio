import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export type ProjectCardData = {
  id: string;
  title: string;
  image?: string | null;
  caseBrief?: string | null;
  description?: string | null;
  tags?: Array<string | null> | null;
  sourceUrl?: string | null;
};

export function ProjectsFallback() {
  return (
    <section id="projects" className="wrap px-5 py-12 md:px-8 md:py-16">
      <div className="mb-8 text-center md:text-left">
        <p className="mb-2 text-xs font-bold uppercase text-brand-yellow">
          Bugs Caught
        </p>
        <h2 className="font-display text-4xl font-bold md:text-5xl">
          Selected Work
        </h2>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((item) => (
          <article
            key={item}
            className="overflow-hidden border-2 border-ink bg-card shadow-raised"
            aria-hidden="true"
          >
            <div className="aspect-3/1.5 animate-pulse border-b-2 border-ink bg-surface" />
            <div className="space-y-2 p-3.5">
              <div className="h-5 w-2/3 animate-pulse bg-surface" />
              <div className="h-3 w-1/2 animate-pulse bg-surface" />
              <div className="h-12 animate-pulse bg-surface" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Projects({ projects }: { projects: ProjectCardData[] }) {
  return (
    <section id="projects" className="wrap px-5 py-12 md:px-8 md:py-16">
      <div className="mb-8 text-center md:text-left">
        <p className="mb-2 text-xs font-bold uppercase text-brand-yellow">
          Bugs Caught
        </p>
        <h2 className="font-display text-4xl font-bold md:text-5xl">
          Selected Work
        </h2>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.id}
            className="flex h-full flex-col border-2 border-ink bg-card shadow-raised"
          >
            <div className="relative aspect-3/2 shrink-0 overflow-hidden border-b-2 border-ink bg-background">
              {project.image ? (
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover "
                />
              ) : null}
            </div>

            <div className="flex flex-1 flex-col p-3.5">
              <h3 className="font-display text-[19px] font-bold">
                {project.title}
              </h3>
              {project.caseBrief ? (
                <p className="mt-1 max-w-60 text-[12px] text-brand-yellow">
                  {project.caseBrief}
                </p>
              ) : null}
              {project.description ? (
                <p className="mt-2 text-[13px] leading-4.5 text-muted-foreground">
                  {project.description}
                </p>
              ) : null}

              <ul
                className="mt-3 flex flex-wrap gap-1.5"
                aria-label={`${project.title} tools`}
              >
                {project.tags?.filter((tag): tag is string => Boolean(tag)).map((tag) => (
                  <li
                    key={tag}
                    className="border border-border bg-surface px-1.5 py-1 text-[11px] font-semibold"
                  >
                    {tag}
                  </li>
                ))}
              </ul>


              <div className="mt-auto grid grid-cols-2 gap-2 pt-4">
                <Link
                  href="#contact"
                  aria-label={`Ask about ${project.title}`}
                  className="inline-flex items-center justify-center gap-1 border-2 border-ink bg-brand-yellow  py-2 text-center text-[13px] font-bold text-ink shadow-[4px_4px_0_var(--ink)] transition-all duration-20 hover:translate-x-1 hover:translate-y-1 hover:shadow-none focus-visible:translate-x-1 focus-visible:translate-y-1 focus-visible:shadow-none"
                >
                  Ask <ArrowUpRight className="size-3" aria-hidden="true" />
                </Link>
                {project.sourceUrl ? (
                  <Link
                    href={project.sourceUrl}
                    aria-label={`View source for ${project.title}`}
                    className="border-2 border-ink bg-background py-2 text-center text-[13px] font-bold text-foreground shadow-[4px_4px_0_var(--ink)] transition-all duration-20 hover:translate-x-1 hover:translate-y-1 hover:shadow-none focus-visible:translate-x-1 focus-visible:translate-y-1 focus-visible:shadow-none"
                  >
                    Source
                  </Link>
                ) : (
                  <span
                    aria-disabled="true"
                    aria-label={`Source unavailable for ${project.title}`}
                    className="border-2 border-ink bg-background py-2 text-center text-[13px] font-bold text-foreground opacity-50 shadow-[4px_4px_0_var(--ink)]"
                  >
                    Source
                  </span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
