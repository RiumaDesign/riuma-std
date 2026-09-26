"use client";

import { useState } from "react";
import Link from "next/link";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { IconGithub } from "@/components/Icons";
import { fallbackRepositories } from "@/services/github";

const categories = [
  "All",
  "Development",
  "UI/UX",
  "IoT",
  "Security",
] as const;

export default function WorkPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <div className="w-full py-12 md:py-20">
      <div className="max-w-6xl mx-auto px-6 md:px-12 space-y-12">
        {/* Header */}
        <div className="space-y-4 max-w-3xl">
          <div className="text-xs uppercase font-mono tracking-widest text-[var(--text-muted)]">
            Portfolio Aggregator &amp; Archive
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight text-[var(--text-primary)]">
            Selected Works
          </h1>
          <p className="text-base md:text-lg text-[var(--text-secondary)] leading-relaxed">
            Case studies in software engineering, embedded IoT telemetry, design systems, and network security analysis built by Slamet Rifaudin at Riuma STD.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 pt-4 border-b border-[var(--border-subtle)] pb-6">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-sm text-xs font-mono transition-all cursor-pointer ${
                activeCategory === category
                  ? "bg-[var(--text-primary)] text-[var(--bg-primary)] font-semibold"
                  : "bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-subtle)]"
              }`}
            >
              {category}
              {category === "All"
                ? ` (${projects.length})`
                : ` (${projects.filter((p) => p.category === category).length})`}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* External Repositories Section */}
        <div className="mt-20 pt-16 border-t border-[var(--border-subtle)] space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
            <div>
              <div className="text-xs uppercase font-mono tracking-widest text-[var(--text-muted)] mb-1">
                Open Source &amp; Code Lab
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                Public Repositories on GitHub
              </h2>
            </div>

            <a
              href="https://github.com/slametrifaudin"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-primary)] hover:underline"
            >
              <IconGithub className="w-3.5 h-3.5" />
              <span>github.com/slametrifaudin</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {fallbackRepositories.map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-card)] hover:border-[var(--border-strong)] transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono font-bold text-sm text-[var(--text-primary)] group-hover:text-[var(--text-secondary)] transition-colors">
                      {repo.name}
                    </span>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded-sm bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[var(--text-secondary)]">
                      {repo.language}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {repo.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs font-mono text-[var(--text-muted)]">
                  <span>★ {repo.stargazers_count} stars</span>
                  <span className="inline-flex items-center gap-1 group-hover:text-[var(--text-primary)] transition-colors">
                    Source Code <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
