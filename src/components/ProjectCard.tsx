import Link from "next/link";
import Image from "next/image";
import { Project } from "@/data/projects";
import { ArrowUpRight } from "lucide-react";

export function ProjectCard({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  return (
    <article className="group relative border border-[var(--border-subtle)] bg-[var(--bg-card)] rounded-lg overflow-hidden transition-all duration-300 hover:border-[var(--border-strong)] flex flex-col">
      {/* Visual Preview Container */}
      <Link
        href={`/work/${project.id}`}
        className="block relative aspect-16/10 w-full overflow-hidden bg-[var(--bg-secondary)] border-b border-[var(--border-subtle)] focus:outline-hidden"
        aria-label={`View case study for ${project.title}`}
      >
        <Image
          src={project.heroImage}
          alt={`${project.title} interface preview`}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />

        {/* Project Number badge on top-left of image */}
        <div className="absolute top-4 left-4 z-10 px-2.5 py-1 rounded-sm bg-[var(--bg-primary)]/90 backdrop-blur-xs border border-[var(--border-subtle)] text-[var(--text-primary)] font-mono text-xs font-bold">
          {project.number}
        </div>

        {/* Category tag on top-right */}
        <div className="absolute top-4 right-4 z-10 px-2.5 py-1 rounded-sm bg-[var(--bg-primary)]/90 backdrop-blur-xs border border-[var(--border-subtle)] text-[var(--text-secondary)] font-mono text-xs">
          {project.category} · {project.year}
        </div>
      </Link>

      {/* Editorial Content */}
      <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-4">
            <div>
              <Link
                href={`/work/${project.id}`}
                className="inline-block group-hover:text-[var(--text-secondary)] transition-colors focus:outline-hidden"
              >
                <h3 className="text-xl md:text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                  {project.title}
                </h3>
              </Link>
              <p className="text-xs font-mono text-[var(--text-muted)] mt-1">
                {project.tagline}
              </p>
            </div>

            <Link
              href={`/work/${project.id}`}
              className="p-2 rounded-full border border-[var(--border-subtle)] text-[var(--text-muted)] group-hover:text-[var(--text-primary)] group-hover:border-[var(--border-strong)] transition-all shrink-0"
              aria-label={`Open case study ${project.title}`}
            >
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <p className="text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-3">
            {project.description}
          </p>
        </div>

        {/* Technologies List */}
        <div className="pt-6 mt-6 border-t border-[var(--border-subtle)] flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="text-[11px] font-mono px-2 py-0.5 rounded-sm bg-[var(--bg-secondary)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="text-[11px] font-mono px-2 py-0.5 text-[var(--text-muted)]">
              +{project.technologies.length - 4} more
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
