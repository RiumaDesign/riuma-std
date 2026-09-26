import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Globe,
  CheckCircle2,
  Calendar,
  Layers,
  Terminal,
} from "lucide-react";
import { IconGithub } from "@/components/Icons";

export function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);

  if (!project) {
    notFound();
  }

  // Find next and previous projects for navigation
  const currentIndex = projects.findIndex((p) => p.id === id);
  const prevProject =
    currentIndex > 0 ? projects[currentIndex - 1] : projects[projects.length - 1];
  const nextProject =
    currentIndex < projects.length - 1 ? projects[currentIndex + 1] : projects[0];

  const relatedProjects = projects
    .filter((p) => p.id !== project.id && p.category === project.category)
    .slice(0, 2);

  return (
    <article className="w-full py-12 md:py-20">
      <div className="max-w-5xl mx-auto px-6 md:px-12 space-y-16">
        {/* Top Back Navigation */}
        <div className="flex items-center justify-between">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Works</span>
          </Link>

          <span className="text-xs font-mono text-[var(--text-muted)]">
            PROJECT {project.number} OF {projects.length.toString().padStart(2, "0")}
          </span>
        </div>

        {/* Project Header */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-xs font-mono text-[var(--text-secondary)]">
            <span>{project.category}</span>
            <span>·</span>
            <span>{project.year}</span>
            <span>·</span>
            <span className="text-emerald-500 font-semibold">{project.status}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-[var(--text-primary)]">
            {project.title}
          </h1>

          <p className="text-xl md:text-2xl font-light text-[var(--text-secondary)]">
            {project.tagline}
          </p>

          {/* Quick Action Links */}
          <div className="flex flex-wrap items-center gap-4 pt-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-[var(--text-primary)] text-[var(--bg-primary)] text-xs font-mono hover:opacity-90 transition-opacity"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>Live Demonstration</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] text-xs font-mono hover:border-[var(--border-strong)] transition-all"
              >
                <IconGithub className="w-3.5 h-3.5" />
                <span>View Source Code</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            )}
          </div>
        </div>

        {/* Project Metadata Table */}
        <div className="p-6 md:p-8 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)]">
          <h2 className="text-xs uppercase font-mono tracking-widest text-[var(--text-muted)] mb-6">
            Project Specification &amp; Information
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-xs font-mono">
            <div>
              <div className="text-[var(--text-muted)] uppercase mb-1">Year</div>
              <div className="text-[var(--text-primary)] font-bold text-sm">
                {project.year}
              </div>
            </div>
            <div>
              <div className="text-[var(--text-muted)] uppercase mb-1">Role</div>
              <div className="text-[var(--text-primary)] font-bold text-sm">
                {project.role}
              </div>
            </div>
            <div>
              <div className="text-[var(--text-muted)] uppercase mb-1">Context</div>
              <div className="text-[var(--text-primary)] font-bold text-sm">
                {project.client}
              </div>
            </div>
            <div>
              <div className="text-[var(--text-muted)] uppercase mb-1">Status</div>
              <div className="text-[var(--text-primary)] font-bold text-sm">
                {project.status}
              </div>
            </div>
          </div>
        </div>

        {/* Hero Visual Preview */}
        <div className="relative aspect-16/9 w-full rounded-lg overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-secondary)] shadow-sm">
          <Image
            src={project.heroImage}
            alt={`${project.title} detailed visual preview`}
            fill
            priority
            sizes="(max-width: 1200px) 100vw, 1200px"
            className="object-cover"
          />
        </div>

        {/* Overview & Problem & Solution Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pt-8">
          <div className="md:col-span-4 space-y-2">
            <span className="text-xs uppercase font-mono tracking-widest text-[var(--text-muted)]">
              01 // Context
            </span>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              Overview &amp; Problem
            </h2>
          </div>

          <div className="md:col-span-8 space-y-6 text-sm md:text-base text-[var(--text-secondary)] leading-relaxed">
            <p className="text-[var(--text-primary)] text-base md:text-lg font-medium">
              {project.overview}
            </p>
            <div className="p-5 rounded-md border border-rose-500/20 bg-rose-500/5 text-rose-700 dark:text-rose-300 text-sm leading-relaxed">
              <span className="font-mono font-bold block mb-1 text-xs uppercase tracking-wider">
                The Problem
              </span>
              {project.problem}
            </div>
          </div>
        </div>

        {/* Process & Methodology */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pt-8 border-t border-[var(--border-subtle)]">
          <div className="md:col-span-4 space-y-2">
            <span className="text-xs uppercase font-mono tracking-widest text-[var(--text-muted)]">
              02 // Methodology
            </span>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              Engineering Process
            </h2>
          </div>

          <div className="md:col-span-8 space-y-4">
            {project.process.map((step, index) => (
              <div
                key={index}
                className="p-4 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] flex items-start gap-4"
              >
                <span className="font-mono text-xs font-bold text-[var(--text-muted)] shrink-0 pt-0.5">
                  {(index + 1).toString().padStart(2, "0")}
                </span>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {step}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Solution */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pt-8 border-t border-[var(--border-subtle)]">
          <div className="md:col-span-4 space-y-2">
            <span className="text-xs uppercase font-mono tracking-widest text-[var(--text-muted)]">
              03 // Solution
            </span>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              The Implemented System
            </h2>
          </div>

          <div className="md:col-span-8 space-y-6">
            <p className="text-sm md:text-base text-[var(--text-secondary)] leading-relaxed">
              {project.solution}
            </p>

            {/* Core Features Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {project.features.map((feature, i) => (
                <div
                  key={i}
                  className="p-5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] space-y-2"
                >
                  <h3 className="font-bold text-sm text-[var(--text-primary)] flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>{feature.title}</span>
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Architecture & Stack */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pt-8 border-t border-[var(--border-subtle)]">
          <div className="md:col-span-4 space-y-2">
            <span className="text-xs uppercase font-mono tracking-widest text-[var(--text-muted)]">
              04 // Architecture
            </span>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              System Topology &amp; Stack
            </h2>
          </div>

          <div className="md:col-span-8 space-y-6">
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {project.architecture.description}
            </p>

            <div className="p-6 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] space-y-4">
              <div className="text-xs font-mono font-bold text-[var(--text-primary)] uppercase tracking-wider pb-2 border-b border-[var(--border-subtle)]">
                {project.architecture.diagramLabel}
              </div>

              <div className="space-y-3 font-mono text-xs">
                {project.architecture.stack.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 py-1.5 border-b border-[var(--border-subtle)] last:border-0"
                  >
                    <span className="text-[var(--text-muted)] font-semibold">
                      {item.layer}
                    </span>
                    <span className="text-[var(--text-primary)]">
                      {item.tools}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technology tags */}
            <div className="flex flex-wrap gap-2 pt-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-sm bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Screenshots / Artifacts */}
        {project.screenshots && project.screenshots.length > 0 && (
          <div className="space-y-8 pt-8 border-t border-[var(--border-subtle)]">
            <div>
              <span className="text-xs uppercase font-mono tracking-widest text-[var(--text-muted)]">
                05 // Artifacts &amp; Telemetry
              </span>
              <h2 className="text-2xl font-bold text-[var(--text-primary)] mt-1">
                Visual Inspection &amp; Interface Captures
              </h2>
            </div>

            <div className="space-y-8">
              {project.screenshots.map((screen, idx) => (
                <div
                  key={idx}
                  className="space-y-3 p-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)]"
                >
                  <div className="relative aspect-16/10 w-full rounded-md overflow-hidden bg-[var(--bg-secondary)] border border-[var(--border-subtle)]">
                    <Image
                      src={screen.image}
                      alt={screen.title}
                      fill
                      sizes="(max-width: 1200px) 100vw, 1000px"
                      className="object-cover"
                    />
                  </div>
                  <div className="pt-2">
                    <div className="font-bold text-sm text-[var(--text-primary)]">
                      {screen.title}
                    </div>
                    <div className="text-xs text-[var(--text-secondary)] mt-0.5">
                      {screen.caption}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Results & Academic / Practical Outcome */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pt-8 border-t border-[var(--border-subtle)]">
          <div className="md:col-span-4 space-y-2">
            <span className="text-xs uppercase font-mono tracking-widest text-[var(--text-muted)]">
              06 // Outcome
            </span>
            <h2 className="text-2xl font-bold text-[var(--text-primary)]">
              Results &amp; Impact
            </h2>
          </div>

          <div className="md:col-span-8 space-y-3">
            {project.results.map((result, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 p-4 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-card)] text-sm text-[var(--text-secondary)]"
              >
                <span className="font-mono text-emerald-500 font-bold">✓</span>
                <span className="leading-relaxed">{result}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Next / Previous Project Pagination */}
        <div className="pt-16 border-t border-[var(--border-subtle)] grid grid-cols-1 sm:grid-cols-2 gap-6">
          <Link
            href={`/work/${prevProject.id}`}
            className="p-6 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--border-strong)] transition-all group"
          >
            <div className="text-xs font-mono text-[var(--text-muted)] mb-1 flex items-center gap-1">
              <ArrowLeft className="w-3 h-3 group-hover:-translate-x-1 transition-transform" />
              <span>Previous Project</span>
            </div>
            <div className="text-base font-bold text-[var(--text-primary)]">
              {prevProject.title}
            </div>
            <div className="text-xs text-[var(--text-secondary)] line-clamp-1 mt-1">
              {prevProject.tagline}
            </div>
          </Link>

          <Link
            href={`/work/${nextProject.id}`}
            className="p-6 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--border-strong)] transition-all text-right group"
          >
            <div className="text-xs font-mono text-[var(--text-muted)] mb-1 flex items-center justify-end gap-1">
              <span>Next Project</span>
              <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </div>
            <div className="text-base font-bold text-[var(--text-primary)]">
              {nextProject.title}
            </div>
            <div className="text-xs text-[var(--text-secondary)] line-clamp-1 mt-1">
              {nextProject.tagline}
            </div>
          </Link>
        </div>
      </div>
    </article>
  );
}
