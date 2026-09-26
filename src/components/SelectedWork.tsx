import Link from "next/link";
import { projects } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { ArrowRight } from "lucide-react";

export function SelectedWork() {
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 4);

  return (
    <section id="work" className="w-full py-20 border-t border-[var(--border-subtle)]">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="text-xs uppercase font-mono tracking-widest text-[var(--text-muted)] mb-2">
              Featured Case Studies
            </div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[var(--text-primary)]">
              Selected Work
            </h2>
          </div>

          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-primary)] hover:text-[var(--text-secondary)] transition-colors group"
          >
            <span>View All Works &amp; Platform Index ({projects.length})</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Editorial Grid: Top item is hero-width, following items in 2 columns */}
        <div className="space-y-8">
          {/* Big Featured Hero Project */}
          {featuredProjects[0] && (
            <div className="w-full">
              <ProjectCard project={featuredProjects[0]} priority={true} />
            </div>
          )}

          {/* Secondary 2-column grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredProjects.slice(1).map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>

        {/* Bottom CTA to view all works */}
        <div className="mt-12 text-center">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-sm border border-[var(--border-strong)] text-sm font-medium text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] transition-colors"
          >
            <span>Explore All Projects &amp; Hardware Telemetry</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
